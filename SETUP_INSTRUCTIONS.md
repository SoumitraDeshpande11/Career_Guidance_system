# Firebase Setup & Data Seeding Instructions

## ✅ What's Ready

1. **Enhanced Dataset**: 48 comprehensive careers in `backend/cloud_functions/careers.json`
2. **Seed Script**: Ready to upload data to Firestore
3. **Firebase Project**: `career-guidance-bfa29` configured

## 🔥 Option 1: Quick Deploy & Seed (Recommended)

This will deploy everything and seed the database in one go:

```bash
# 1. Deploy functions and hosting
firebase deploy

# 2. After deployment, seed the database using the deployed function
# The seed script will automatically use your Firebase credentials
cd backend/cloud_functions
GOOGLE_APPLICATION_CREDENTIALS="" node seed.js --source=careers.json
```

## 🔥 Option 2: Seed First, Then Deploy

### Step 1: Get Firebase Service Account Key

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select project: `career-guidance-bfa29`
3. Click ⚙️ (Settings) → **Project settings**
4. Go to **Service accounts** tab
5. Click **Generate new private key**
6. Save the JSON file as `serviceAccountKey.json` in your project root

### Step 2: Seed the Database

```bash
# Set the credentials
export GOOGLE_APPLICATION_CREDENTIALS="/Users/soumitra11/Desktop/CG2.0/serviceAccountKey.json"

# Run the seed script
cd backend/cloud_functions
node seed.js --source=careers.json
```

You should see:
```
🚀 Starting Career Guidance Database Seeding...
📄 Loading data from: careers.json
✅ Loaded 48 career entries
🌱 Seeding 48 careers to Firestore...
📦 Processing batch 1/1 (48 careers)
✅ Batch completed. Total seeded: 48/48
🎉 Successfully seeded 48 careers to Firestore!
```

### Step 3: Deploy to Firebase

```bash
# From project root
firebase deploy
```

## 🔥 Option 3: Use Firebase Emulators (Local Testing)

```bash
# Start emulators
firebase emulators:start

# In another terminal, seed to emulator
export FIRESTORE_EMULATOR_HOST="localhost:8080"
cd backend/cloud_functions
node seed.js --source=careers.json

# Access at http://localhost:5000
```

## 📊 Dataset Overview

Your enhanced dataset includes **48 careers** across multiple fields:

### Technology (17 careers)
- Software Engineer, Data Scientist, Web Developer, DevOps Engineer
- Cloud Engineer, Data Engineer, AI/ML Engineer, Cybersecurity Analyst
- Database Administrator, Mobile App Developer, Blockchain Developer
- Game Developer, QA Engineer, UX/UI Designer, Graphic Designer
- Video Editor, Industrial Designer

### Healthcare (5 careers)
- Nurse Practitioner, Physician Assistant, Pharmacist
- Physical Therapist, Veterinarian

### Engineering (5 careers)
- Mechanical Engineer, Civil Engineer, Electrical Engineer
- Biomedical Engineer, Renewable Energy Engineer

### Business (8 careers)
- Product Manager, Project Manager, Business Analyst
- Financial Analyst, Accountant, Operations Manager
- Sales Manager, Supply Chain Manager

### Creative & Media (4 careers)
- Content Writer, Social Media Manager, Event Planner
- Chef

### Professional Services (5 careers)
- Teacher, Human Resources Manager, Lawyer
- Psychologist, Real Estate Agent

### Science & Environment (2 careers)
- Environmental Scientist, Translator/Interpreter

### Marketing (2 careers)
- Digital Marketing Specialist, Social Media Manager

Each career includes:
- ✅ Detailed description
- ✅ 10+ required skills
- ✅ Knowledge areas
- ✅ Abilities needed
- ✅ Education path
- ✅ Future demand (High/Medium)
- ✅ Average salary range
- ✅ Work environment
- ✅ Career progression path
- ✅ Related careers

## 🚀 After Seeding

Once data is seeded, your system will:
1. ✅ Load careers from Firestore (not local JSON)
2. ✅ Use DSA algorithms to match user inputs
3. ✅ Store results in Firestore
4. ✅ Allow users to share result links

## 🔍 Verify Data in Firestore

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select `career-guidance-bfa29`
3. Click **Firestore Database**
4. You should see `careers` collection with 48 documents

## ❓ Troubleshooting

### "Could not load the default credentials"
- You need to either:
  - Download service account key (Option 2)
  - Or deploy first and let Firebase handle auth (Option 1)

### "Module not found"
```bash
cd backend/cloud_functions
npm install
```

### "Permission denied"
- Make sure you're logged into Firebase: `firebase login`
- Check project is selected: `firebase use career-guidance-bfa29`

## 🎉 Next Steps

After seeding:
1. Deploy: `firebase deploy`
2. Visit: `https://career-guidance-bfa29.web.app`
3. Take the test and see your enhanced dataset in action!
