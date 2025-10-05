// Firestore seeding script; use GOOGLE_APPLICATION_CREDENTIALS or provide a serviceAccountKey.json
// Usage:
//   export GOOGLE_APPLICATION_CREDENTIALS=/path/to/serviceAccountKey.json
//   node backend/database/seed.js

const admin = require('firebase-admin');
const fs = require('fs');
const path = require('path');

try { admin.app(); } catch (e) { admin.initializeApp(); }
const db = admin.firestore();

async function seed(){
  const file = path.join(__dirname, 'enhanced-careers.json');
  const raw = fs.readFileSync(file,'utf-8');
  const data = JSON.parse(raw);
  console.log(`🌱 Seeding ${data.length} careers to Firestore...`);
  
  // Firestore batch limit is 500, so we'll batch in groups
  const batchSize = 450;
  let totalSeeded = 0;
  
  for (let i = 0; i < data.length; i += batchSize) {
    const batch = db.batch();
    const chunk = data.slice(i, i + batchSize);
    
    chunk.forEach((c) => {
      const id = c.careerName.toLowerCase().replace(/[^a-z0-9]+/g,'-');
      const careerData = {
        ...c,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      };
      batch.set(db.collection('careers').doc(id), careerData);
    });
    
    await batch.commit();
    totalSeeded += chunk.length;
    console.log(`✅ Seeded ${totalSeeded}/${data.length} careers`);
  }
  
  console.log(`🎉 Successfully seeded ${totalSeeded} careers to Firestore!`);
}

seed().catch(e=>{ console.error(e); process.exit(1); });
