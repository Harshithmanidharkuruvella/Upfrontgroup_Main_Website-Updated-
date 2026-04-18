#!/bin/bash

echo "🚀 Deploying UpFront to Vercel"
echo "================================"
echo ""

# Check if vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "❌ Vercel CLI not found. Installing..."
    npm install -g vercel
fi

echo "✅ Vercel CLI is ready"
echo ""

# Login to Vercel
echo "🔐 Logging in to Vercel..."
vercel login

echo ""
echo "📦 Choose what to deploy:"
echo "1) Frontend only"
echo "2) Backend only"
echo "3) Both (recommended)"
read -p "Enter choice (1-3): " choice

case $choice in
    1)
        echo ""
        echo "🎨 Deploying Frontend..."
        cd apps/upfront
        vercel --prod
        ;;
    2)
        echo ""
        echo "🔧 Deploying Backend..."
        cd apps/api-server
        vercel --prod
        ;;
    3)
        echo ""
        echo "🎨 Deploying Frontend..."
        cd apps/upfront
        vercel --prod
        
        echo ""
        echo "🔧 Deploying Backend..."
        cd ../api-server
        vercel --prod
        ;;
    *)
        echo "❌ Invalid choice"
        exit 1
        ;;
esac

echo ""
echo "✅ Deployment complete!"
echo ""
echo "📝 Next steps:"
echo "1. Set up environment variables in Vercel dashboard"
echo "2. Configure database connection"
echo "3. Set up Google OAuth credentials"
echo "4. Update CORS settings"
echo ""
echo "📖 See VERCEL_DEPLOYMENT.md for detailed instructions"
