#!/usr/bin/env node
const admin = require('firebase-admin');
const fs = require('fs');

// Initialize with project ID (uses gcloud credentials)
admin.initializeApp({
  projectId: 'career-guidance-bfa29',
  credential: admin.credential.applicationDefault()
});

const db = admin.firestore();

async function upload() {
  const careers = JSON.parse(fs.readFileSync('./backend/database/enhanced-careers.json', 'utf-8'));
  
  console.log(`\n🔥 Uploading ${careers.length} enhanced careers...\n`);
  
  const batch = db.batch();
  let count = 0;
  
  for (const career of careers) {
    const id = career.careerName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const ref = db.collection('careers').doc(id);
    batch.set(ref, {
      ...career,
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    });
    count++;
    console.log(`✅ [${count}/${careers.length}] ${career.careerName} (${career.skillsRequired.length} skills)`);
  }
  
  await batch.commit();
  
  const snapshot = await db.collection('careers').get();
  console.log(`\n🎉 Success! ${snapshot.size} careers in Firestore\n`);
  process.exit(0);
}

upload().catch(err => {
  console.error('❌ Error:', err.message);
  process.exit(1);
});
