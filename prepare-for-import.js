#!/usr/bin/env node
/**
 * Convert enhanced-careers.json to Firebase Console import format
 * Firebase Console expects: { "collection_name": { "doc_id": { ...data } } }
 */

const fs = require('fs');
const path = require('path');

const inputFile = path.join(__dirname, 'backend/database/enhanced-careers.json');
const outputFile = path.join(__dirname, 'backend/database/firestore-import.json');

// Load careers
const careers = JSON.parse(fs.readFileSync(inputFile, 'utf-8'));

// Convert to Firestore import format
const firestoreData = {
  careers: {}
};

careers.forEach(career => {
  const id = career.careerName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  firestoreData.careers[id] = {
    ...career,
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString()
  };
});

// Write output
fs.writeFileSync(outputFile, JSON.stringify(firestoreData, null, 2));

console.log(`✅ Created Firestore import file: ${outputFile}`);
console.log(`📊 Total careers: ${careers.length}`);
console.log(`\n📝 Next steps:`);
console.log(`1. Go to: https://console.firebase.google.com/project/career-guidance-bfa29/firestore`);
console.log(`2. Click the three dots menu (⋮) → "Import data"`);
console.log(`3. Upload: ${outputFile}`);
console.log(`4. Done! ✨`);
