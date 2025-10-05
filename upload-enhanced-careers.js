#!/usr/bin/env node
/**
 * Upload enhanced careers directly to Firestore
 * This uses Firebase Admin SDK with Application Default Credentials
 */

const admin = require('firebase-admin');
const fs = require('fs');
const path = require('path');

// Initialize Firebase Admin (will use Application Default Credentials from Firebase CLI)
admin.initializeApp({
  projectId: 'career-guidance-bfa29'
});

const db = admin.firestore();

async function uploadCareers() {
  try {
    // Load enhanced careers
    const careersPath = path.join(__dirname, 'backend/database/enhanced-careers.json');
    const careersData = JSON.parse(fs.readFileSync(careersPath, 'utf-8'));
    
    console.log(`\n🔥 Uploading ${careersData.length} enhanced careers to Firestore...\n`);
    
    let uploaded = 0;
    let errors = 0;
    
    // Upload each career
    for (const career of careersData) {
      try {
        const id = career.careerName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        
        await db.collection('careers').doc(id).set({
          ...career,
          updatedAt: admin.firestore.FieldValue.serverTimestamp()
        });
        
        uploaded++;
        console.log(`✅ [${uploaded}/${careersData.length}] ${career.careerName} (${career.skillsRequired.length} skills)`);
        
      } catch (err) {
        errors++;
        console.error(`❌ Error uploading ${career.careerName}:`, err.message);
      }
    }
    
    console.log(`\n🎉 Upload Complete!`);
    console.log(`   ✅ Successfully uploaded: ${uploaded} careers`);
    console.log(`   ❌ Errors: ${errors}`);
    
    // Verify
    const snapshot = await db.collection('careers').get();
    console.log(`\n✅ Verified: ${snapshot.size} careers in Firestore\n`);
    
    process.exit(0);
    
  } catch (error) {
    console.error('\n❌ Fatal error:', error);
    process.exit(1);
  }
}

uploadCareers();
