# recvcpc - Real Estate Investment Platform

A pixel-perfect clone of Fundrise built with Next.js 14, TypeScript, Tailwind CSS, and SQLite.

## Features

- 🏠 **Modern UI/UX** - Pixel-perfect design matching Fundrise
- 🔐 **Authentication** - Secure login/signup with SQLite & Prisma
- 📊 **Dashboard** - Interactive portfolio management
- 📱 **Responsive** - Works seamlessly on desktop, tablet, and mobile
- ⚡ **Performance** - Built with Next.js 14 App Router
- 🎨 **Animations** - Smooth transitions with Framer Motion

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Database:** SQLite
- **ORM:** Prisma
- **Authentication:** JWT with bcrypt
- **Charts:** Recharts

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
cd recvcpc
```

2. Install dependencies:
```bash
npm install
```

3. Set up the database:
```bash
npx prisma generate
npx prisma db push
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
recvcpc/
├── app/                      # Next.js app directory
│   ├── page.tsx             # Home page
│   ├── about/               # About page
│   ├── how-it-works/        # How It Works page
│   ├── performance/         # Performance page
│   ├── login/               # Login page
│   ├── signup/              # Signup page
│   ├── dashboard/           # Dashboard page
│   └── api/                 # API routes
│       └── auth/            # Authentication endpoints
├── components/              # Reusable components
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── Footer.tsx
│   ├── Button.tsx
│   ├── InvestmentCard.tsx
│   ├── StepCard.tsx
│   └── ChartCard.tsx
├── lib/                     # Utility functions
│   ├── auth.ts             # Authentication helpers
│   └── db.ts               # Prisma client
├── prisma/                  # Database schema
│   └── schema.prisma
└── public/                  # Static assets
```

## Pages

1. **Home** - Hero section, investment cards, stats, testimonials
2. **How It Works** - Step-by-step process explanation
3. **Performance** - Charts and portfolio performance metrics
4. **About** - Company mission, vision, and team
5. **Login** - User authentication
6. **Signup** - New user registration
7. **Dashboard** - User portfolio overview

## Authentication

The app uses JWT-based authentication with the following features:

- Password hashing with bcrypt
- Secure HTTP-only cookies
- Session management
- Protected routes

### Test Account

You can create a new account or use these test credentials:
- Email: test@example.com
- Password: Test123

## Database Schema

```prisma
model User {
  id        String   @id @default(uuid())
  email     String   @unique
  password  String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

## Environment Variables

Create a `.env` file based on `.env.example`:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-secret-key-change-this-in-production"
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Design Features

- **Color Scheme:** Blue (#0047BB) primary, Green (#00C389) accents
- **Typography:** Inter font family
- **Spacing:** Consistent 8px grid system
- **Shadows:** Layered card shadows for depth
- **Animations:** Smooth page transitions and hover effects

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository in Vercel
3. Add environment variables
4. Deploy

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- Render
- AWS Amplify

## License

This project is for educational purposes only.

## Acknowledgments

- Design inspiration from Fundrise
- Built with Next.js and Tailwind CSS
- Icons by Lucide
