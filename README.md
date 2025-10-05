# 🎓 Career Guidance System

**An AI-powered career recommendation system using 5 Data Structures & Algorithms with Firebase backend**

[![Live Demo](https://img.shields.io/badge/demo-live-success)](https://career-guidance-bfa29.web.app)
[![Firebase](https://img.shields.io/badge/Firebase-Firestore%20%2B%20Hosting-orange)](https://firebase.google.com)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

## 🌟 Features

- ✅ **200 Comprehensive Careers** across 8+ fields
- ✅ **10-Question Assessment** for accurate matching
- ✅ **5 DSA Algorithms** for intelligent recommendations
- ✅ **Client-Side Processing** (no backend costs!)
- ✅ **Firebase Integration** (Firestore + Hosting)
- ✅ **Shareable Results** via unique URLs
- ✅ **100% FREE** to run (within Firebase free tier)

## 🚀 Live Demo

**Website**: [https://career-guidance-bfa29.web.app](https://career-guidance-bfa29.web.app)

## 📊 How It Works

1. **User takes 10-question assessment**
2. **Client-side DSA algorithms process data**:
   - Graph BFS filters relevant careers
   - Heap selects top 5 matches
   - DP optimizes aptitude-skill matching
   - Hashing calculates similarity scores
   - Trie enables search functionality
3. **Results saved to Firestore**
4. **Shareable URL generated**

## 🛠️ Tech Stack

- **Frontend**: Vanilla HTML, CSS, JavaScript
- **Backend**: Firebase (Firestore + Hosting)
- **Algorithms**: Graph, Heap, Trie, DP, Hashing
- **Database**: 200 careers in Firestore
- **Deployment**: Firebase Hosting

## 📁 Project Structure

```
CG2.0/
├── frontend/
│   ├── landing_page/       # Home page
│   ├── test_page/          # 10-question assessment
│   ├── results_page/       # Career recommendations
│   ├── lib/
│   │   ├── recommendation-engine.js  # All 5 DSA algorithms
│   │   └── careers-full.json         # Fallback data
│   └── firebase-config.js
├── backend/
│   ├── cloud_functions/
│   │   ├── careers.json    # 200 careers dataset
│   │   └── seed.js         # Firestore seeding script
│   └── utils/              # DSA implementations
├── data/
│   └── 200-careers.json    # Source dataset
├── firestore.rules         # Security rules
├── firebase.json           # Firebase config
└── EXPLANATION.md          # Technical deep-dive
```

## 🧮 DSA Algorithms

### 1. **Graph BFS** - Career Filtering
Filters 200 careers to ~15 relevant ones based on user skills

### 2. **Heap** - Top-K Selection  
Efficiently selects top 5 careers in O(n log k) time

### 3. **Trie** - Search Autocomplete
Enables fast prefix-based career search

### 4. **Dynamic Programming** - Aptitude Matching
Optimally matches user aptitudes to career skills

### 5. **Hashing** - Similarity Scoring
- Jaccard similarity for skill overlap
- Rabin-Karp for interest matching

## 🔧 Setup & Installation

### Prerequisites
- Node.js 18+
- Firebase CLI: `npm install -g firebase-tools`
- Firebase account

### Installation Steps

1. **Clone the repository**
```bash
git clone https://github.com/SoumitraDeshpande11/Career_Guidance_system.git
cd Career_Guidance_system
```

2. **Install Firebase CLI** (if not already installed)
```bash
npm install -g firebase-tools
```

3. **Login to Firebase**
```bash
firebase login
```

4. **Create a Firebase project** at [Firebase Console](https://console.firebase.google.com)

5. **Update Firebase configuration**
   - Edit `.firebaserc` with your project ID:
   ```json
   {
     "projects": { "default": "your-project-id" }
   }
   ```
   - Edit `frontend/firebase-config.js` with your Firebase config

6. **Deploy Firestore rules**
```bash
firebase deploy --only firestore:rules
```

7. **Seed the database**
   - Get service account key from Firebase Console
   - Save as `serviceAccountKey.json`
   - Run: `./seed-firestore-only.sh`

8. **Deploy to Firebase Hosting**
```bash
firebase deploy --only hosting
```

## 📖 Documentation

- **[EXPLANATION.md](EXPLANATION.md)** - Complete technical deep-dive
  - Detailed DSA algorithm explanations
  - Firebase integration guide
  - Performance analysis
  - Complete example walkthrough

## 🎯 Usage

1. Visit the live site or your deployed version
2. Click "Take Test"
3. Answer 10 questions about:
   - Aptitudes
   - Interests
   - Work environment preferences
   - Education level
   - Work style
   - Salary expectations
   - Career growth importance
   - Problem-solving approach
   - Current skills
   - Experience level
4. Get personalized career recommendations
5. Share your results via unique URL

## 💡 Key Highlights

### Client-Side Processing
All algorithms run in the browser - no backend costs!

### Intelligent Matching
```javascript
Score = 0.45 × Skills + 0.20 × Interests + 0.30 × Aptitudes + 0.05 × Description
```

### Performance
- Processes 200 careers in <100ms
- Memory usage: ~571 KB
- Scalable to 2000+ careers

### Free to Run
- Firestore free tier: 50,000 reads/day
- Hosting free tier: 10 GB storage
- Your usage: ~0.4% of free tier

## 📊 Dataset

200 careers across:
- Technology (40 careers)
- Healthcare (30 careers)
- Engineering (30 careers)
- Business & Finance (30 careers)
- Education (20 careers)
- Creative & Design (20 careers)
- Science & Research (20 careers)
- Legal & Other (10 careers)

## 🔒 Security

Firestore security rules ensure:
- ✅ Public read access to careers
- ✅ Anyone can create results
- ✅ No modifications or deletions allowed
- ✅ No authentication required

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Soumitra Deshpande**
- GitHub: [@SoumitraDeshpande11](https://github.com/SoumitraDeshpande11)

## 🙏 Acknowledgments

- Firebase for hosting and database
- All contributors and users

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

**⭐ Star this repo if you find it helpful!**
3) Frontend Firebase config
   - Open frontend/firebase-config.js and replace placeholders with your Firebase Web App config from Firebase Console > Project Settings > General.
   - If you want trending (optional) with Realtime Database, also set databaseURL in that file and enable RTDB in the console.

---

Seed Firestore dataset
Option A: Using a service account
- In Firebase Console > Project Settings > Service accounts, generate a private key JSON
- Export GOOGLE_APPLICATION_CREDENTIALS and run seed:

  export GOOGLE_APPLICATION_CREDENTIALS=/absolute/path/to/serviceAccountKey.json
  node backend/database/seed.js

Option B: Application Default Credentials (gcloud)
- If you’re on a machine authenticated with gcloud, ADC may already work:

  node backend/database/seed.js

This will create a careers collection containing ~24 careers from backend/database/careers.json.

---

Run locally (emulators)
- Install deps for functions:

  cd backend/cloud_functions && npm install

- From project root, start emulators (functions + hosting):

  firebase emulators:start --only functions,hosting

- Open the local Hosting URL in your browser; you should see the Landing Page (/). The Test Page is /test, Results Page is /results.

Note: To test end-to-end locally, make sure you seeded Firestore against the same project the emulator is connected to (use the Emulator UI or set FIRESTORE_EMULATOR_HOST to seed against emulator; otherwise seed to the actual project and deploy functions/hosting to test against live).

---

Deploy
- From project root:

  cd backend/cloud_functions && npm install
  cd ../../..
  firebase deploy

This deploys hosting and the two functions:
- /api/recommend -> recommendCareers
- /api/search -> searchCareers

Hosting rewrites map:
- / -> frontend/landing_page/index.html
- /test -> frontend/test_page/index.html
- /results -> frontend/results_page/index.html

---

User Flow
1) Landing Page: click "Take Test"
2) Test Page: choose aptitudes + interests + provide skills (comma-separated) and submit
3) Backend: Cloud Function computes recommendations using DSA utilities
4) Results persisted to Firestore in a results/{resultId} doc
5) Results Page: reads rid from URL and loads/prints cards from Firestore; "Restart Test" goes back to /test

---

How DSA algorithms are used
1) Graph Traversal (BFS/DFS)
   - File: backend/utils/graph.js
   - Used by: Cloud Function recommendCareers (backend/cloud_functions/index.js)
   - Purpose: Build a bipartite-like mapping from normalized skill tokens to career nodes (skillToCareers). From the user’s skills, BFS collects candidate career IDs connected to those skills. This prunes the search space so only relevant careers are scored in detail.

