# 🚀 START HERE - UpFront Project

Welcome to the UpFront project! This guide will help you get started quickly.

## 📋 Quick Navigation

### 🎯 First Time Here?
1. Read this file (you're doing it!)
2. Check [README.md](./README.md) for project overview
3. Follow [Quick Start](#-quick-start) below

### 📚 Documentation
- **[README.md](./README.md)** - Project overview & features
- **[PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)** - Complete structure guide
- **[STRUCTURE_SUMMARY.md](./STRUCTURE_SUMMARY.md)** - Visual diagrams
- **[docs/DEVELOPMENT.md](./docs/DEVELOPMENT.md)** - Development workflow
- **[docs/API.md](./docs/API.md)** - API endpoints
- **[docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md)** - Deployment guide
- **[CLEANUP_SUMMARY.md](./CLEANUP_SUMMARY.md)** - Recent changes

---

## 🚀 Quick Start

### ⚠️ IMPORTANT: Install pnpm First!

This project requires **pnpm** (not npm). Install it first:

```bash
# Option 1: Using Homebrew (Mac)
brew install pnpm

# Option 2: Using npm
npm install -g pnpm --prefix ~/.local
export PATH="$HOME/.local/bin:$PATH"

# Option 3: Using corepack
corepack enable

# Verify installation
pnpm --version
```

**📖 For detailed installation instructions, see [QUICK_START_GUIDE.md](./QUICK_START_GUIDE.md)**

### Prerequisites Check
```bash
# Check Node.js (need 18+)
node --version

# Check if pnpm is installed
pnpm --version

# If pnpm not found, install it:
npm install -g pnpm
# or
corepack enable
```

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Set Up Environment
```bash
# Copy environment files
cp apps/upfront/.env.example apps/upfront/.env
cp apps/api-server/.env.example apps/api-server/.env

# Edit the .env files with your settings
```

### 3. Initialize Database
```bash
cd packages/db
pnpm run db:push
cd ../..
```

### 4. Start Development
```bash
# Terminal 1 - Backend
cd apps/api-server
pnpm run dev

# Terminal 2 - Frontend  
cd apps/upfront
pnpm run dev
```

### 5. Open Browser
- Frontend: http://localhost:5173
- Backend: http://localhost:3000
- Health Check: http://localhost:3000/api/health

---

## 🗂️ Project Structure

```
upfront/
├── 📱 apps/              # Applications
│   ├── upfront/          # Frontend (React + Vite)
│   ├── api-server/       # Backend (Express)
│   └── mockup-sandbox/   # Design preview
│
├── 📦 packages/          # Shared packages
│   ├── db/              # Database (Drizzle ORM)
│   ├── api-spec/        # OpenAPI spec
│   ├── api-zod/         # Validation schemas
│   └── api-client-react/ # API hooks
│
├── 📚 docs/              # Documentation
│   ├── API.md
│   ├── DEVELOPMENT.md
│   └── DEPLOYMENT.md
│
└── 📝 Documentation files
    ├── README.md
    ├── PROJECT_STRUCTURE.md
    ├── STRUCTURE_SUMMARY.md
    └── START_HERE.md (this file)
```

---

## 🎯 What's Working

### ✅ Completed
- Frontend UI (all public pages)
- Database schema
- Project structure
- Documentation
- CI/CD setup

### 🚧 In Progress (TODO)
- API endpoints (only health check works)
- Authentication (Google OAuth)
- Admin panel
- File uploads

---

## 🛠️ Common Commands

### Development
```bash
# Type check all packages
pnpm run typecheck

# Build all packages
pnpm run build

# Start frontend dev server
cd apps/upfront && pnpm run dev

# Start backend dev server
cd apps/api-server && pnpm run dev
```

### Database
```bash
cd packages/db

# Apply schema changes
pnpm run db:push

# Generate migrations
pnpm run db:generate

# Open database GUI
pnpm run db:studio
```

### Cleaning
```bash
# Remove build artifacts
find . -name "dist" -type d -not -path "*/node_modules/*" -exec rm -rf {} +

# Remove TypeScript build info
find . -name "*.tsbuildinfo" -not -path "*/node_modules/*" -delete

# Reinstall dependencies
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Find process using port
lsof -i :3000  # or :5173

# Kill process
kill -9 <PID>
```

### Database Connection Error
1. Check PostgreSQL is running
2. Verify DATABASE_URL in `.env`
3. Try using SQLite (default for dev)

### TypeScript Errors
```bash
# Clean and rebuild
rm -rf packages/*/dist apps/*/dist
rm -rf **/*.tsbuildinfo
pnpm run build
```

### pnpm Issues
```bash
# Clear cache
pnpm store prune

# Reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

---

## 📖 Learning Path

### Day 1: Setup & Exploration
1. ✅ Install dependencies
2. ✅ Start dev servers
3. ✅ Explore frontend pages
4. ✅ Check API health endpoint
5. ✅ Read documentation

### Day 2: Understanding Structure
1. Read [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)
2. Explore database schema in `packages/db/src/schema/`
3. Check API spec in `packages/api-spec/openapi.yaml`
4. Review frontend components in `apps/upfront/src/`

### Day 3: Start Development
1. Pick a feature from TODO list
2. Implement API endpoint
3. Connect frontend to API
4. Test functionality

---

## 🎯 Next Steps

### For Developers
1. **Implement API Endpoints** - Start with jobs endpoint
2. **Add Authentication** - Set up Google OAuth
3. **Build Admin Panel** - Create management pages
4. **Add Tests** - Write unit and integration tests

### For Designers
1. Review UI components in `apps/upfront/src/components/ui/`
2. Check page designs in `apps/upfront/src/pages/`
3. Suggest improvements

### For Project Managers
1. Review [CHANGELOG.md](./CHANGELOG.md) for progress
2. Check TODO list in [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)
3. Plan sprints based on priorities

---

## 💡 Tips

1. **Read the docs** - Everything is documented
2. **Follow the structure** - Keep code organized
3. **Test as you go** - Don't skip testing
4. **Ask questions** - Check documentation first
5. **Keep it clean** - Follow existing patterns

---

## 🆘 Need Help?

### Documentation
- Check [docs/DEVELOPMENT.md](./docs/DEVELOPMENT.md) for detailed guides
- Review [docs/API.md](./docs/API.md) for API reference
- See [STRUCTURE_SUMMARY.md](./STRUCTURE_SUMMARY.md) for visual guides

### Common Issues
- See troubleshooting section above
- Check [docs/DEVELOPMENT.md](./docs/DEVELOPMENT.md) troubleshooting

### Still Stuck?
- Review error messages carefully
- Check environment variables
- Verify all dependencies are installed
- Try cleaning and rebuilding

---

## 📊 Project Status

**Current Version:** 0.1.0 (Development)  
**Status:** 🚧 In Active Development  
**Production Ready:** ❌ No (see TODO list)

**Last Updated:** April 17, 2024  
**Project Size:** ~505MB  
**Dependencies:** Managed with pnpm workspace

---

## 🎉 You're Ready!

You now have everything you need to start developing. The project is clean, organized, and well-documented.

**Happy coding! 🚀**

---

## 📌 Quick Links

- [Main README](./README.md)
- [Project Structure](./PROJECT_STRUCTURE.md)
- [Development Guide](./docs/DEVELOPMENT.md)
- [API Docs](./docs/API.md)
- [Deployment Guide](./docs/DEPLOYMENT.md)
- [Recent Changes](./CLEANUP_SUMMARY.md)
