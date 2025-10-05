#!/usr/bin/env node
const https = require('https');
const fs = require('fs');

// Get Firebase token
const { execSync } = require('child_process');
const token = execSync('firebase login:ci --no-localhost', { encoding: 'utf-8' }).trim();

const careers = JSON.parse(fs.readFileSync('./backend/database/enhanced-careers.json', 'utf-8'));

console.log(`\n🔥 Uploading ${careers.length} enhanced careers...\n`);

let uploaded = 0;

async function uploadCareer(career) {
  return new Promise((resolve, reject) => {
    const id = career.careerName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const data = JSON.stringify({
      fields: convertToFirestoreFormat(career)
    });
    
    const options = {
      hostname: 'firestore.googleapis.com',
      path: `/v1/projects/career-guidance-bfa29/databases/(default)/documents/careers/${id}`,
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Content-Length': data.length
      }
    };
    
    const req = https.request(options, (res) => {
      if (res.statusCode === 200) {
        uploaded++;
        console.log(`✅ [${uploaded}/${careers.length}] ${career.careerName}`);
        resolve();
      } else {
        reject(new Error(`Status ${res.statusCode}`));
      }
    });
    
    req.on('error', reject);
    req.write(data);
    req.end();
  });
}

function convertToFirestoreFormat(obj) {
  const result = {};
  for (const [key, value] of Object.entries(obj)) {
    if (Array.isArray(value)) {
      result[key] = {
        arrayValue: {
          values: value.map(v => ({ stringValue: v }))
        }
      };
    } else if (typeof value === 'string') {
      result[key] = { stringValue: value };
    }
  }
  return result;
}

(async () => {
  for (const career of careers) {
    await uploadCareer(career);
  }
  console.log(`\n🎉 Success! Uploaded ${uploaded} careers\n`);
})();