2) Heap / Priority Queue
   - File: backend/utils/heap.js
   - Used by: recommendCareers
   - Purpose: Efficiently maintain top K careers by suitability score using a min-heap. After scoring candidates, topK returns the best N careers without sorting the entire list.

3) Trie (Autocomplete)
   - File: backend/utils/trie.js
   - Used by: searchCareers
   - Purpose: Build a trie of career names for prefix search. The /api/search endpoint returns up to 10 suggestions for UI autocomplete (optional extension to frontend).

4) Dynamic Programming (DP)
   - File: backend/utils/dp.js
   - Used by: recommendCareers
   - Purpose: Compute aptitude-to-skill fit. Given user aptitudes and a career’s skills, DP matches them to maximize total affinity (a small weighted bipartite matching using memoization over subsets). The result is normalized to 0..1 and weighted in the final score.

5) Hashing / String Matching
   - File: backend/utils/hashing.js
   - Used by: recommendCareers
   - Purpose: Twofold: (a) Jaccard similarity over normalized token sets for skill & interest overlap; (b) containsAny via a Rabin–Karp rolling-hash check to reward descriptions that explicitly mention user skills/interests. This helps rank textual relevance.

---

How Firebase is used
- Firestore (primary database)
  - careers collection: stores the dataset (seeded via backend/database/seed.js)
  - results collection: stores each recommendation result, created by recommendCareers
