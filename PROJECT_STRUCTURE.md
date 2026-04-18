# UpFront - Project Structure

## Overview
This is a monorepo for the UpFront company website, built with pnpm workspaces. The project includes a public-facing website, an admin panel, and a backend API server.

## Directory Structure

```
upfront/
├── apps/                          # Application packages
│   ├── upfront/                   # Frontend React application (public + admin)
│   │   ├── src/
│   │   │   ├── components/        # Reusable UI components
│   │   │   │   ├── ui/           # Base UI components (shadcn/ui)
│   │   │   │   ├── layout/       # Layout components (Header, Footer, etc.)
│   │   │   │   └── features/     # Feature-specific components
│   │   │   ├── pages/            # Page components
│   │   │   │   ├── home.tsx
│   │   │   │   ├── about.tsx
│   │   │   │   ├── services.tsx
│   │   │   │   ├── clients.tsx
│   │   │   │   ├── careers.tsx
│   │   │   │   ├── contact.tsx
│   │   │   │   ├── terms.tsx
│   │   │   │   ├── privacy.tsx
│   │   │   │   └── admin/        # Admin panel pages
│   │   │   ├── lib/              # Utility functions
│   │   │   ├── hooks/            # Custom React hooks
│   │   │   ├── types/            # TypeScript type definitions
│   │   │   ├── App.tsx           # Main app component
│   │   │   └── main.tsx          # Entry point
│   │   ├── public/               # Static assets
│   │   ├── .env                  # Environment variables (gitignored)
│   │   ├── .env.example          # Environment variables template
│   │   ├── index.html
│   │   ├── vite.config.ts
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   ├── api-server/               # Backend Express API server
│   │   ├── src/
│   │   │   ├── routes/           # API route handlers
│   │   │   │   ├── index.ts
│   │   │   │   ├── health.ts
│   │   │   │   ├── jobs.ts       # Job endpoints (TODO)
│   │   │   │   ├── applications.ts # Application endpoints (TODO)
│   │   │   │   ├── clients.ts    # Client endpoints (TODO)
│   │   │   │   ├── testimonials.ts # Testimonial endpoints (TODO)
│   │   │   │   ├── faqs.ts       # FAQ endpoints (TODO)
│   │   │   │   ├── content.ts    # Content endpoints (TODO)
│   │   │   │   ├── contact.ts    # Contact form endpoint (TODO)
│   │   │   │   └── auth.ts       # Authentication endpoints (TODO)
│   │   │   ├── middlewares/      # Express middlewares
│   │   │   │   ├── auth.ts       # Authentication middleware (TODO)
│   │   │   │   ├── validation.ts # Request validation (TODO)
│   │   │   │   └── error.ts      # Error handling (TODO)
│   │   │   ├── lib/              # Utility functions
│   │   │   │   └── logger.ts     # Pino logger
│   │   │   ├── app.ts            # Express app setup
│   │   │   └── index.ts          # Server entry point
│   │   ├── dist/                 # Compiled output
│   │   ├── .env                  # Environment variables (gitignored)
│   │   ├── .env.example          # Environment variables template
│   │   ├── build.mjs             # Build script
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   └── mockup-sandbox/           # Design mockup preview tool
│       ├── src/
│       ├── index.html
│       ├── vite.config.ts
│       └── package.json
│
├── packages/                      # Shared packages
│   ├── db/                       # Database schema and client
│   │   ├── src/
│   │   │   ├── schema/           # Drizzle ORM schemas
│   │   │   │   ├── index.ts
│   │   │   │   ├── admins.ts
│   │   │   │   ├── jobs.ts
│   │   │   │   ├── applications.ts
│   │   │   │   ├── clients.ts
│   │   │   │   ├── testimonials.ts
│   │   │   │   ├── faqs.ts
│   │   │   │   ├── content.ts
│   │   │   │   └── contacts.ts
│   │   │   ├── index.ts          # Database client export
│   │   │   └── index-sqlite.ts   # SQLite client (dev)
│   │   ├── migrations/           # Database migrations
│   │   ├── drizzle.config.ts
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   ├── api-spec/                 # OpenAPI specification
│   │   ├── openapi.yaml          # API specification
│   │   ├── orval.config.ts       # Code generation config
│   │   └── package.json
│   │
│   ├── api-zod/                  # Zod validation schemas
│   │   ├── src/
│   │   │   └── schemas/          # Generated from OpenAPI
│   │   ├── dist/
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   └── api-client-react/         # React Query hooks
│       ├── src/
│       │   ├── generated/        # Generated API client
│       │   ├── custom-fetch.ts   # Custom fetch wrapper
│       │   └── index.ts
│       ├── dist/
│       ├── tsconfig.json
│       └── package.json
│
├── scripts/                       # Build and utility scripts
│   ├── src/
│   │   └── hello.ts
│   ├── post-merge.sh             # Git hook script
│   ├── tsconfig.json
│   └── package.json
│
├── docs/                          # Documentation (TODO)
│   ├── API.md                    # API documentation
│   ├── DEPLOYMENT.md             # Deployment guide
│   └── DEVELOPMENT.md            # Development guide
│
├── .github/                       # GitHub configuration (TODO)
│   └── workflows/                # CI/CD workflows
│       ├── ci.yml                # Continuous integration
│       └── deploy.yml            # Deployment workflow
│
├── node_modules/                  # Dependencies (pnpm workspace)
├── .gitignore                    # Git ignore rules
├── .npmrc                        # npm configuration
├── package.json                  # Root package.json
├── pnpm-lock.yaml                # Dependency lock file
├── pnpm-workspace.yaml           # Workspace configuration
├── tsconfig.base.json            # Base TypeScript config
├── tsconfig.json                 # Root TypeScript config
├── README.md                     # Project documentation
└── PROJECT_STRUCTURE.md          # This file
```

