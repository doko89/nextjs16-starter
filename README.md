# Next.js 16 NextAuth.js Starter Template

A modern Next.js 16 starter template with NextAuth.js v5 beta, Drizzle ORM, PostgreSQL, and shadcn/ui components.

## Features

- ⚡ **Next.js 16** - The latest version of Next.js with React 19
- 🔐 **NextAuth.js v5 beta** - Modern authentication with local and OAuth providers
- 🗄️ **Drizzle ORM** - Type-safe SQL with PostgreSQL using pg driver
- 🎨 **shadcn/ui** - Beautiful, accessible UI components
- 🌙 **Dark mode** - Built-in dark mode support
- 📝 **TypeScript** - Full TypeScript support
- 🎯 **Tailwind CSS** - Utility-first CSS framework
- 🔑 **Local Authentication** - Email/password authentication with bcrypt
- 🔗 **Google OAuth** - Social login with Google

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables in `.env.local`:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/nextauth_db"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here-please-change-this"

# OAuth Providers (required for Google OAuth)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

3. Set up the database:
```bash
npm run db:generate
npm run db:push
```

4. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Protected dashboard page
│   └── layout.tsx         # Root layout with SessionProvider
├── auth/                  # NextAuth API routes
├── components/            # React components
│   ├── auth/             # Authentication components
│   ├── providers/        # Context providers
│   └── ui/               # shadcn/ui components
├── lib/                   # Utilities and configuration
│   ├── auth.ts           # NextAuth configuration
│   ├── db/               # Database schema and connection
│   └── utils.ts          # Utility functions
└── types/                 # TypeScript type definitions
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate Drizzle migrations
- `npm run db:push` - Push schema changes to database
- `npm run db:studio` - Open Drizzle Studio

## Authentication Flow

1. Navigate to `/auth/signin` or click "Sign In" on the home page
2. **Local Authentication**: Sign in with email and password
3. **Social Authentication**: Sign in with Google OAuth
4. **Sign Up**: Create a new account at `/auth/signup`
5. After authentication, you'll be redirected to `/dashboard`
6. Middleware protects routes and handles redirects

## Database Schema

The auth system uses NextAuth.js schema with these tables:
- `users` - User information
- `accounts` - OAuth account links
- `sessions` - User sessions
- `verification_tokens` - Email verification
- `authenticators` - WebAuthn authenticators

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [NextAuth.js v5 Documentation](https://authjs.dev/)
- [Drizzle ORM Documentation](https://orm.drizzle.team/)
- [shadcn/ui Documentation](https://ui.shadcn.com/)

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
