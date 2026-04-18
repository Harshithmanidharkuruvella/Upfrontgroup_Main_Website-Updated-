# Deployment Guide

## Overview

This guide covers deploying the UpFront application to production using Vercel for both frontend and backend.

## Prerequisites

- Vercel account
- PostgreSQL database (Vercel Postgres, Supabase, or other)
- Google OAuth credentials
- Domain name (optional)

## Environment Setup

### 1. Database Setup

#### Option A: Vercel Postgres

1. Go to Vercel Dashboard
2. Create a new Postgres database
3. Copy the connection string

#### Option B: External PostgreSQL

Use any PostgreSQL provider:
- Supabase
- Railway
- Neon
- AWS RDS
- DigitalOcean

### 2. Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URIs:
   - `https://your-domain.com/api/auth/google/callback`
   - `http://localhost:3000/api/auth/google/callback` (for local testing)
6. Copy Client ID and Client Secret

## Deployment Steps

### 1. Deploy Backend (API Server)

#### Using Vercel

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Navigate to API server:
   ```bash
   cd apps/api-server
   ```

3. Create `vercel.json`:
   ```json
   {
     "version": 2,
     "builds": [
       {
         "src": "dist/index.mjs",
         "use": "@vercel/node"
       }
     ],
     "routes": [
       {
         "src": "/(.*)",
         "dest": "dist/index.mjs"
       }
     ]
   }
   ```

4. Deploy:
   ```bash
   vercel
   ```

5. Set environment variables in Vercel Dashboard:
   - `DATABASE_URL`
   - `PORT=3000`
   - `NODE_ENV=production`
   - `GOOGLE_CLIENT_ID`
   - `GOOGLE_CLIENT_SECRET`
   - `GOOGLE_CALLBACK_URL`
   - `SESSION_SECRET` (generate a strong random string)
   - `ADMIN_EMAIL`
   - `FRONTEND_URL`

6. Run database migrations:
   ```bash
   # Connect to your database and run migrations
   cd ../../packages/db
   pnpm run db:push
   ```

### 2. Deploy Frontend

1. Navigate to frontend:
   ```bash
   cd apps/upfront
   ```

2. Create `vercel.json`:
   ```json
   {
     "rewrites": [
       {
         "source": "/(.*)",
         "destination": "/index.html"
       }
     ]
   }
   ```

3. Set environment variables in Vercel Dashboard:
   - `VITE_API_URL=https://your-api-domain.vercel.app`
   - `BASE_PATH=/`

4. Deploy:
   ```bash
   vercel
   ```

### 3. Configure Custom Domain (Optional)

1. Go to Vercel Dashboard
2. Select your project
3. Go to Settings > Domains
4. Add your custom domain
5. Update DNS records as instructed
6. Update environment variables with new domain

## Post-Deployment

### 1. Verify Deployment

- [ ] Frontend loads correctly
- [ ] API health check responds: `https://your-api-domain.com/api/health`
- [ ] Database connection works
- [ ] Google OAuth flow works
- [ ] All pages load without errors

### 2. Security Checklist

- [ ] HTTPS is enabled
- [ ] Environment variables are set correctly
- [ ] CORS is configured for production domain only
- [ ] Rate limiting is enabled
- [ ] Security headers are configured
- [ ] Database credentials are secure
- [ ] Session secret is strong and unique

### 3. Monitoring Setup

1. Enable Vercel Analytics
2. Set up error tracking (Sentry, LogRocket, etc.)
3. Configure uptime monitoring
4. Set up database backups

## CI/CD Setup

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '20'
      
      - name: Install pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 8
      
      - name: Install dependencies
        run: pnpm install
      
      - name: Type check
        run: pnpm run typecheck
      
      - name: Build
        run: pnpm run build
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
```

## Rollback Procedure

If deployment fails:

1. Go to Vercel Dashboard
2. Select your project
3. Go to Deployments
4. Find the last working deployment
5. Click "..." > "Promote to Production"

## Database Migrations

### Running Migrations in Production

```bash
# Set production DATABASE_URL
export DATABASE_URL="your-production-database-url"

# Run migrations
cd packages/db
pnpm run db:push
```

### Rollback Migrations

Drizzle doesn't have built-in rollback. To rollback:

1. Restore database from backup
2. Or manually write SQL to undo changes

## Troubleshooting

### Build Fails

1. Check build logs in Vercel Dashboard
2. Verify all dependencies are in `package.json`
3. Check TypeScript errors locally: `pnpm run typecheck`

### API Not Responding

1. Check Vercel function logs
2. Verify environment variables are set
3. Check database connection
4. Verify CORS configuration

### Database Connection Issues

1. Verify DATABASE_URL is correct
2. Check database is accessible from Vercel
3. Verify SSL settings if required
4. Check connection pool limits

### OAuth Not Working

1. Verify redirect URIs in Google Console
2. Check GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET
3. Verify GOOGLE_CALLBACK_URL matches your domain
4. Check FRONTEND_URL is correct

## Performance Optimization

### Frontend

- Enable Vercel Edge Network
- Configure caching headers
- Optimize images
- Enable compression
- Use code splitting

### Backend

- Enable connection pooling
- Add Redis for caching
- Optimize database queries
- Enable response compression
- Use CDN for static assets

## Backup Strategy

### Database Backups

1. Enable automated backups in your database provider
2. Test restore procedure regularly
3. Keep backups for at least 30 days

### Code Backups

- Code is backed up in Git repository
- Tag releases: `git tag v1.0.0`
- Keep deployment history in Vercel

## Monitoring

### Metrics to Monitor

- Response time
- Error rate
- Database connection pool
- Memory usage
- CPU usage
- Request rate
- User sessions

### Alerts

Set up alerts for:
- API downtime
- High error rate
- Database connection failures
- High response times
- SSL certificate expiration

## Cost Optimization

- Use Vercel's free tier for development
- Monitor function execution time
- Optimize database queries
- Use caching where possible
- Clean up old deployments

## Support

For deployment issues:
- Check Vercel documentation
- Review deployment logs
- Contact Vercel support
- Check project README
