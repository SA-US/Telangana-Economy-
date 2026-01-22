# Telangana Economic Data Analysis Platform

A production-grade full-stack web application showcasing comprehensive economic data analysis of Telangana, India's youngest state. Built with Next.js, MongoDB, Power BI, and Three.js.

## 🚀 Features

### Public Features
- **Interactive 3D Landing Page**: Stunning Three.js animations and GSAP-powered counters
- **Economic Indicators**: Real-time display of key growth metrics
- **About & Methodology**: Comprehensive project documentation
- **Team Section**: Meet the analysts behind the project
- **Responsive Design**: Mobile-first approach with dark/light mode

### Protected Features (Authentication Required)
- **JWT + OTP Authentication**: Secure email-based verification
- **Power BI Dashboards**: 8 interactive economic dashboards
  - Stamp Registration Analysis
  - Vehicle Growth Tracking
  - Industrial Investment Overview
  - Employment Analysis
  - Vehicle Sales Trends
  - Infrastructure Development
  - Sustainability Initiatives
  - District Comparisons
- **Dataset Downloads**: Access to economic CSV datasets
- **Feedback System**: Submit feedback and feature requests
- **User Profile**: Manage account settings

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **UI Library**: shadcn/ui + Tailwind CSS
- **Animations**: GSAP + Three.js
- **State Management**: React Context API

### Backend
- **Runtime**: Node.js
- **API**: Next.js API Routes
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT + OTP (email-based)

### Analytics
- **Dashboards**: Power BI (iframe embedding)
- **Data Processing**: Python (mentioned in methodology)

## 📦 Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd telangana-economy-platform
```

2. **Install dependencies**
```bash
yarn install
```

3. **Configure environment variables**
Create `.env.local` file (see Configuration section below)

4. **Start development server**
```bash
yarn dev
```

The application will be available at `http://localhost:3000`

## ⚙️ Configuration

### Required Environment Variables

Create a `.env.local` file in the root directory:

```env
# Authentication
JWT_SECRET=sachinsinghrawat
JWT_EXPIRES_IN=7d

# Email Configuration (for OTP)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=noreply@telangana-economy.com

# MongoDB
MONGO_URL=mongodb://localhost:27017
DB_NAME=telangana_economy

# App URL
NEXT_PUBLIC_BASE_URL=https://your-domain.com

# Power BI Dashboard URLs (Add your actual URLs)
POWERBI_STAMP_REGISTRATION_URL=
POWERBI_VEHICLE_GROWTH_URL=
POWERBI_INVESTMENT_URL=
POWERBI_EMPLOYEE_ANALYSIS_URL=
POWERBI_VEHICLE_SALES_URL=
POWERBI_INFRASTRUCTURE_URL=
POWERBI_SUSTAINABILITY_URL=
POWERBI_DISTRICT_COMPARISON_URL=
```

### Email Setup (Gmail)

1. Enable 2-Factor Authentication in your Google account
2. Generate an App Password:
   - Go to Google Account → Security → 2-Step Verification → App passwords
   - Generate a new app password for "Mail"
   - Use this password in `EMAIL_PASSWORD`

### Power BI Dashboard Setup

1. Create your dashboards in Power BI Desktop
2. Publish to Power BI Service
3. Get embed URLs for each dashboard
4. Add URLs to `.env.local`

## 🗂️ Project Structure

```
/app
├── app/
│   ├── api/[[...path]]/route.js    # API routes
│   ├── about/page.jsx               # About page
│   ├── methodology/page.jsx         # Methodology page
│   ├── team/page.jsx                # Team page
│   ├── dashboard/page.jsx           # Protected dashboard
│   ├── datasets/page.jsx            # Datasets page
│   ├── feedback/page.jsx            # Feedback page
│   ├── login/page.jsx               # Login page
│   ├── signup/page.jsx              # Signup page
│   ├── page.js                      # Landing page
│   ├── layout.js                    # Root layout
│   └── globals.css                  # Global styles
├── components/
│   ├── ui/                          # shadcn components
│   ├── ThreeBackground.jsx          # 3D visualization
│   ├── AnimatedCounter.jsx          # GSAP counter
│   ├── FadeInSection.jsx            # Scroll animations
│   ├── Navbar.jsx                   # Navigation
│   ├── Footer.jsx                   # Footer
│   ├── ThemeProvider.jsx            # Theme management
│   └── AuthProvider.jsx             # Auth context
├── lib/
│   ├── mongodb.js                   # Database connection
│   ├── auth.js                      # JWT utilities
│   ├── email.js                     # Email service
│   └── models/                      # Mongoose models
└── middleware.js                    # Route protection
```

