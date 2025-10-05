#!/bin/bash

# Career Guidance System - Deploy and Seed Script
# This script deploys your app to Firebase and seeds the database

set -e  # Exit on error

echo "🚀 Career Guidance System - Deployment Script"
echo "=============================================="
echo ""

# Check if Firebase CLI is installed
if ! command -v firebase &> /dev/null; then
    echo "❌ Firebase CLI not found. Please install it:"
    echo "   npm install -g firebase-tools"
    exit 1
fi

echo "✅ Firebase CLI found"
echo ""

# Check if logged in
echo "🔐 Checking Firebase authentication..."
if ! firebase projects:list &> /dev/null; then
    echo "❌ Not logged in to Firebase. Running login..."
    firebase login
fi

echo "✅ Authenticated with Firebase"
echo ""

# Confirm project
echo "📋 Current project: career-guidance-bfa29"
firebase use career-guidance-bfa29
echo ""

# Install dependencies
echo "📦 Installing Cloud Functions dependencies..."
cd backend/cloud_functions
if [ ! -d "node_modules" ]; then
    npm install
fi
cd ../..
echo "✅ Dependencies installed"
echo ""

# Deploy to Firebase
echo "🚀 Deploying to Firebase..."
echo "   - Cloud Functions (recommendCareers, searchCareers)"
echo "   - Hosting (frontend)"
echo ""
firebase deploy

echo ""
echo "✅ Deployment complete!"
echo ""

# Seed the database
echo "🌱 Seeding Firestore database..."
echo "   Dataset: 48 comprehensive careers"
echo ""

cd backend/cloud_functions

# Try to seed using deployed credentials
if node seed.js --source=careers.json 2>&1 | tee /tmp/seed-output.txt; then
    echo ""
    echo "🎉 Database seeded successfully!"
else
    echo ""
    echo "⚠️  Seeding failed. You may need to:"
    echo "   1. Download service account key from Firebase Console"
    echo "   2. Run: export GOOGLE_APPLICATION_CREDENTIALS=/path/to/key.json"
    echo "   3. Run: node seed.js --source=careers.json"
    echo ""
    echo "   Or use the Firebase Console to import data manually."
fi

cd ../..

echo ""
echo "=============================================="
echo "🎉 Setup Complete!"
echo "=============================================="
echo ""
echo "🌐 Your app is live at:"
echo "   https://career-guidance-bfa29.web.app"
echo ""
echo "📊 Firestore Database:"
echo "   https://console.firebase.google.com/project/career-guidance-bfa29/firestore"
echo ""
echo "🔥 Cloud Functions:"
echo "   https://console.firebase.google.com/project/career-guidance-bfa29/functions"
echo ""
echo "📝 Next steps:"
echo "   1. Visit your site and take the career test"
echo "   2. Check Firestore to verify 48 careers are seeded"
echo "   3. Share your project!"
echo ""
