/**
 * Career Data Collection and Processing Script
 * Downloads real career data and prepares it for Firestore
 */

const fs = require('fs');
const https = require('https');
const path = require('path');

// O*NET Data URLs (free download)
const ONET_URLS = {
  occupations: 'https://www.onetcenter.org/dl_files/database/db_26_2_text/Occupation%20Data.txt',
  tasks: 'https://www.onetcenter.org/dl_files/database/db_26_2_text/Task%20Statements.txt',
  knowledge: 'https://www.onetcenter.org/dl_files/database/db_26_2_text/Knowledge.txt',
  skills: 'https://www.onetcenter.org/dl_files/database/db_26_2_text/Skills.txt',
  abilities: 'https://www.onetcenter.org/dl_files/database/db_26_2_text/Abilities.txt'
};

// BLS API endpoint (requires free API key)
const BLS_API_URL = 'https://api.bls.gov/publicAPI/v2/timeseries/data/';

// Career data structure for Firestore
const CAREER_TEMPLATE = {
  careerName: '',
  description: '',
  skillsRequired: [],
  knowledge: [],
  abilities: [],
  tasks: [],
  educationPath: '',
  futureDemand: 'Medium',
  averageSalary: '',
  workEnvironment: '',
  careerPath: [],
  relatedCareers: []
};

/**
 * Download a file from URL
 */
function downloadFile(url, filename) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(filename);
    
    console.log(`📥 Downloading ${url}...`);
    
    https.get(url, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`HTTP ${response.statusCode}: ${response.statusMessage}`));
        return;
      }
      
      response.pipe(file);
      
      file.on('finish', () => {
        file.close();
        console.log(`✅ Downloaded ${filename}`);
        resolve(filename);
      });
      
      file.on('error', (err) => {
        fs.unlink(filename, () => {}); // Delete the file on error
        reject(err);
      });
      
    }).on('error', (err) => {
      reject(err);
    });
  });
}

/**
 * Parse tab-delimited O*NET file
 */
function parseONETFile(filename) {
  try {
    const content = fs.readFileSync(filename, 'utf-8');
    const lines = content.split('\n');
    const headers = lines[0].split('\t');
    
    const data = [];
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;
      
      const values = line.split('\t');
      const row = {};
      
      headers.forEach((header, index) => {
        row[header.trim()] = values[index] ? values[index].trim() : '';
      });
      
      data.push(row);
    }
    
    console.log(`✅ Parsed ${filename}: ${data.length} records`);
    return data;
  } catch (error) {
    console.error(`❌ Error parsing ${filename}:`, error.message);
    return [];
  }
}

/**
 * Create comprehensive career objects from O*NET data
 */
function createCareerObjects(occupations, tasks, knowledge, skills, abilities) {
  const careers = [];
  
  // Process each occupation
  occupations.forEach(occupation => {
    const career = { ...CAREER_TEMPLATE };
    
    // Basic info
    career.careerName = occupation.Title || occupation.Name || 'Unknown Career';
    career.description = occupation.Description || 'No description available';
    
    // Get tasks for this occupation
    const occupationTasks = tasks.filter(task => 
      task['O*NET-SOC Code'] === occupation['O*NET-SOC Code']
    ).map(task => task.Task || task.Description).slice(0, 5);
    
    career.tasks = occupationTasks;
    
    // Get knowledge areas
    const occupationKnowledge = knowledge.filter(k => 
      k['O*NET-SOC Code'] === occupation['O*NET-SOC Code']
    ).map(k => k.Element).slice(0, 8);
    
    career.knowledge = occupationKnowledge;
    
    // Get skills
    const occupationSkills = skills.filter(s => 
      s['O*NET-SOC Code'] === occupation['O*NET-SOC Code']
    ).map(s => s.Element).slice(0, 10);
    
    career.skillsRequired = occupationSkills;
    
    // Get abilities
    const occupationAbilities = abilities.filter(a => 
      a['O*NET-SOC Code'] === occupation['O*NET-SOC Code']
    ).map(a => a.Element).slice(0, 8);
    
    career.abilities = occupationAbilities;
    
    // Set education based on typical entry level
    career.educationPath = determineEducationPath(occupation);
    
    // Set demand based on occupation growth
    career.futureDemand = determineFutureDemand(occupation);
    
    // Create a clean ID
    career.id = createCareerID(career.careerName);
    
    // Only add careers with meaningful data
    if (career.careerName !== 'Unknown Career' && career.skillsRequired.length > 0) {
      careers.push(career);
    }
  });
  
  console.log(`✅ Created ${careers.length} career objects`);
  return careers;
}

/**
 * Determine education path from O*NET data
 */
function determineEducationPath(occupation) {
  const title = (occupation.Title || '').toLowerCase();
  
  if (title.includes('doctor') || title.includes('physician') || title.includes('surgeon')) {
    return "Medical degree (MD) and residency";
  }
  if (title.includes('lawyer') || title.includes('attorney')) {
    return "Law degree (JD)";
  }
  if (title.includes('engineer') || title.includes('architect')) {
    return "Bachelor's degree in Engineering or related field";
  }
  if (title.includes('teacher') || title.includes('professor')) {
    return "Bachelor's degree in Education or subject area";
  }
  if (title.includes('manager') || title.includes('analyst')) {
    return "Bachelor's degree in Business or related field";
  }
  if (title.includes('technician') || title.includes('specialist')) {
    return "Associate degree or certification";
  }
  
  return "Bachelor's degree or equivalent experience";
}

