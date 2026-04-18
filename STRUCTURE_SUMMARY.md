# Project Structure Summary

## 📊 Visual Overview

```
┌─────────────────────────────────────────────────────────────┐
│                      UPFRONT MONOREPO                        │
│                    (pnpm workspace)                          │
└─────────────────────────────────────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        │                     │                     │
    ┌───▼────┐          ┌────▼─────┐         ┌────▼────┐
    │  APPS  │          │ PACKAGES │         │  DOCS   │
    └───┬────┘          └────┬─────┘         └────┬────┘
        │                    │                     │
        │                    │                     │
┌───────┼────────┐    ┌──────┼──────┐      ┌──────┼──────┐
│       │        │    │      │      │      │      │      │
▼       ▼        ▼    ▼      ▼      ▼      ▼      ▼      ▼
upfront api-   mockup db   api-  api-   API.md DEV.md DEPLOY
        server sandbox     spec  zod                    .md
                                client
```

## 🏗️ Architecture Layers

### Layer 1: Frontend (User Interface)
```
┌──────────────────────────────────────────┐
│         apps/upfront (React)             │
│  ┌────────────────────────────────────┐  │
│  │  Public Pages  │  Admin Panel      │  │
│  │  - Home        │  - Dashboard      │  │
│  │  - About       │  - Manage Jobs    │  │
│  │  - Services    │  - Applications   │  │
│  │  - Clients     │  - Content        │  │
│  │  - Careers     │                   │  │
│  │  - Contact     │                   │  │
│  └────────────────────────────────────┘  │
└──────────────────────────────────────────┘
                    │
                    │ HTTP/REST
                    ▼
```

### Layer 2: API Layer (Business Logic)
```
┌──────────────────────────────────────────┐
│      apps/api-server (Express)           │
│  ┌────────────────────────────────────┐  │
│  │  Routes & Controllers              │  │
│  │  - Jobs                            │  │
│  │  - Applications                    │  │
│  │  - Clients                         │  │
│  │  - Testimonials                    │  │
│  │  - FAQs                            │  │
│  │  - Content                         │  │
│  │  - Auth (Google OAuth)             │  │
│  └────────────────────────────────────┘  │
│  ┌────────────────────────────────────┐  │
│  │  Middlewares                       │  │
│  │  - Authentication                  │  │
│  │  - Validation                      │  │
│  │  - Error Handling                  │  │
│  │  - Rate Limiting                   │  │
│  └────────────────────────────────────┘  │
└──────────────────────────────────────────┘
                    │
                    │ SQL
                    ▼
```

### Layer 3: Data Layer (Persistence)
```
┌──────────────────────────────────────────┐
│      packages/db (Drizzle ORM)           │
│  ┌────────────────────────────────────┐  │
│  │  Database Schema                   │  │
│  │  - admins                          │  │
│  │  - jobs                            │  │
│  │  - applications                    │  │
│  │  - clients                         │  │
│  │  - testimonials                    │  │
│  │  - faqs                            │  │
│  │  - content                         │  │
│  │  - contacts                        │  │
│  └────────────────────────────────────┘  │
└──────────────────────────────────────────┘
                    │
                    ▼
         ┌──────────────────┐
         │   PostgreSQL     │
         │   (Production)   │
         └──────────────────┘
```

### Supporting Packages
```
┌─────────────────────────────────────────────────┐
│  packages/api-spec (OpenAPI)                    │
│  - API specification (openapi.yaml)             │
│  - Code generation config                       │
└─────────────────────────────────────────────────┘
                    │
                    │ generates
                    ▼
┌─────────────────────────────────────────────────┐
│  packages/api-zod (Validation)                  │
│  - Zod schemas for request/response validation  │
└─────────────────────────────────────────────────┘
                    │
                    │ uses
                    ▼
┌─────────────────────────────────────────────────┐
│  packages/api-client-react (React Query)        │
│  - Type-safe API hooks                          │
│  - Automatic caching & refetching               │
└─────────────────────────────────────────────────┘
```

## 📦 Package Dependencies

```
apps/upfront
├── @workspace/api-client-react ──┐
├── react                         │
├── react-dom                     │
├── @tanstack/react-query         │
├── tailwindcss                   │
├── framer-motion                 │
└── radix-ui/*                    │
                                  │
apps/api-server                   │
├── @workspace/db ──┐             │
├── @workspace/api-zod ◄──────────┤
├── express         │             │
├── pino            │             │
└── cors            │             │
                    │             │
packages/db         │             │
├── drizzle-orm     │             │
├── pg              │             │
└── better-sqlite3  │             │
                    │             │
packages/api-zod ◄──┴─────────────┘
└── zod

packages/api-client-react
├── @workspace/api-zod
└── @tanstack/react-query
```

## 🔄 Data Flow

### Public User Flow
```
User Browser
    │
    │ 1. Visit website
    ▼
Frontend (React)
    │
    │ 2. Fetch data
    ▼
API Server (Express)
    │
    │ 3. Query database
    ▼
Database (PostgreSQL)
    │
    │ 4. Return data
    ▼
API Server
    │
    │ 5. Send response
    ▼
Frontend
    │
    │ 6. Render UI
    ▼
User sees content
```

