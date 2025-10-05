const functions = require('firebase-functions');

// Mock career data for testing
const mockCareers = [
  {
    id: "software-engineer",
    careerName: "Software Engineer",
    skillsRequired: ["Programming", "Software Design", "Algorithms", "Data Structures", "Testing"],
    description: "Designs, builds, tests, and maintains software applications across platforms.",
    educationPath: "Bachelor's in Computer Science or related field",
    futureDemand: "High"
  },
  {
    id: "data-scientist",
    careerName: "Data Scientist",
    skillsRequired: ["Python", "Statistics", "Machine Learning", "Data Analysis", "SQL"],
    description: "Analyzes complex data to derive insights and build predictive models.",
    educationPath: "Master's in Data Science/Statistics or related",
    futureDemand: "High"
  },
  {
    id: "web-developer",
    careerName: "Web Developer",
    skillsRequired: ["HTML", "CSS", "JavaScript", "Web Performance", "Accessibility"],
    description: "Builds and maintains websites and web applications.",
    educationPath: "Bachelor's or bootcamp/experience",
    futureDemand: "High"
  },
  {
    id: "ux-ui-designer",
    careerName: "UX/UI Designer",
    skillsRequired: ["User Research", "Wireframing", "Prototyping", "Visual Design", "Interaction Design"],
    description: "Creates intuitive user experiences and interfaces for digital products.",
    educationPath: "Bachelor's in Design/HCI or related",
    futureDemand: "High"
  },
  {
    id: "product-manager",
    careerName: "Product Manager",
    skillsRequired: ["Roadmapping", "Prioritization", "Communication", "Strategy", "User Empathy"],
    description: "Leads product development from concept to launch aligning with business goals.",
    educationPath: "Bachelor's; MBA optional",
    futureDemand: "High"
  }
];

// Simple random ID for results docs
function makeId() {
  return Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 10);
}

function scoreCareer(user, career) {
  const userSkills = user.skills?.map(s => s.toLowerCase()) || [];
  const userInterests = user.interests?.map(s => s.toLowerCase()) || [];
  const userAptitudes = user.aptitudes?.map(s => s.toLowerCase()) || [];
  
  const careerSkills = career.skillsRequired?.map(s => s.toLowerCase()) || [];
  
  // Simple scoring based on overlap
  let score = 0;
  
  // Skills match (60% weight)
  const skillMatches = userSkills.filter(skill => 
    careerSkills.some(cs => cs.includes(skill) || skill.includes(cs))
  ).length;
  score += (skillMatches / Math.max(userSkills.length, 1)) * 60;
  
  // Interest match (30% weight)
  const careerText = (career.description + ' ' + career.careerName).toLowerCase();
  const interestMatches = userInterests.filter(interest => 
    careerText.includes(interest) || careerSkills.some(cs => cs.includes(interest))
  ).length;
  score += (interestMatches / Math.max(userInterests.length, 1)) * 30;
  
  // Aptitude match (10% weight)
  const aptitudeMatches = userAptitudes.filter(apt => {
    if (apt === 'technical') return careerText.includes('software') || careerText.includes('technical');
    if (apt === 'creative') return careerText.includes('design') || careerText.includes('creative');
    if (apt === 'analytical') return careerText.includes('data') || careerText.includes('analysis');
    if (apt === 'people') return careerText.includes('communication') || careerText.includes('user');
    return false;
  }).length;
  score += (aptitudeMatches / Math.max(userAptitudes.length, 1)) * 10;
  
  return Math.min(score, 100); // Cap at 100
}

exports.recommendCareers = functions.https.onRequest(async (req, res) => {
  res.set('Access-Control-Allow-Origin', '*');
  res.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.set('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).send('');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { aptitudes = [], interests = [], skills = [], limit = 5 } = req.body || {};
    if (!Array.isArray(aptitudes) || !Array.isArray(interests) || !Array.isArray(skills)) {
      return res.status(400).json({ error: 'Invalid payload' });
    }

    // Score and rank careers
    const scored = mockCareers.map(career => ({
      career,
      score: scoreCareer({ aptitudes, interests, skills }, career)
    }));

    // Sort by score and take top results
    const top = scored
      .sort((a, b) => b.score - a.score)
      .slice(0, Math.min(limit, 5))
      .map(x => ({
        id: x.career.id,
        careerName: x.career.careerName,
        description: x.career.description,
        skillsRequired: x.career.skillsRequired,
        educationPath: x.career.educationPath,
        futureDemand: x.career.futureDemand,
        score: Math.round(x.score * 100) / 100
      }));

    const resultId = makeId();
    
    console.log('Mock recommendations generated:', {
      input: { aptitudes, interests, skills },
      resultId,
      recommendations: top
    });

    return res.json({ resultId, top, recommendations: top });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal error' });
  }
});

exports.searchCareers = functions.https.onRequest(async (req, res) => {
  res.set('Access-Control-Allow-Origin', '*');
  res.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.set('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).send('');
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const q = (req.query.q || '').toString().trim().toLowerCase();
    if (!q) return res.json({ suggestions: [] });
    
    const suggestions = mockCareers
      .filter(career => career.careerName.toLowerCase().includes(q))
      .map(career => career.careerName)
      .slice(0, 10);
      
    return res.json({ suggestions });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Internal error' });
  }
});