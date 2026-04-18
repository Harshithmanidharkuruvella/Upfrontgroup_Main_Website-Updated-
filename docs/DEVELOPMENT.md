# Development Guide

## Prerequisites

- Node.js 18+ (recommended: 20+)
- pnpm 8+
- PostgreSQL 14+ (for production)
- Git

## Initial Setup

### 1. Clone and Install

```bash
git clone <repository-url>
cd upfront
pnpm install
```

### 2. Environment Configuration

Copy the example environment files:

```bash
# Frontend
cp apps/upfront/.env.example apps/upfront/.env

# Backend
cp apps/api-server/.env.example apps/api-server/.env
```

Edit the `.env` files with your local configuration.

### 3. Database Setup

For local development, you can use SQLite (no setup required) or PostgreSQL:

#### Option A: SQLite (Quick Start)
The project is configured to use SQLite by default for development.

```bash
cd packages/db
pnpm run db:push
```

#### Option B: PostgreSQL (Production-like)

1. Install PostgreSQL
2. Create a database:
   ```bash
   createdb upfront
   ```
3. Update `DATABASE_URL` in `apps/api-server/.env`
4. Run migrations:
   ```bash
   cd packages/db
   pnpm run db:push
   ```

## Running the Application

### Development Mode

Start both frontend and backend:

```bash
# Terminal 1 - Backend API
cd apps/api-server
pnpm run dev

# Terminal 2 - Frontend
cd apps/upfront
pnpm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000
- API Health Check: http://localhost:3000/api/health

### Build for Production

```bash
# Build all packages
pnpm run build

# Type check all packages
pnpm run typecheck
```

## Project Structure

See [PROJECT_STRUCTURE.md](../PROJECT_STRUCTURE.md) for detailed information.

## Development Workflow

### 1. Creating New Features

1. Create a new branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. Make your changes

3. Test your changes:
   ```bash
   pnpm run typecheck
   # Run tests when available
   ```

4. Commit and push:
   ```bash
   git add .
   git commit -m "feat: your feature description"
   git push origin feature/your-feature-name
   ```

### 2. Database Changes

When modifying database schema:

1. Edit schema files in `packages/db/src/schema/`
2. Generate migration:
   ```bash
   cd packages/db
   pnpm run db:generate
   ```
3. Apply migration:
   ```bash
   pnpm run db:push
   ```

### 3. API Changes

When modifying API endpoints:

1. Update OpenAPI spec in `packages/api-spec/openapi.yaml`
2. Regenerate client code:
   ```bash
   cd packages/api-spec
   pnpm run generate
   ```
3. Implement the endpoint in `apps/api-server/src/routes/`

## Common Tasks

### Adding a New Package

```bash
# Create package directory
mkdir -p packages/new-package/src

# Create package.json
cd packages/new-package
pnpm init

# Add to workspace in pnpm-workspace.yaml if needed
```

### Installing Dependencies

```bash
# Install for entire workspace
pnpm install <package-name>

# Install for specific package
pnpm --filter @workspace/package-name add <dependency>

# Install dev dependency
pnpm --filter @workspace/package-name add -D <dependency>
```

### Cleaning Build Artifacts

```bash
# Remove all dist folders
find . -name "dist" -type d -not -path "*/node_modules/*" -exec rm -rf {} +

# Remove all .tsbuildinfo files
find . -name "*.tsbuildinfo" -not -path "*/node_modules/*" -delete
```

## Troubleshooting

### Port Already in Use

If you get "port already in use" errors:

```bash
# Find process using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>
```

### Database Connection Issues

1. Check PostgreSQL is running:
   ```bash
   pg_isready
   ```

2. Verify DATABASE_URL in `.env`

3. Check database exists:
   ```bash
   psql -l
   ```

### TypeScript Errors

1. Clean build artifacts:
   ```bash
   rm -rf packages/*/dist apps/*/dist
   rm -rf **/*.tsbuildinfo
   ```

2. Rebuild:
   ```bash
   pnpm run build
   ```

### pnpm Issues

1. Clear pnpm cache:
   ```bash
   pnpm store prune
   ```

2. Reinstall dependencies:
   ```bash
   rm -rf node_modules
   rm pnpm-lock.yaml
   pnpm install
   ```

## Code Style

- Use TypeScript for all new code
- Follow existing code formatting (Prettier)
- Use meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused

## Git Workflow

- `main` - Production-ready code
- `develop` - Development branch
- `feature/*` - New features
- `fix/*` - Bug fixes
- `hotfix/*` - Urgent production fixes

## Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Express Documentation](https://expressjs.com)
- [Drizzle ORM Documentation](https://orm.drizzle.team)
- [TanStack Query Documentation](https://tanstack.com/query)
- [Tailwind CSS Documentation](https://tailwindcss.com)
