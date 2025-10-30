# Next.js 16 Multi-Role Authentication Starter

A comprehensive Next.js 16 starter template with NextAuth.js v5 beta, multi-role authentication, Drizzle ORM, PostgreSQL, and modern shadcn/ui sidebar navigation.

## 🚀 Features

### Authentication & Authorization
- ⚡ **Next.js 16** - Latest version with React 19
- 🔐 **NextAuth.js v5 beta** - Modern authentication with JWT strategy
- 👥 **Multi-Role System** - User and Admin roles with access control
- 🔑 **Local Authentication** - Email/password with bcrypt
- 🔗 **Google OAuth** - Social login integration
- 🛡️ **Route Protection** - Role-based middleware

### UI & Navigation
- 🎨 **shadcn/ui Components** - Beautiful, accessible UI
- 📋 **Sidebar Navigation** - Modern collapsible sidebar (sidebar-07)
- 🎯 **Role-Based Layouts** - Different sidebars for admin and users
- 🌙 **Dark Mode Support** - Built-in theme switching
- 📱 **Responsive Design** - Mobile-friendly interface

### Database & Backend
- 🗄️ **Drizzle ORM** - Type-safe SQL with PostgreSQL (pg driver)
- 🔧 **Database Migrations** - Automated schema management
- 🏗️ **API Routes** - RESTful endpoints for auth and admin functions
- 📝 **TypeScript** - Full type safety throughout

## 🏗️ Project Structure

```
├── app/                           # Next.js app directory
│   ├── auth/                      # Authentication pages
│   │   ├── signin/               # Sign in page
│   │   ├── signup/               # Sign up page
│   │   └── error/                # Auth error page
│   ├── admin/                     # Admin-only routes
│   │   ├── page.tsx             # Admin dashboard
│   │   └── users/               # User management
│   ├── dashboard/                 # User dashboard
│   ├── api/                       # API routes
│   │   ├── auth/                # NextAuth.js routes
│   │   └── admin/               # Admin endpoints
│   └── layout.tsx                # Root layout
├── components/                    # React components
│   ├── auth/                     # Authentication components
│   ├── ui/                       # shadcn/ui components
│   ├── admin-sidebar.tsx         # Admin navigation
│   ├── user-sidebar.tsx          # User navigation
│   └── nav-*.tsx                # Navigation components
├── lib/                          # Utilities and configuration
│   ├── auth.ts                   # NextAuth configuration
│   ├── db/                       # Database schema and connection
│   │   ├── schema.ts             # Database models
│   │   └── index.ts              # Database connection
│   └── utils.ts                  # Utility functions
├── scripts/                      # Utility scripts
│   └── create-admin.ts           # Admin user creation
├── types/                        # TypeScript types
│   └── next-auth.d.ts            # Auth type definitions
└── middleware.ts                 # Route protection middleware
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- Google OAuth credentials (optional)

### Installation

1. **Clone and install dependencies:**
```bash
git clone <your-repo-url>
cd nextjs16-starter-template
npm install
```

2. **Set up environment variables** in `.env.local`:
```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/nextauth_db"

# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here-please-change-this"

# Google OAuth (optional)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

3. **Set up the database:**
```bash
npm run db:generate
npm run db:push
```

4. **Create an admin user:**
```bash
npx tsx scripts/create-admin.ts
```
This creates an admin user with:
- Email: `admin@example.com`
- Password: `admin123`

5. **Start the development server:**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔐 Authentication & Roles

### Role System

The application supports two roles:

#### 👤 **User**
- Access to: `/dashboard`, `/profile`, `/documents`, `/billing`, `/settings`, `/help`
- Default role for new registrations
- Personal dashboard and settings

#### 🔧 **Admin**
- Access to: All user routes + `/admin/*`
- User management at `/admin/users`
- Admin dashboard at `/admin`
- System analytics and reports

### Authentication Flow

1. **Sign In**: Navigate to `/auth/signin`
   - Use email/password **or** Google OAuth
2. **Sign Up**: Create account at `/auth/signup`
   - Default role: `user`
3. **Dashboard Redirect**:
   - Users → `/dashboard`
   - Admins → `/admin`

### Protected Routes

- **User Routes**: `/dashboard`, `/profile`, `/documents`, `/billing`, `/settings`, `/help`
- **Admin Routes**: `/admin/*` (admin role required)
- **Public Routes**: `/`, `/auth/*`

## 🎨 UI Components

### Sidebar Navigation

#### **Admin Sidebar**
- Dashboard (`/admin`)
- User Management (`/admin/users`)
- Analytics (`/admin/analytics`)
- Settings (`/admin/settings`)
- Reports (`/admin/reports`)

#### **User Sidebar**
- Dashboard (`/dashboard`)
- Profile (`/profile`)
- Documents (`/documents`)
- Billing (`/billing`)
- Settings (`/settings`)
- Help (`/help`)

### Features

- **Collapsible**: Icon-only mode available
- **Responsive**: Mobile-optimized with proper breakpoints
- **Breadcrumbs**: Navigation breadcrumbs in header
- **Role-Based**: Different menus for admin vs user

## 🗄️ Database Schema

### Core Tables
- `users` - User profiles with role field
- `accounts` - OAuth account links
- `sessions` - User sessions
- `verification_tokens` - Email verification
- `authenticators` - WebAuthn authenticators

### User Role System
```sql
-- Role enum for users
CREATE TYPE user_role AS ENUM ('user', 'admin');

-- Users table with role field
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  name TEXT,
  email TEXT UNIQUE NOT NULL,
  email_verified BOOLEAN DEFAULT FALSE,
  image TEXT,
  password TEXT, -- For local auth
  role user_role DEFAULT 'user' NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate Drizzle migrations
- `npm run db:push` - Push schema changes to database
- `npm run db:studio` - Open Drizzle Studio

## 🔧 Admin Management

### Creating Admin Users

**Method 1: Script**
```bash
npx tsx scripts/create-admin.ts
```

**Method 2: API Endpoint**
```bash
curl -X POST http://localhost:3000/api/admin/setup \
  -H "Content-Type: application/json"
```

### Default Admin Credentials
- Email: `admin@example.com`
- Password: `admin123`
- Role: `admin`

## 🚀 Deployment

### Environment Variables for Production

```env
# Production Database
DATABASE_URL="postgresql://user:password@host:5432/database"

# NextAuth.js (required)
NEXTAUTH_URL="https://your-domain.com"
NEXTAUTH_SECRET="your-production-secret"

# Google OAuth (if used)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

### Deploy on Vercel

1. Connect your repository to Vercel
2. Configure environment variables
3. Deploy - Vercel will automatically build and deploy

[Deploy on Vercel](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme)

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [NextAuth.js v5 Documentation](https://authjs.dev/)
- [Drizzle ORM Documentation](https://orm.drizzle.team/)
- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

---

**Built with ❤️ using Next.js 16, NextAuth.js v5, Drizzle ORM, and shadcn/ui**