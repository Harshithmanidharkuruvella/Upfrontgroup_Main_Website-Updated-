# UpFront - Company Informational Website

A modern, full-stack company website with an admin panel for managing content, job postings, and applications.

[![CI](https://github.com/your-org/upfront/workflows/CI/badge.svg)](https://github.com/your-org/upfront/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## 🚀 Project Overview
    
**Project Name:** UpFront  
**Website Type:** Company Informational Website  
**Description:** A website to showcase company details, services, and recruitment, with an admin panel to manage content and job postings.

**Status:** 🚧 In Development - Not Production Ready

## Tech Stack

- **Frontend:** React + Vite + TypeScript
- **Backend:** Node.js + Express
- **Database:** PostgreSQL with Drizzle ORM
- **Hosting:** Vercel
- **Authentication:** Google OAuth
- **UI Components:** Radix UI + Tailwind CSS
- **State Management:** TanStack Query

## Features

### Public Website
- **Home Page:** Company introduction, highlights, FAQ section, testimonials, call-to-action
- **About Page:** Company details, mission and vision
- **Services Page:** Description of offerings
- **Clients Page:** List of clients/partners with logos and project descriptions
- **Careers Page:** Dynamic job listings with application form
- **Contact Page:** Contact form and company contact details
- **Terms & Conditions:** Usage rules and legal disclaimers
- **Privacy Policy:** Data collection and usage details

### Admin Panel
- **Dashboard:** Overview of jobs and applications
- **Manage Jobs:** Add, edit, delete job postings
- **Manage Applications:** View applicant details, download resumes
- **Manage Clients:** Add, edit, delete client entries
- **Manage Testimonials:** Add, edit, delete testimonials
- **Manage FAQs:** Add, edit, delete FAQ entries
- **Manage Content:** Update About and Services content
- **Secure Authentication:** Google OAuth for admin access

## Project Structure

```
Asset-Manager-1/
├── apps/
│   ├── upfront/          # Frontend React application
│   ├── api-server/       # Backend Express API
│   └── mockup-sandbox/   # Design mockups
├── packages/
│   ├── db/              # Database schema and migrations
│   ├── api-spec/        # OpenAPI specification
│   ├── api-zod/         # Zod validation schemas
│   └── api-client-react/ # React Query hooks
└── scripts/             # Build and deployment scripts
```

## 📋 Table of Contents

- [Quick Start](#-quick-start)
- [Project Structure](#-project-structure)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Documentation](#-documentation)
- [Development](#-development)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ (recommended: 20+)
- pnpm 8+
- PostgreSQL 14+ (optional for development, SQLite is used by default)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd upfront
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   # Frontend
   cp apps/upfront/.env.example apps/upfront/.env
   
   # Backend
   cp apps/api-server/.env.example apps/api-server/.env
   ```
   
   Edit the `.env` files with your configuration.

4. **Initialize database**
   ```bash
   cd packages/db
   pnpm run db:push
   cd ../..
   ```

5. **Start development servers**
   ```bash
   # Terminal 1 - Backend API
   cd apps/api-server
   pnpm run dev
   
   # Terminal 2 - Frontend
   cd apps/upfront
   pnpm run dev
   ```

6. **Open your browser**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3000
   - API Health: http://localhost:3000/api/health

## 📁 Project Structure

```
upfront/
├── apps/
│   ├── upfront/          # Frontend React application
│   ├── api-server/       # Backend Express API
│   └── mockup-sandbox/   # Design mockup preview
├── packages/
│   ├── db/              # Database schema (Drizzle ORM)
│   ├── api-spec/        # OpenAPI specification
│   ├── api-zod/         # Zod validation schemas
│   └── api-client-react/ # React Query hooks
├── docs/                # Documentation
└── scripts/             # Build and utility scripts
```

See [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) for detailed information.

## ✨ Features

### Public Website
- ✅ **Home Page** - Company introduction, highlights, FAQ, testimonials
- ✅ **About Page** - Company details, mission and vision
- ✅ **Services Page** - Description of offerings
- ✅ **Clients Page** - Client/partner showcase
- ✅ **Careers Page** - Dynamic job listings
- ✅ **Contact Page** - Contact form
- ✅ **Terms & Privacy** - Legal pages

### Admin Panel (TODO)
- ⏳ **Dashboard** - Overview of jobs and applications
- ⏳ **Manage Jobs** - CRUD operations for job postings
- ⏳ **Manage Applications** - View applicants, download resumes
- ⏳ **Manage Clients** - CRUD operations for clients
- ⏳ **Manage Testimonials** - CRUD operations for testimonials
- ⏳ **Manage FAQs** - CRUD operations for FAQs
- ⏳ **Manage Content** - Update page content
- ⏳ **Authentication** - Google OAuth for admin access

## 📚 Documentation

- [Project Structure](./PROJECT_STRUCTURE.md) - Detailed project organization
- [Development Guide](./docs/DEVELOPMENT.md) - Setup and development workflow
- [API Documentation](./docs/API.md) - API endpoints and usage
- [Deployment Guide](./docs/DEPLOYMENT.md) - Production deployment instructions

## 🛠️ Development

### Available Scripts

```bash
# Install dependencies
pnpm install

# Type check all packages
pnpm run typecheck

# Build all packages
pnpm run build

# Start frontend dev server
cd apps/upfront && pnpm run dev

# Start backend dev server
cd apps/api-server && pnpm run dev
```

### Database Commands

```bash
cd packages/db

# Push schema changes to database
pnpm run db:push

# Generate migrations
pnpm run db:generate

# Open Drizzle Studio (database GUI)
pnpm run db:studio
```

## 🚀 Deployment

See [DEPLOYMENT.md](./docs/DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## ⚠️ Known Issues & TODO

### Critical
- [ ] Implement all API endpoints
- [ ] Add authentication middleware (Google OAuth)
- [ ] Add rate limiting
- [ ] Configure CORS properly
- [ ] Add error handling middleware
- [ ] Implement file upload for resumes
- [ ] Remove console.log from production code

### Important
- [ ] Add comprehensive tests
- [ ] Set up CI/CD pipeline
- [ ] Configure production environment
- [ ] Add monitoring and logging
- [ ] Security headers (helmet)
- [ ] Input validation on all endpoints

See [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) for complete TODO list.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Contact

- **Email:** contact@upfront.com
- **Website:** https://upfront.com
- **GitHub:** https://github.com/your-org/upfront

## 🙏 Acknowledgments

- [React](https://react.dev)
- [Vite](https://vitejs.dev)
- [Express](https://expressjs.com)
- [Drizzle ORM](https://orm.drizzle.team)
- [TanStack Query](https://tanstack.com/query)
- [Tailwind CSS](https://tailwindcss.com)
- [Radix UI](https://www.radix-ui.com)
- [shadcn/ui](https://ui.shadcn.com)