- Cloud Functions
  - recommendCareers (POST /api/recommend): reads careers, runs DSA scoring, writes results/{rid} and returns { rid, top[] }
  - searchCareers (GET /api/search?q=prefix): returns career name suggestions via trie search
- Hosting
  - Serves frontend/ folder (landing_page, test_page, results_page) with rewrites for clean routes
- Optional: Realtime Database
  - If databaseURL is configured and rules allow, recommendCareers increments a trending counter per career (trending/<careerId>), enabling a real-time trending leaderboard feature

Frontend ↔ Backend interaction
- Test Page -> /api/recommend (POST): submits { aptitudes, interests, skills }
- Function returns { resultId, top } and stores the same recommendations in Firestore
- Results Page -> Firestore: reads results/{rid} to render cards (no auth required for demo; set rules accordingly for read-only access)

---

Security notes
- Do not expose secrets in code. The frontend uses public Firebase Web config.
- For seeding and admin operations, use service account credentials via GOOGLE_APPLICATION_CREDENTIALS.
- Lock down Firestore/RTDB rules for production (the demo may use relaxed read rules for results and careers). For example, allow read of careers and results but restrict writes to Cloud Functions service account.

---

Customization
- Adjust scoring weights in backend/cloud_functions/index.js (WEIGHTS object).
- Extend dataset in backend/database/careers.json.
- Add more questions to the Test Page (just update form and payload).
- Add a small search bar on Results Page calling /api/search to integrate trie autocomplete.

---

Troubleshooting
- 404 on /test or /results: ensure firebase.json rewrites exist and you deployed hosting.
- CORS errors: functions send permissive CORS headers; if you change domains, update allowed origins.
- Firestore permission denied: verify rules or run via emulator. For public demo, allow read on careers and results.

Enjoy building and demoing your Career Guidance System!
