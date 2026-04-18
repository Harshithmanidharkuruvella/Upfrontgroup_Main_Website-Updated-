# 🚀 Quick Start Guide - Run Locally

## ⚠️ Important: Install pnpm First

This project uses **pnpm** as the package manager. You need to install it before running the project.

### Install pnpm (Choose ONE method)

#### Method 1: Using Homebrew (Recommended for Mac)
```bash
brew install pnpm
```

#### Method 2: Using npm (if you have permission issues)
```bash
# Install in your home directory
npm install -g pnpm --prefix ~/.local

# Add to PATH (add this to your ~/.zshrc or ~/.bashrc)
export PATH="$HOME/.local/bin:$PATH"

# Reload shell
source ~/.zshrc  # or source ~/.bashrc
```

#### Method 3: Using corepack (Built into Node.js)
```bash
corepack enable
corepack prepare pnpm@8 --activate
```

#### Method 4: Using standalone script
```bash
curl -fsSL https://get.pnpm.io/install.sh | sh -
```

After installation, verify:
```bash
pnpm --version
# Should show: 8.x.x or higher
```

---

## 🚀 Start the Application

### Step 1: Install Dependencies
```bash
cd Asset-Manager-1
pnpm install
```

This will install all dependencies for the entire monorepo.

### Step 2: Start Backend Server

Open a new terminal:

```bash
cd Asset-Manager-1/apps/api-server
pnpm run dev
```

You should see:
```
Server listening on port 3000
```

**Backend will be available at:** http://localhost:3000

**Test it:** http://localhost:3000/api/health

### Step 3: Start Frontend Server

Open another terminal:

```bash
cd Asset-Manager-1/apps/upfront
pnpm run dev
```

You should see:
```
VITE ready in XXX ms
Local: http://localhost:5173/
```

**Frontend will be available at:** http://localhost:5173

---

## 🌐 Access the Application

Once both servers are running:

1. **Open your browser** and go to: http://localhost:5173

2. **Explore the pages:**
   - Home: http://localhost:5173/
   - About: http://localhost:5173/about
   - Services: http://localhost:5173/services
   - Clients: http://localhost:5173/clients
   - Careers: http://localhost:5173/careers
   - Contact: http://localhost:5173/contact

3. **API Health Check:** http://localhost:3000/api/health

---

## 🛑 Stop the Servers

Press `Ctrl + C` in each terminal to stop the servers.

---

## 🐛 Troubleshooting

### Problem: "pnpm: command not found"
**Solution:** Install pnpm using one of the methods above.

### Problem: "Port 3000 already in use"
**Solution:** Kill the process using port 3000:
```bash
# Find the process
lsof -ti:3000

# Kill it (replace PID with the number from above)
kill -9 <PID>
```

### Problem: "Port 5173 already in use"
**Solution:** Kill the process using port 5173:
```bash
lsof -ti:5173
kill -9 <PID>
```

### Problem: Dependencies not installing
**Solution:** Clear cache and reinstall:
```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Problem: Build errors
**Solution:** Clean and rebuild:
```bash
# Remove build artifacts
find . -name "dist" -type d -not -path "*/node_modules/*" -exec rm -rf {} +
find . -name "*.tsbuildinfo" -not -path "*/node_modules/*" -delete

# Rebuild
pnpm run build
```

---

## 📝 Alternative: Using npm (Not Recommended)

If you absolutely cannot install pnpm, you can try using npm, but it's not officially supported:

```bash
# Install dependencies
npm install

# Start backend
cd apps/api-server
npm run dev

# Start frontend (in another terminal)
cd apps/upfront
npm run dev
```

**Note:** Using npm may cause issues because this is a pnpm workspace project.

---

## ✅ Verification Checklist

- [ ] pnpm is installed (`pnpm --version` works)
- [ ] Dependencies are installed (`node_modules` folder exists)
- [ ] Backend server is running (http://localhost:3000/api/health returns OK)
- [ ] Frontend server is running (http://localhost:5173 loads)
- [ ] No errors in terminal

---

## 🎯 What's Working

### ✅ Frontend (Fully Functional)
- All public pages are working
- UI components are styled
- Navigation works
- Forms are functional (but don't submit to API yet)

### ⚠️ Backend (Partially Functional)
- Health check endpoint works: `/api/health`
- Other endpoints are NOT implemented yet (TODO)

---

## 📚 Next Steps

Once you have it running:

1. **Explore the frontend** - Check out all the pages
2. **Read the documentation** - See [START_HERE.md](./START_HERE.md)
3. **Start development** - Implement missing API endpoints

---

## 🆘 Still Having Issues?

1. Check Node.js version: `node --version` (need 18+)
2. Check npm version: `npm --version`
3. Make sure you're in the correct directory
4. Read the error messages carefully
5. Check [docs/DEVELOPMENT.md](./docs/DEVELOPMENT.md) for more details

---

## 📞 Quick Commands Reference

```bash
# Install pnpm (Homebrew)
brew install pnpm

# Install dependencies
pnpm install

# Start backend
cd apps/api-server && pnpm run dev

# Start frontend (new terminal)
cd apps/upfront && pnpm run dev

# Stop servers
Ctrl + C

# Check what's running on ports
lsof -ti:3000  # Backend
lsof -ti:5173  # Frontend
```

---

**Happy coding! 🚀**
