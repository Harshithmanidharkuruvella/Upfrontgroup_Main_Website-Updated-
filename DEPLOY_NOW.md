# 🚀 Deploy to Vercel NOW - Quick Guide

## ⚡ Fastest Way to Deploy (5 minutes)

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

This will open your browser. Sign in with GitHub, GitLab, or email.

### Step 3: Deploy Frontend

```bash
cd Asset-Manager-1/apps/upfront
vercel --prod
```

Follow the prompts:
- **Set up and deploy?** Yes
- **Which scope?** Your account
- **Link to existing project?** No
- **Project name?** upfront (or your choice)
- **Directory?** ./ (current directory)
- **Override settings?** No

### Step 4: Deploy Backend

```bash
cd ../api-server
vercel --prod
```

Follow the same prompts.

---

## 🎉 That's It!

You'll get two URLs:
- **Frontend:** `https://upfront-xxx.vercel.app`
- **Backend:** `https://upfront-api-xxx.vercel.app`

---

## ⚙️ Configure Environment Variables

### For Frontend:

1. Go to https://vercel.com/dashboard
2. Select your frontend project
3. Go to **Settings** → **Environment Variables**
4. Add:
   ```
   VITE_API_URL = https://your-backend-url.vercel.app
   ```
5. Redeploy: `vercel --prod`

### For Backend:

1. Select your backend project
2. Add these variables:
   ```
   DATABASE_URL = your_database_connection_string
   SESSION_SECRET = random_secret_string_here
   ADMIN_EMAIL = admin@yourdomain.com
   FRONTEND_URL = https://your-frontend-url.vercel.app
   NODE_ENV = production
   ```

---

## 🗄️ Quick Database Setup

### Option 1: Vercel Postgres (Easiest)

1. In your backend project dashboard
2. Go to **Storage** tab
3. Click **Create Database** → **Postgres**
4. Copy the connection string
5. Add as `DATABASE_URL` environment variable

### Option 2: Supabase (Free)

1. Go to https://supabase.com
2. Create new project
3. Get connection string from Settings → Database
4. Add as `DATABASE_URL`

---

## ✅ Verify Deployment

### Frontend:
Visit: `https://your-frontend-url.vercel.app`

### Backend:
Visit: `https://your-backend-url.vercel.app/api/healthz`

Should return: `{"status":"ok"}`

---

## 🔄 Update Deployment

Whenever you make changes:

```bash
# Frontend
cd apps/upfront
vercel --prod

# Backend
cd apps/api-server
vercel --prod
```

---

## 📱 Use the Deployment Script

Or use the automated script:

```bash
cd Asset-Manager-1
./deploy-to-vercel.sh
```

---

## 🆘 Troubleshooting

### "vercel: command not found"
```bash
npm install -g vercel
```

### Build fails
Check the build logs in Vercel dashboard. Common issues:
- Missing environment variables
- TypeScript errors
- Missing dependencies

### Can't access deployed site
- Check if deployment completed successfully
- Verify domain is correct
- Check browser console for errors

---

## 📖 Need More Details?

See **VERCEL_DEPLOYMENT.md** for comprehensive guide including:
- Database setup
- Google OAuth configuration
- Custom domains
- Monitoring
- CI/CD setup

---

## 🎯 Quick Commands

```bash
# Install CLI
npm install -g vercel

# Login
vercel login

# Deploy (production)
vercel --prod

# View logs
vercel logs

# List deployments
vercel ls

# Open dashboard
vercel
```

---

**Your site will be live in minutes! 🚀**