### Admin User Flow
```
Admin Browser
    │
    │ 1. Click "Login"
    ▼
Frontend redirects to /api/auth/google
    │
    │ 2. OAuth flow
    ▼
Google OAuth
    │
    │ 3. User authenticates
    ▼
API Server receives callback
    │
    │ 4. Create session
    ▼
Frontend receives session cookie
    │
    │ 5. Access admin panel
    ▼
Admin can manage content
```

### Job Application Flow
```
Candidate
    │
    │ 1. Fill application form
    ▼
Frontend (React Hook Form)
    │
    │ 2. Validate with Zod
    ▼
API Client (React Query)
    │
    │ 3. POST /api/applications
    ▼
API Server
    │
    │ 4. Validate request
    ▼
Upload resume to storage
    │
    │ 5. Save to database
    ▼
Database
    │
    │ 6. Send confirmation
    ▼
Candidate receives success message
```

## 📂 File Organization

### Frontend Structure
```
apps/upfront/src/
├── components/
│   ├── ui/              # Base components (shadcn/ui)
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   └── ...
│   ├── layout/          # Layout components
│   │   ├── header.tsx
│   │   ├── footer.tsx
│   │   └── navigation.tsx
│   └── features/        # Feature-specific components
│       ├── job-card.tsx
│       └── contact-form.tsx
├── pages/               # Page components
│   ├── home.tsx
│   ├── about.tsx
│   └── admin/
│       ├── dashboard.tsx
│       └── jobs.tsx
├── lib/                 # Utilities
│   └── utils.ts
├── hooks/               # Custom hooks
│   └── use-jobs.ts
└── types/               # TypeScript types
    └── index.ts
```

### Backend Structure
```
apps/api-server/src/
├── routes/              # Route handlers
│   ├── index.ts
│   ├── jobs.ts
│   ├── applications.ts
│   └── auth.ts
├── middlewares/         # Express middlewares
│   ├── auth.ts
│   ├── validation.ts
│   └── error.ts
├── lib/                 # Utilities
│   └── logger.ts
├── app.ts               # Express app setup
└── index.ts             # Entry point
```

### Database Structure
```
packages/db/src/
├── schema/              # Drizzle schemas
│   ├── index.ts
│   ├── jobs.ts
│   ├── applications.ts
│   └── ...
├── migrations/          # SQL migrations
│   └── 0001_initial.sql
└── index.ts             # DB client export
```

## 🔐 Security Layers

```
┌─────────────────────────────────────────┐
│  1. HTTPS/TLS (Transport Security)     │
└─────────────────────────────────────────┘
                  │
┌─────────────────────────────────────────┐
│  2. CORS (Cross-Origin Protection)      │
└─────────────────────────────────────────┘
                  │
┌─────────────────────────────────────────┐
│  3. Rate Limiting (DDoS Protection)     │
└─────────────────────────────────────────┘
                  │
┌─────────────────────────────────────────┐
│  4. Authentication (Google OAuth)       │
└─────────────────────────────────────────┘
                  │
┌─────────────────────────────────────────┐
│  5. Authorization (Admin Check)         │
└─────────────────────────────────────────┘
                  │
┌─────────────────────────────────────────┐
│  6. Input Validation (Zod Schemas)      │
└─────────────────────────────────────────┘
                  │
┌─────────────────────────────────────────┐
│  7. SQL Injection Protection (ORM)      │
└─────────────────────────────────────────┘
```

## 🚀 Deployment Architecture

```
┌──────────────────────────────────────────────┐
│              Vercel Edge Network             │
│                   (CDN)                      │
└──────────────────┬───────────────────────────┘
                   │
        ┌──────────┴──────────┐
        │                     │
┌───────▼────────┐   ┌────────▼────────┐
│   Frontend     │   │   API Server    │
│   (Static)     │   │   (Serverless)  │
│                │   │                 │
│  Vercel Edge   │   │  Vercel         │
│  Functions     │   │  Functions      │
└────────────────┘   └────────┬────────┘
                              │
                     ┌────────▼────────┐
                     │   PostgreSQL    │
                     │   (Vercel DB)   │
                     └─────────────────┘
```

## 📊 Current Status

### ✅ Completed
- [x] Project structure setup
- [x] Frontend pages (public)
- [x] UI components
- [x] Database schema
- [x] API specification
- [x] Documentation

### 🚧 In Progress
- [ ] API endpoints implementation
- [ ] Authentication system
- [ ] Admin panel pages
- [ ] File upload system

### ⏳ Planned
- [ ] Tests
- [ ] CI/CD
- [ ] Monitoring
- [ ] Production deployment

## 📝 Quick Reference

### Start Development
```bash
# Backend
cd apps/api-server && pnpm run dev

# Frontend
cd apps/upfront && pnpm run dev
```

### Build for Production
```bash
pnpm run build
```

### Database Commands
```bash
cd packages/db
pnpm run db:push      # Apply schema changes
pnpm run db:generate  # Generate migrations
pnpm run db:studio    # Open database GUI
```

### Type Check
```bash
pnpm run typecheck
```

---

For more details, see:
- [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) - Complete structure
- [docs/DEVELOPMENT.md](./docs/DEVELOPMENT.md) - Development guide
- [docs/API.md](./docs/API.md) - API documentation
- [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) - Deployment guide
