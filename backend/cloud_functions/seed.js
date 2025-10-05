// Enhanced Firestore seeding script for Career Guidance System
// Usage:
//   firebase login
//   node backend/cloud_functions/seed.js [--source=path/to/data.json]

const admin = require('firebase-admin');
const fs = require('fs');
const path = require('path');

// Initialize Firebase Admin
try { 
  admin.app(); 
} catch (e) { 
  admin.initializeApp({ projectId: 'career-guidance-bfa29' }); 
}
const db = admin.firestore();

// Batch size for Firestore (max 500)
const BATCH_SIZE = 450;

/**
 * Seed careers to Firestore in batches
 */
async function seedCareers(careers) {
  console.log(`🌱 Seeding ${careers.length} careers to Firestore...`);
  
  let totalSeeded = 0;
  
  // Process in batches
  for (let i = 0; i < careers.length; i += BATCH_SIZE) {
    const batch = db.batch();
    const batchCareers = careers.slice(i, i + BATCH_SIZE);
    
    console.log(`📦 Processing batch ${Math.floor(i / BATCH_SIZE) + 1}/${Math.ceil(careers.length / BATCH_SIZE)} (${batchCareers.length} careers)`);
    
    batchCareers.forEach(career => {
      // Create a clean ID
      const id = career.id || createCareerID(career.careerName);
      
      // Clean up the career object
      const cleanCareer = {
        careerName: career.careerName || 'Unknown Career',
        description: career.description || 'No description available.',
        skillsRequired: Array.isArray(career.skillsRequired) ? career.skillsRequired : [],
        knowledge: Array.isArray(career.knowledge) ? career.knowledge : [],
        abilities: Array.isArray(career.abilities) ? career.abilities : [],
        tasks: Array.isArray(career.tasks) ? career.tasks : [],
        educationPath: career.educationPath || "Bachelor's degree or equivalent",
        futureDemand: career.futureDemand || 'Medium',
        averageSalary: career.averageSalary || 'Varies',
        workEnvironment: career.workEnvironment || 'Office/Remote',
        careerPath: Array.isArray(career.careerPath) ? career.careerPath : [],
        relatedCareers: Array.isArray(career.relatedCareers) ? career.relatedCareers : [],
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      };
      
      batch.set(db.collection('careers').doc(id), cleanCareer);
    });
    
    try {
      await batch.commit();
      totalSeeded += batchCareers.length;
      console.log(`✅ Batch completed. Total seeded: ${totalSeeded}/${careers.length}`);
    } catch (error) {
      console.error(`❌ Batch failed:`, error.message);
      throw error;
    }
    
    // Small delay between batches to avoid rate limits
    if (i + BATCH_SIZE < careers.length) {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
  }
  
  console.log(`🎉 Successfully seeded ${totalSeeded} careers to Firestore!`);
  return totalSeeded;
}

/**
 * Create a clean career ID from career name
 */
function createCareerID(careerName) {
  return careerName
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, '-')
    .substring(0, 50);
}

/**
 * Load career data from file
 */
function loadCareerData(filePath) {
  try {
    console.log(`📄 Loading data from: ${filePath}`);
    const raw = fs.readFileSync(filePath, 'utf-8');
    const data = JSON.parse(raw);
    
    if (!Array.isArray(data)) {
      throw new Error('Data file must contain an array of careers');
    }
    
    console.log(`✅ Loaded ${data.length} career entries`);
    return data;
  } catch (error) {
    console.error(`❌ Error loading data from ${filePath}:`, error.message);
    throw error;
  }
}

/**
 * Main seeding function
 */
async function seed() {
  try {
    console.log('🚀 Starting Career Guidance Database Seeding...\n');
    
    // Determine data source
    const sourceArg = process.argv.find(arg => arg.startsWith('--source='));
    let dataFile;
    
    if (sourceArg) {
      dataFile = sourceArg.split('=')[1];
    } else {
      // Try different possible file locations
      const possibleFiles = [
        path.join(__dirname, '../../data/careers-database.json'),
        path.join(__dirname, '../../data/curated-careers.json'),
        path.join(__dirname, 'careers.json'),
        path.join(__dirname, '../database/careers.json')
      ];
      
      dataFile = possibleFiles.find(file => fs.existsSync(file));
      
      if (!dataFile) {
        console.error('❌ No career data file found. Tried:', possibleFiles);
        console.log('\n💡 Options:');
        console.log('1. Run: node collect-career-data.js --curated');
        console.log('2. Download O*NET data and run: node collect-career-data.js');
        console.log('3. Specify file: node seed.js --source=path/to/data.json');
        process.exit(1);
      }
    }
    
    // Load and seed data
    const careers = loadCareerData(dataFile);
    
    if (careers.length === 0) {
      console.error('❌ No careers to seed!');
      process.exit(1);
    }
    
    const seededCount = await seedCareers(careers);
    
    console.log('\n🎉 Seeding completed successfully!');
    console.log(`📊 Total careers seeded: ${seededCount}`);
    console.log('\n🔥 Your Career Guidance System is ready!');
    console.log('🌐 Test it at: http://localhost:5002');
    
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    console.error('Stack trace:', error.stack);
    process.exit(1);
  }
}

// Run the seeding
seed();
