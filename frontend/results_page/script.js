// Mock career results for demonstration when Firebase is not available
const MOCK_RESULTS = {
  'demo-results': {
    recommendations: [
      {
        id: 'software-engineer',
        careerName: 'Software Engineer',
        description: 'Designs, builds, tests, and maintains software applications across platforms.',
        skillsRequired: ['Programming', 'Software Design', 'Algorithms', 'Data Structures', 'Testing'],
        educationPath: "Bachelor's in Computer Science or related field",
        futureDemand: 'High',
        score: 92
      },
      {
        id: 'web-developer',
        careerName: 'Web Developer',
        description: 'Builds and maintains websites and web applications.',
        skillsRequired: ['HTML', 'CSS', 'JavaScript', 'Web Performance', 'Accessibility'],
        educationPath: "Bachelor's or bootcamp/experience",
        futureDemand: 'High',
        score: 88
      },
      {
        id: 'data-scientist',
        careerName: 'Data Scientist',
        description: 'Analyzes complex data to derive insights and build predictive models.',
        skillsRequired: ['Python', 'Statistics', 'Machine Learning', 'Data Analysis', 'SQL'],
        educationPath: "Master's in Data Science/Statistics or related",
        futureDemand: 'High',
        score: 85
      }
    ]
  }
};

// Global variables
let db = null;
let firebaseAvailable = false;

function getQueryParam(name){const url=new URL(window.location.href);return url.searchParams.get(name)}
const rid=getQueryParam('rid');
const statusEl=document.getElementById('status');
const cardsEl=document.getElementById('cards');

// Initialize Firebase if available
async function initializeFirebase() {
  try {
    // Try to import Firebase modules
    const { initializeApp } = await import('https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js');
    const { getFirestore, doc, getDoc } = await import('https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js');
    
    // Try to import Firebase config
    const configModule = await import('../firebase-config.js');
    
    // Initialize Firebase
    const app = initializeApp(configModule.firebaseConfig);
    db = getFirestore(app);
    firebaseAvailable = true;
    
    console.log('✅ Firebase initialized successfully');
    return true;
  } catch (error) {
    console.log('⚠️  Firebase not available:', error.message);
    firebaseAvailable = false;
    return false;
  }
}

// Load results from Firebase Firestore
async function loadFromFirebase(resultId) {
  try {
    const { doc, getDoc } = await import('https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js');
    const snap = await getDoc(doc(db, 'results', resultId));
    
    if (!snap.exists()) {
      throw new Error('No results found in Firestore');
    }
    
    const data = snap.data();
    console.log('✅ Loaded results from Firebase:', data);
    return data.recommendations || [];
  } catch (error) {
    console.error('❌ Failed to load from Firebase:', error);
    throw error;
  }
}

// Load results using fallback data
function loadFromMockData(resultId) {
  console.log('📋 Loading from mock data for:', resultId);
  
  // If no specific result ID or the ID exists in mock data, use it
  if (!resultId || MOCK_RESULTS[resultId]) {
    return MOCK_RESULTS[resultId]?.recommendations || MOCK_RESULTS['demo-results'].recommendations;
  }
  
  // For any other result ID, return demo results
  return MOCK_RESULTS['demo-results'].recommendations;
}

// Main load function
async function load(){
  console.log('🚀 Loading results for ID:', rid);
  
  // Show loading message
  statusEl.className = 'status info';
  statusEl.textContent = 'Loading your career recommendations...';
  
  try {
    let recommendations = [];
    
    // Load from Firestore (primary method)
    if (rid && await initializeFirebase()) {
      try {
        recommendations = await loadFromFirebase(rid);
        console.log('✅ Loaded from Firestore:', recommendations.length, 'careers');
      } catch (firebaseError) {
        console.log('⚠️ Firestore failed:', firebaseError.message);
      }
    }
    
    // Fallback to mock data if Firestore fails
    if (!recommendations.length) {
      console.log('📋 Using mock data as fallback');
      recommendations = loadFromMockData(rid);
    }
    
    // Remove loading message
    statusEl.remove();
    
    // Render the results
    renderCards(recommendations);
    
    console.log('✅ Results loaded successfully:', recommendations.length, 'careers');
    
  } catch (error) {
    console.error('❌ Failed to load results:', error);
    statusEl.className = 'status error';
    statusEl.textContent = 'Failed to load results. Please try again.';
  }
}

function renderCards(recs){
  if(!recs.length){
    const div=document.createElement('div');
    div.className='status info';
    div.textContent='No recommendations available.';
    cardsEl.appendChild(div);
    return;
  }
  recs.forEach(r=>{
    const card=document.createElement('div');
    card.className='card';
    const title=document.createElement('h3');
    title.textContent=r.careerName;
    const desc=document.createElement('p');
    desc.textContent=r.description;
    const skills=document.createElement('p');
    skills.className='meta';
    skills.innerHTML=`<strong>Skills:</strong> ${Array.isArray(r.skillsRequired)?r.skillsRequired.join(', '):r.skillsRequired}`;
    const education=document.createElement('p');
    education.className='meta';
    education.innerHTML=`<strong>Education:</strong> ${r.educationPath}`;
    const demand=document.createElement('p');
    demand.className='meta';
    demand.innerHTML=`<strong>Future demand:</strong> ${r.futureDemand}`;

    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(skills);
    card.appendChild(education);
    card.appendChild(demand);
    cardsEl.appendChild(card);
  });
}

load();