## 🔐 Authentication Flow

1. **Signup**: User creates account with email/password
2. **OTP Sent**: 6-digit OTP sent to email (valid for 10 minutes)
3. **Verification**: User enters OTP to verify email
4. **Login**: Authenticated users get JWT token (7-day expiry)
5. **Protected Access**: Middleware validates token for protected routes

## 🎨 Design System

### Theme: "Data-Driven Growth"
- **Primary**: Deep Indigo (#3B82F6)
- **Accent**: Emerald Green (#10B981)
- **Highlight**: Amber (#F59E0B)
- **Dark Mode**: Charcoal background
- **Light Mode**: Off-white background

### Design Principles
- Glassmorphism cards
- Smooth GSAP animations
- Three.js 3D backgrounds
- Mobile-first responsive design
- High contrast typography

## 📊 Database Models

### User
- Authentication & profile
- Role-based access (admin/viewer)
- OTP management

### Feedback
- User feedback collection
- Category & rating
- Status tracking

### Dataset
- File metadata
- Download tracking
- Version control

### Testimonial
- User testimonials
- Rating system

### TeamMember
- Team profiles
- Skills & links

## 🚀 Deployment

### Vercel (Recommended)
```bash
vercel
```

### Environment Variables
Add all `.env.local` variables to Vercel project settings

### MongoDB Atlas
1. Create MongoDB Atlas cluster
2. Get connection string
3. Update `MONGO_URL` in environment

## 📝 API Routes

### Authentication
- `POST /api/auth/signup` - Create account
- `POST /api/auth/verify-otp` - Verify email
- `POST /api/auth/login` - Login
- `POST /api/auth/resend-otp` - Resend OTP
- `POST /api/auth/logout` - Logout
- `GET /api/auth/user` - Get current user

### Feedback
- `GET /api/feedback` - Get user feedback
- `POST /api/feedback` - Submit feedback

### Datasets
- `GET /api/datasets` - List all datasets
- `GET /api/datasets/:id/download` - Track download

### Other
- `GET /api/testimonials` - Get testimonials
- `GET /api/team` - Get team members
- `GET /api/powerbi/config` - Get dashboard config

## 🎯 Next Steps

### For You to Complete

1. **Add Power BI URLs**: Update `.env.local` with actual dashboard URLs
2. **Upload Datasets**: Add CSV files to the datasets collection
3. **Configure Email**: Set up Gmail app password for OTP emails
4. **Customize Team**: Add team members via API or database
5. **Add Testimonials**: Insert testimonials for social proof

### Future Enhancements

- Admin dashboard for content management
- Advanced analytics and reporting
- Data visualization with Chart.js
- Export functionality for reports
- Multi-language support
- Advanced filtering in dashboards

## 🐛 Troubleshooting

### Email Not Sending
- Verify Gmail app password is correct
- Check 2FA is enabled
- Ensure EMAIL_USER and EMAIL_PASSWORD are set

### Database Connection Failed
- Verify MongoDB is running
- Check MONGO_URL is correct
- Ensure network access is allowed

### Power BI Dashboards Not Loading
- Verify embed URLs are correct
- Check Power BI sharing settings
- Ensure iframes are allowed

## 📄 License

This project is open source and available for educational purposes.

## 👥 Contact

For questions or collaboration:
- Email: contact@telangana-economy.com
- Platform: [Telangana Economy](https://your-domain.com)

---

Built with ❤️ using Next.js, MongoDB, Power BI & Three.js
# Telangana-Economy-
