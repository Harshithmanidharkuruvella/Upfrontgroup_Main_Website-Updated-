#!/bin/bash

echo "🚀 Pushing UpFront to GitHub"
echo "============================"
echo ""

# Add all files
echo "📦 Staging all files..."
git add .

# Commit
echo "💾 Committing changes..."
git commit -m "Complete project setup with documentation and deployment configs"

# Check if remote exists
if git remote | grep -q "origin"; then
    echo "✅ Remote 'origin' already exists"
else
    echo "🔗 Adding remote repository..."
    git remote add origin https://github.com/Harshithmanidharkuruvella/upfrontgroup.git
fi

# Set main branch
echo "🌿 Setting branch to main..."
git branch -M main

# Push to GitHub
echo "⬆️  Pushing to GitHub..."
git push -u origin main --force

echo ""
echo "✅ Successfully pushed to GitHub!"
echo "🌐 View your repository at:"
echo "   https://github.com/Harshithmanidharkuruvella/upfrontgroup"
echo ""
echo "📝 Next steps:"
echo "1. Go to GitHub repository"
echo "2. Check that all files are there"
echo "3. Deploy to Vercel from GitHub"
echo ""
