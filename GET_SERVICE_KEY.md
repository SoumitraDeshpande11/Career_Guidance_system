# 🔑 Get Service Account Key (1 Minute)

## Quick Steps:

1. **Open this link**: https://console.firebase.google.com/project/career-guidance-bfa29/settings/serviceaccounts/adminsdk

2. **Click the button**: "Generate new private key"

3. **Download the JSON file**

4. **Save it as**: `serviceAccountKey.json` in `/Users/soumitra11/Desktop/CG2.0/`

5. **Run the seed script**:
   ```bash
   ./seed-firestore-only.sh
   ```

That's it! Your 48 careers will be uploaded to Firestore automatically.

---

## Or Use This One-Liner:

After downloading the key, just run:

```bash
export GOOGLE_APPLICATION_CREDENTIALS="$(pwd)/serviceAccountKey.json"
cd backend/cloud_functions && node seed.js --source=careers.json
```
