import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/lib/models/User';
import Feedback from '@/lib/models/Feedback';
import Dataset from '@/lib/models/Dataset';
import Testimonial from '@/lib/models/Testimonial';
import TeamMember from '@/lib/models/TeamMember';
import { hashPassword, comparePassword, generateToken, verifyToken, generateOTP, getOTPExpiry } from '@/lib/auth';
import { sendOTPEmail, sendWelcomeEmail } from '@/lib/email';

// Helper to parse request body
async function parseBody(request) {
  try {
    return await request.json();
  } catch {
    return {};
  }
}

// Helper to verify auth token
function verifyAuth(request) {
  const authHeader = request.headers.get('authorization');
  const token = authHeader?.replace('Bearer ', '') || request.cookies.get('auth_token')?.value;
  
  if (!token) return null;
  return verifyToken(token);
}

// ========================================
// AUTH ROUTES
// ========================================

async function handleSignup(request) {
  try {
    await connectDB();
    const { email, password, name } = await parseBody(request);

    if (!email || !password || !name) {
      return NextResponse.json(
        { error: 'Email, password, and name are required' },
        { status: 400 }
      );
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { error: 'User already exists' },
        { status: 400 }
      );
    }

    const hashedPassword = hashPassword(password);
    const otp = generateOTP();
    const otpExpiry = getOTPExpiry();

    const user = await User.create({
      email,
      password: hashedPassword,
      name,
      otp: {
        code: otp,
        expiresAt: otpExpiry,
      },
    });

    // Send OTP email (non-blocking)
    sendOTPEmail(email, otp, name).catch(console.error);

    return NextResponse.json({
      message: 'User created successfully. Please verify your email with OTP.',
      userId: user.userId,
      email: user.email,
    }, { status: 201 });
  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json(
      { error: 'Failed to create user', details: error.message },
      { status: 500 }
    );
  }
}

async function handleVerifyOTP(request) {
  try {
    await connectDB();
    const { email, otp } = await parseBody(request);

    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    if (!user.otp || !user.otp.code) {
      return NextResponse.json(
        { error: 'No OTP found. Please request a new one.' },
        { status: 400 }
      );
    }

    if (new Date() > user.otp.expiresAt) {
      return NextResponse.json(
        { error: 'OTP has expired. Please request a new one.' },
        { status: 400 }
      );
    }

    if (user.otp.code !== otp) {
      return NextResponse.json(
        { error: 'Invalid OTP' },
        { status: 400 }
      );
    }

    user.isVerified = true;
    user.otp = undefined;
    await user.save();

    // Send welcome email
    sendWelcomeEmail(email, user.name).catch(console.error);

    const token = generateToken({ userId: user.userId, email: user.email, role: user.role });

    const response = NextResponse.json({
      message: 'Email verified successfully',
      token,
      user: {
        userId: user.userId,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });

    response.cookies.set('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error) {
    console.error('Verify OTP error:', error);
    return NextResponse.json(
      { error: 'Failed to verify OTP', details: error.message },
      { status: 500 }
    );
  }
}

async function handleLogin(request) {
  try {
    await connectDB();
    const { email, password } = await parseBody(request);

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    const isPasswordValid = comparePassword(password, user.password);
    if (!isPasswordValid) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    if (!user.isVerified) {
      return NextResponse.json(
        { error: 'Please verify your email first', needsVerification: true },
        { status: 403 }
      );
    }

    user.lastLogin = new Date();
    await user.save();

    const token = generateToken({ userId: user.userId, email: user.email, role: user.role });

    const response = NextResponse.json({
      message: 'Login successful',
      token,
      user: {
        userId: user.userId,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });

    response.cookies.set('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Failed to login', details: error.message },
      { status: 500 }
    );
  }
}

async function handleResendOTP(request) {
  try {
    await connectDB();
    const { email } = await parseBody(request);

    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    const otp = generateOTP();
    const otpExpiry = getOTPExpiry();

    user.otp = {
      code: otp,
      expiresAt: otpExpiry,
    };
    await user.save();

    await sendOTPEmail(email, otp, user.name);

    return NextResponse.json({
      message: 'OTP sent successfully',
    });
  } catch (error) {
    console.error('Resend OTP error:', error);
    return NextResponse.json(
      { error: 'Failed to resend OTP', details: error.message },
      { status: 500 }
    );
  }
}

async function handleLogout(request) {
  const response = NextResponse.json({ message: 'Logged out successfully' });
  response.cookies.delete('auth_token');
  return response;
}

async function handleGetUser(request) {
  try {
    const decoded = verifyAuth(request);
    if (!decoded) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    await connectDB();
    const user = await User.findOne({ userId: decoded.userId }).select('-password -otp');
    
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ user });
  } catch (error) {
    console.error('Get user error:', error);
    return NextResponse.json(
      { error: 'Failed to get user', details: error.message },
      { status: 500 }
    );
  }
}

// ========================================
// FEEDBACK ROUTES
// ========================================

async function handleGetFeedback(request) {
  try {
    const decoded = verifyAuth(request);
    if (!decoded) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    await connectDB();
    const feedback = await Feedback.find({ userId: decoded.userId }).sort({ createdAt: -1 });

    return NextResponse.json({ feedback });
  } catch (error) {
    console.error('Get feedback error:', error);
    return NextResponse.json(
      { error: 'Failed to get feedback', details: error.message },
      { status: 500 }
    );
  }
}

