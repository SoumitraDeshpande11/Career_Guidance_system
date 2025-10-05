#!/bin/bash

# Seed Firestore Database Only (No Cloud Functions)
# This script uploads 48 careers to Firestore without deploying functions

set -e

echo "🌱 Firestore Seeding Script"
echo "============================"
echo ""

# Check if service account key exists
if [ ! -f "serviceAccountKey.json" ]; then
    echo "❌ Service account key not found!"
    echo ""
    echo "📋 To get your service account key:"
    echo "1. Visit: https://console.firebase.google.com/project/career-guidance-bfa29/settings/serviceaccounts/adminsdk"
    echo "2. Click 'Generate new private key'"
    echo "3. Save as 'serviceAccountKey.json' in this directory"
    echo ""
    echo "Then run this script again."
    exit 1
fi

echo "✅ Service account key found"
echo ""

# Set credentials
export GOOGLE_APPLICATION_CREDENTIALS="$(pwd)/serviceAccountKey.json"

# Seed the database
echo "🌱 Seeding 48 careers to Firestore..."
cd backend/cloud_functions
node seed.js --source=careers.json

echo ""
echo "🎉 Done! Check Firestore:"
echo "https://console.firebase.google.com/project/career-guidance-bfa29/firestore"
