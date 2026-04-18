# 🚀 Deploy to Vercel - Step by Step Guide

## Prerequisites

1. **Vercel Account** - Sign up at https://vercel.com (free)
2. **GitHub Account** - Your code should be in a GitHub repository
3. **Git** - Make sure your code is committed

---

## 📦 Option 1: Deploy via Vercel Dashboard (Easiest)

### Step 1: Push to GitHub

```bash
cd Asset-Manager-1

# Initialize git if not already done
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - ready for deployment"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy Frontend

1. Go to https://vercel.com/dashboard
2. Click **"Add New Project"**
3. Import your GitHub repository
4. Configure the project:
   - **Framework Preset:** Vite
   - **Root Directory:** `apps/upfront`
   - **Build Command:** `cd ../.. && pnpm install && pnpm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `pnpm install`

5. Add Environment Variables:
   ```
   VITE_API_URL=https://your-api-domain.vercel.app
   BASE_PATH=/
   ```

6. Click **"Deploy"**

### Step 3: Deploy Backend (Separate Project)

1. Click **"Add New Project"** again
2. Import the same repository
3. Configure:
   - **Framework Preset:** Other
   - **Root Directory:** `apps/api-server`
   - **Build Command:** `cd ../.. && pnpm install && cd apps/api-server && pnpm run build`
   - **Output Directory:** `dist`

4. Add Environment Variables:
   ```
   DATABASE_URL=your_database_url
   PORT=3000
   NODE_ENV=production
   SESSION_SECRET=your_random_secret_here
   ADMIN_EMAIL=admin@yourdomain.com
   FRONTEND_URL=https://your-frontend-domain.vercel.app
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   GOOGLE_CALLBACK_URL=https://your-api-domain.vercel.app/api/auth/google/callback
   ```

5. Click **"Deploy"**

### Step 4: Update Frontend Environment

1. Go to your frontend project settings
2. Update `VITE_API_URL` with your backend URL
3. Redeploy

---

## 📦 Option 2: Deploy via Vercel CLI (Advanced)

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Login

```bash
vercel login
```

### Step 3: Deploy Frontend

```bash
cd Asset-Manager-1/apps/upfront

# First deployment
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? upfront-frontend
# - Directory? ./
# - Override settings? No

# For production deployment
vercel --prod
```

### Step 4: Deploy Backend

```bash
cd ../api-server

# First deployment
vercel

# Follow the prompts
# - Project name? upfront-backend

# For production
vercel --prod
```

### Step 5: Set Environment Variables

```bash
# For frontend
cd ../upfront
vercel env add VITE_API_URL production
# Enter your backend URL

# For backend
cd ../api-server
vercel env add DATABASE_URL production
vercel env add SESSION_SECRET production
vercel env add GOOGLE_CLIENT_ID production
vercel env add GOOGLE_CLIENT_SECRET production
# ... add all other env vars
```

---

## 🗄️ Database Setup

### Option 1: Vercel Postgres (Recommended)

1. Go to your Vercel dashboard
2. Select your backend project
3. Go to **Storage** tab
4. Click **"Create Database"**
5. Select **Postgres**
6. Copy the connection string
7. Add it as `DATABASE_URL` environment variable

### Option 2: External Database

Use any PostgreSQL provider:
- **Supabase** - https://supabase.com (free tier)
- **Neon** - https://neon.tech (free tier)
- **Railway** - https://railway.app
- **PlanetScale** - https://planetscale.com

---

## 🔐 Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URIs:
   ```
   https://your-api-domain.vercel.app/api/auth/google/callback
   ```
6. Copy Client ID and Client Secret
7. Add them to Vercel environment variables

---

## ✅ Post-Deployment Checklist

### Frontend
- [ ] Website loads at your Vercel URL
- [ ] All pages are accessible
- [ ] Navigation works
- [ ] Styles are applied correctly
- [ ] No console errors

### Backend
- [ ] Health check works: `https://your-api-domain.vercel.app/api/healthz`
- [ ] Database connection works
- [ ] Environment variables are set
- [ ] CORS is configured for your frontend domain

### Security
- [ ] HTTPS is enabled (automatic with Vercel)
- [ ] Environment variables are secure
- [ ] Database credentials are not exposed
- [ ] CORS only allows your frontend domain

---

## 🔄 Continuous Deployment

Once connected to GitHub, Vercel will automatically:
- Deploy on every push to `main` branch
- Create preview deployments for pull requests
- Run build checks before deployment

---

## 🐛 Troubleshooting

### Build Fails

**Problem:** Build fails with "pnpm not found"

**Solution:** Vercel should auto-detect pnpm. If not, add to `vercel.json`:
```json
{
  "installCommand": "npm install -g pnpm && pnpm install"
}
```

### Frontend Shows 404

**Problem:** Routes don't work (404 on refresh)

**Solution:** Already configured in `vercel.json` with rewrites. Make sure it's deployed.

### API Not Responding

**Problem:** Backend returns 500 or doesn't respond

**Solution:**
1. Check Vercel function logs
2. Verify environment variables
3. Check database connection
4. Ensure build completed successfully

### Database Connection Error

**Problem:** Can't connect to database

**Solution:**
1. Verify `DATABASE_URL` is set correctly
2. Check database is accessible from Vercel
3. Verify SSL settings if required
4. Check connection pool limits

---

## 📊 Monitoring

### View Logs

```bash
# Frontend logs
vercel logs https://your-frontend-domain.vercel.app

# Backend logs
vercel logs https://your-api-domain.vercel.app
```

### Analytics

1. Go to your project in Vercel dashboard
2. Click **Analytics** tab
3. View traffic, performance, and errors

---

## 💰 Pricing

### Free Tier Includes:
- Unlimited deployments
- 100GB bandwidth per month
- Automatic HTTPS
- Preview deployments
- Analytics

### Hobby Plan (Free):
- Perfect for personal projects
- All features included
- No credit card required

### Pro Plan ($20/month):
- Team collaboration
- More bandwidth
- Priority support
- Advanced analytics

---

## 🔗 Custom Domain (Optional)

### Add Custom Domain

1. Go to project settings
2. Click **Domains** tab
3. Add your domain
4. Update DNS records as instructed
5. Wait for DNS propagation (up to 48 hours)

---

## 📝 Quick Commands Reference

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy (preview)
vercel

# Deploy (production)
vercel --prod

# View logs
vercel logs

# List deployments
vercel ls

# Remove deployment
vercel rm deployment-url

# Set environment variable
vercel env add VARIABLE_NAME production

# Pull environment variables
vercel env pull
```

---

## 🎯 Expected URLs

After deployment, you'll have:

- **Frontend:** `https://your-project-name.vercel.app`
- **Backend:** `https://your-api-name.vercel.app`
- **Health Check:** `https://your-api-name.vercel.app/api/healthz`

---

## 🆘 Need Help?

- **Vercel Docs:** https://vercel.com/docs
- **Vercel Support:** https://vercel.com/support
- **Community:** https://github.com/vercel/vercel/discussions

---

## ✨ Next Steps After Deployment

1. Test all functionality
2. Set up monitoring
3. Configure custom domain
4. Enable analytics
5. Set up error tracking (Sentry)
6. Configure CI/CD
7. Add performance monitoring

---

**Your UpFront website is ready for the world! 🚀**