async function handleCreateFeedback(request) {
  try {
    const decoded = verifyAuth(request);
    if (!decoded) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    await connectDB();
    const { category, subject, message, rating } = await parseBody(request);

    const user = await User.findOne({ userId: decoded.userId });

    const feedback = await Feedback.create({
      userId: decoded.userId,
      userName: user.name,
      userEmail: user.email,
      category,
      subject,
      message,
      rating,
    });

    return NextResponse.json(
      { message: 'Feedback submitted successfully', feedback },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create feedback error:', error);
    return NextResponse.json(
      { error: 'Failed to submit feedback', details: error.message },
      { status: 500 }
    );
  }
}

// ========================================
// DATASET ROUTES
// ========================================

async function handleGetDatasets(request) {
  try {
    await connectDB();
    const datasets = await Dataset.find({ isPublic: true }).sort({ createdAt: -1 });

    return NextResponse.json({ datasets });
  } catch (error) {
    console.error('Get datasets error:', error);
    return NextResponse.json(
      { error: 'Failed to get datasets', details: error.message },
      { status: 500 }
    );
  }
}

async function handleDownloadDataset(request, datasetId) {
  try {
    await connectDB();
    const dataset = await Dataset.findOne({ datasetId });

    if (!dataset) {
      return NextResponse.json(
        { error: 'Dataset not found' },
        { status: 404 }
      );
    }

    dataset.downloadCount += 1;
    await dataset.save();

    return NextResponse.json({
      message: 'Dataset download tracked',
      dataset,
    });
  } catch (error) {
    console.error('Download dataset error:', error);
    return NextResponse.json(
      { error: 'Failed to process download', details: error.message },
      { status: 500 }
    );
  }
}

// ========================================
// TESTIMONIAL ROUTES
// ========================================

async function handleGetTestimonials(request) {
  try {
    await connectDB();
    const testimonials = await Testimonial.find({ isActive: true }).sort({ createdAt: -1 });

    return NextResponse.json({ testimonials });
  } catch (error) {
    console.error('Get testimonials error:', error);
    return NextResponse.json(
      { error: 'Failed to get testimonials', details: error.message },
      { status: 500 }
    );
  }
}

// ========================================
// TEAM ROUTES
// ========================================

async function handleGetTeam(request) {
  try {
    await connectDB();
    const team = await TeamMember.find({ isActive: true }).sort({ order: 1 });

    return NextResponse.json({ team });
  } catch (error) {
    console.error('Get team error:', error);
    return NextResponse.json(
      { error: 'Failed to get team', details: error.message },
      { status: 500 }
    );
  }
}

// ========================================
// POWER BI CONFIG
// ========================================

async function handleGetPowerBIConfig(request) {
  try {
    const config = {
      dashboards: [
        {
          id: 'stamp-registration',
          name: 'Stamp Registration',
          url: process.env.POWERBI_STAMP_REGISTRATION_URL || '',
        },
        {
          id: 'vehicle-growth',
          name: 'Vehicle Growth',
          url: process.env.POWERBI_VEHICLE_GROWTH_URL || '',
        },
        {
          id: 'investment',
          name: 'Investment Analysis',
          url: process.env.POWERBI_INVESTMENT_URL || '',
        },
        {
          id: 'employee-analysis',
          name: 'Employee Analysis',
          url: process.env.POWERBI_EMPLOYEE_ANALYSIS_URL || '',
        },
        {
          id: 'vehicle-sales',
          name: 'Vehicle Sales Growth',
          url: process.env.POWERBI_VEHICLE_SALES_URL || '',
        },
        {
          id: 'infrastructure',
          name: 'Infrastructure Development',
          url: process.env.POWERBI_INFRASTRUCTURE_URL || '',
        },
        {
          id: 'sustainability',
          name: 'Sustainability Initiatives',
          url: process.env.POWERBI_SUSTAINABILITY_URL || '',
        },
        {
          id: 'district-comparison',
          name: 'District Comparison',
          url: process.env.POWERBI_DISTRICT_COMPARISON_URL || '',
        },
      ],
    };

    return NextResponse.json(config);
  } catch (error) {
    console.error('Get Power BI config error:', error);
    return NextResponse.json(
      { error: 'Failed to get config', details: error.message },
      { status: 500 }
    );
  }
}

// ========================================
// ROUTE HANDLER
// ========================================

export async function POST(request, { params }) {
  const path = params?.path || [];
  const route = `/${path.join('/')}`;

  try {
    switch (route) {
      case '/auth/signup':
        return handleSignup(request);
      case '/auth/verify-otp':
        return handleVerifyOTP(request);
      case '/auth/login':
        return handleLogin(request);
      case '/auth/resend-otp':
        return handleResendOTP(request);
      case '/auth/logout':
        return handleLogout(request);
      case '/feedback':
        return handleCreateFeedback(request);
      default:
        return NextResponse.json(
          { error: 'Route not found' },
          { status: 404 }
        );
    }
  } catch (error) {
    console.error('POST error:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error.message },
      { status: 500 }
    );
  }
}

export async function GET(request, { params }) {
  const path = params?.path || [];
  const route = `/${path.join('/')}`;

  try {
    switch (route) {
      case '/auth/user':
        return handleGetUser(request);
      case '/feedback':
        return handleGetFeedback(request);
      case '/datasets':
        return handleGetDatasets(request);
      case '/testimonials':
        return handleGetTestimonials(request);
      case '/team':
        return handleGetTeam(request);
      case '/powerbi/config':
        return handleGetPowerBIConfig(request);
      default:
        // Check if it's a dataset download route
        if (route.startsWith('/datasets/') && route.includes('/download')) {
          const datasetId = path[1];
          return handleDownloadDataset(request, datasetId);
        }
        return NextResponse.json(
          { error: 'Route not found' },
          { status: 404 }
        );
    }
  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error.message },
      { status: 500 }
    );
  }
}