#!/bin/bash
cd ~/Downloads/Asset-Manager-1/Asset-Manager-1
git add .
git commit -m "Complete project setup with documentation"
git remote add origin https://github.com/Harshithmanidharkuruvella/upfrontgroup.git 2>/dev/null || true
git branch -M main
git push -u origin main --force
echo "✅ Successfully pushed to GitHub!"
echo "🌐 View at: https://github.com/Harshithmanidharkuruvella/upfrontgroup"