## Package Dependencies

### Dependency Graph
```
apps/upfront
  ├── @workspace/api-client-react
  │   └── @workspace/api-zod
  └── (UI libraries, React, etc.)

apps/api-server
  ├── @workspace/db
  └── @workspace/api-zod

packages/api-client-react
  └── @workspace/api-zod

packages/api-zod
  └── (generated from api-spec)

packages/db
  └── (Drizzle ORM, PostgreSQL)
```

## Key Technologies

### Frontend (apps/upfront)
- **Framework**: React 19 + Vite
- **Routing**: Wouter
- **Styling**: Tailwind CSS 4
- **UI Components**: Radix UI + shadcn/ui
- **Forms**: React Hook Form + Zod
- **Animations**: Framer Motion
- **State Management**: TanStack Query
- **Type Safety**: TypeScript

### Backend (apps/api-server)
- **Framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod
- **Logging**: Pino
- **Authentication**: Google OAuth (TODO)
- **Type Safety**: TypeScript

### Database (packages/db)
- **ORM**: Drizzle ORM
- **Database**: PostgreSQL (production), SQLite (development)
- **Migrations**: Drizzle Kit

### API Layer
- **Specification**: OpenAPI 3.0
- **Code Generation**: Orval
- **Validation**: Zod
- **Client**: TanStack Query

## Environment Variables

### Frontend (.env in apps/upfront)
```env
VITE_API_URL=http://localhost:3000
BASE_PATH=/
PORT=5173
```

### Backend (.env in apps/api-server)
```env
DATABASE_URL=postgresql://localhost:5432/upfront
PORT=3000
NODE_ENV=development
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_secret
GOOGLE_CALLBACK_URL=http://localhost:3000/api/auth/google/callback
SESSION_SECRET=your_session_secret
ADMIN_EMAIL=admin@upfront.com
FRONTEND_URL=http://localhost:5173
```

## Development Workflow

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Database Setup
```bash
cd packages/db
pnpm run db:push
```

### 3. Start Development Servers
```bash
# Terminal 1 - API Server
cd apps/api-server
pnpm run dev

# Terminal 2 - Frontend
cd apps/upfront
pnpm run dev
```

### 4. Build for Production
```bash
# Build all packages
pnpm run build

# Type check
pnpm run typecheck
```

## TODO: Missing Implementation

### Critical
- [ ] Implement all API endpoints in api-server
- [ ] Add authentication middleware (Google OAuth)
- [ ] Add rate limiting
- [ ] Configure CORS properly
- [ ] Add error handling middleware
- [ ] Implement file upload for resumes
- [ ] Add database migrations
- [ ] Remove console.log from production code

### Important
- [ ] Add comprehensive tests
- [ ] Set up CI/CD pipeline
- [ ] Add API documentation
- [ ] Configure production environment
- [ ] Add monitoring and logging
- [ ] Security headers (helmet)
- [ ] Input validation on all endpoints

### Nice to Have
- [ ] Add Storybook for component documentation
- [ ] Add E2E tests
- [ ] Performance monitoring
- [ ] Analytics integration
- [ ] SEO optimization

## Notes

- This is a pnpm workspace monorepo
- All dependencies are managed at the root level
- Shared packages are in `packages/`
- Applications are in `apps/`
- Use `workspace:*` protocol for internal dependencies
- Environment files (.env) are gitignored
- Only .env.example files should be committed