/**
 * Determine future demand
 */
function determineFutureDemand(occupation) {
  const title = (occupation.Title || '').toLowerCase();
  
  // High demand fields
  if (title.includes('software') || title.includes('computer') || title.includes('data') || 
      title.includes('cyber') || title.includes('cloud') || title.includes('ai') ||
      title.includes('healthcare') || title.includes('nurse')) {
    return "High";
  }
  
  // Lower demand fields
  if (title.includes('clerk') || title.includes('cashier') || title.includes('operator')) {
    return "Low";
  }
  
  return "Medium";
}

/**
 * Create a clean career ID
 */
function createCareerID(careerName) {
  return careerName
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, '-')
    .substring(0, 50);
}

/**
 * Main function to collect and process data
 */
async function main() {
  console.log('🚀 Starting Career Data Collection...\n');
  
  try {
    // Step 1: Download O*NET data (this might take a while)
    console.log('📥 Downloading O*NET database files...');
    
    // Note: O*NET requires you to download their database package manually
    // Go to: https://www.onetcenter.org/database.html#individual-files
    
    console.log(`
🎯 MANUAL DOWNLOAD REQUIRED:

1. Go to: https://www.onetcenter.org/database.html
2. Download "Complete Database" (Text Format)
3. Extract the files to this directory: ${__dirname}
4. Look for these files:
   - Occupation Data.txt
   - Task Statements.txt
   - Knowledge.txt
   - Skills.txt
   - Abilities.txt

5. Run this script again after downloading
    `);
    
    // Check if files exist
    const requiredFiles = [
      'Occupation Data.txt',
      'Task Statements.txt', 
      'Knowledge.txt',
      'Skills.txt',
      'Abilities.txt'
    ];
    
    const missingFiles = requiredFiles.filter(file => !fs.existsSync(path.join(__dirname, file)));
    
    if (missingFiles.length > 0) {
      console.log('\n❌ Missing required files:', missingFiles);
      console.log('\nPlease download the O*NET database files first.');
      return;
    }
    
    // Step 2: Parse the files
    console.log('\n📊 Parsing O*NET data files...');
    
    const occupations = parseONETFile('Occupation Data.txt');
    const tasks = parseONETFile('Task Statements.txt');
    const knowledge = parseONETFile('Knowledge.txt');
    const skills = parseONETFile('Skills.txt');
    const abilities = parseONETFile('Abilities.txt');
    
    // Step 3: Create career objects
    console.log('\n🏗️  Building career database...');
    const careers = createCareerObjects(occupations, tasks, knowledge, skills, abilities);
    
    // Step 4: Save to JSON file for Firestore import
    const outputFile = 'careers-database.json';
    fs.writeFileSync(outputFile, JSON.stringify(careers, null, 2));
    
    console.log(`\n✅ SUCCESS! Created ${careers.length} career entries`);
    console.log(`📁 Saved to: ${path.join(__dirname, outputFile)}`);
    
    // Show a sample
    console.log('\n📋 Sample career entry:');
    console.log(JSON.stringify(careers[0], null, 2));
    
    console.log('\n🔥 Next step: Import to Firestore using the seed script!');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

// Alternative: Use our curated dataset
function createCuratedDataset() {
  console.log('🎯 Creating curated career dataset...');
  
  const curatedCareers = [
    {
      id: 'software-engineer',
      careerName: 'Software Engineer',
      description: 'Design, develop, and maintain software applications and systems. Work with programming languages, frameworks, and tools to create solutions that meet user needs.',
      skillsRequired: ['Programming', 'Problem Solving', 'Software Design', 'Debugging', 'Version Control', 'Algorithms', 'Data Structures', 'Testing', 'API Development'],
      knowledge: ['Computer Science', 'Software Development', 'Database Systems', 'Web Technologies', 'Mobile Development', 'Cloud Computing'],
      abilities: ['Analytical Thinking', 'Attention to Detail', 'Continuous Learning', 'Team Collaboration'],
      tasks: ['Write clean, efficient code', 'Debug and fix software issues', 'Design system architecture', 'Collaborate with team members', 'Test applications'],
      educationPath: "Bachelor's degree in Computer Science, Software Engineering, or related field",
      futureDemand: 'High',
      averageSalary: '$95,000 - $150,000',
      workEnvironment: 'Office, Remote, or Hybrid',
      careerPath: ['Junior Developer', 'Software Engineer', 'Senior Engineer', 'Tech Lead', 'Engineering Manager'],
      relatedCareers: ['Web Developer', 'Mobile Developer', 'DevOps Engineer', 'Data Engineer']
    },
    // Add more curated careers...
  ];
  
  fs.writeFileSync('curated-careers.json', JSON.stringify(curatedCareers, null, 2));
  console.log(`✅ Created curated dataset: curated-careers.json`);
}

// Run the appropriate function
if (process.argv.includes('--curated')) {
  createCuratedDataset();
} else {
  main();
}