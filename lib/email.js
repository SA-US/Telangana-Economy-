import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export async function sendOTPEmail(email, otp, name) {
  try {
    const mailOptions = {
      from: process.env.EMAIL_FROM || 'noreply@telangana-economy.com',
      to: email,
      subject: 'Your OTP for Telangana Economy Platform',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #1e3a8a;">Telangana: Economic Powerhouse</h2>
          <p>Hello ${name},</p>
          <p>Your OTP for account verification is:</p>
          <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; text-align: center;">
            <h1 style="color: #1e3a8a; margin: 0; font-size: 36px; letter-spacing: 8px;">${otp}</h1>
          </div>
          <p style="color: #6b7280; font-size: 14px; margin-top: 20px;">This OTP will expire in 10 minutes.</p>
          <p style="color: #6b7280; font-size: 14px;">If you didn't request this, please ignore this email.</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    console.error('Email send error:', error);
    return { success: false, error: error.message };
  }
}

export async function sendWelcomeEmail(email, name) {
  try {
    const mailOptions = {
      from: process.env.EMAIL_FROM || 'noreply@telangana-economy.com',
      to: email,
      subject: 'Welcome to Telangana Economy Platform',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #1e3a8a;">Welcome to Telangana: Economic Powerhouse! 🎉</h2>
          <p>Hello ${name},</p>
          <p>Thank you for joining our platform. You now have access to:</p>
          <ul>
            <li>Interactive Power BI Dashboards</li>
            <li>Economic Data Analysis</li>
            <li>Downloadable Datasets</li>
            <li>Project Documentation</li>
          </ul>
          <p>Start exploring the economic growth of Telangana!</p>
          <a href="${process.env.NEXT_PUBLIC_BASE_URL}/dashboard" 
             style="display: inline-block; background: #1e3a8a; color: white; padding: 12px 24px; 
                    text-decoration: none; border-radius: 6px; margin-top: 16px;">
            Visit Dashboard
          </a>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    console.error('Welcome email error:', error);
    return { success: false, error: error.message };
  }
}