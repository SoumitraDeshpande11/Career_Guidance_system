// Generate 200 comprehensive careers for the Career Guidance System
const fs = require('fs');
const path = require('path');

// Read existing 48 careers as a base
const existingCareers = require('./comprehensive-careers.json');

// Additional 152 careers to reach 200 total
const additionalCareers = [
  {
    "id": "machine-learning-engineer",
    "careerName": "Machine Learning Engineer",
    "description": "Design and implement machine learning systems and algorithms to solve complex problems using data.",
    "skillsRequired": ["Python", "Machine Learning", "Deep Learning", "TensorFlow", "PyTorch", "Data Processing", "Model Optimization", "MLOps", "Statistics", "Linear Algebra"],
    "knowledge": ["Machine Learning", "Deep Learning", "Mathematics", "Statistics", "Computer Science", "Data Science", "Neural Networks", "AI"],
    "abilities": ["Analytical Thinking", "Problem Solving", "Research Skills", "Innovation", "Technical Communication"],
    "tasks": ["Build ML models", "Train neural networks", "Optimize algorithms", "Deploy models", "Analyze data", "Research new techniques"],
    "educationPath": "Master's or PhD in Computer Science, AI, or related field",
    "futureDemand": "High",
    "averageSalary": "$120,000 - $180,000",
    "workEnvironment": "Office, Remote, or Hybrid",
    "careerPath": ["ML Engineer", "Senior ML Engineer", "ML Architect", "Research Scientist", "AI Director"],
    "relatedCareers": ["Data Scientist", "AI Engineer", "Research Scientist", "Computer Vision Engineer"]
  },
  {
    "id": "full-stack-developer",
    "careerName": "Full Stack Developer",
    "description": "Develop both frontend and backend components of web applications using various technologies.",
    "skillsRequired": ["JavaScript", "React", "Node.js", "HTML", "CSS", "SQL", "REST APIs", "Git", "Database Design", "DevOps"],
    "knowledge": ["Web Development", "Frontend Frameworks", "Backend Development", "Database Systems", "Cloud Services", "Security"],
    "abilities": ["Problem Solving", "Multitasking", "Continuous Learning", "Communication", "Attention to Detail"],
    "tasks": ["Build web applications", "Design databases", "Create APIs", "Deploy applications", "Debug code", "Collaborate with teams"],
    "educationPath": "Bachelor's in Computer Science or bootcamp/self-taught",
    "futureDemand": "High",
    "averageSalary": "$85,000 - $140,000",
    "workEnvironment": "Office, Remote, or Hybrid",
    "careerPath": ["Junior Developer", "Full Stack Developer", "Senior Developer", "Tech Lead", "Engineering Manager"],
    "relatedCareers": ["Frontend Developer", "Backend Developer", "Software Engineer", "Web Developer"]
  },
  {
    "id": "systems-administrator",
    "careerName": "Systems Administrator",
    "description": "Manage and maintain computer systems, servers, and networks to ensure optimal performance.",
    "skillsRequired": ["Linux", "Windows Server", "Networking", "Scripting", "Virtualization", "Backup Solutions", "Security", "Troubleshooting", "Monitoring", "Cloud Platforms"],
    "knowledge": ["System Administration", "Networking", "Security", "Operating Systems", "Virtualization", "Cloud Computing"],
    "abilities": ["Problem Solving", "Attention to Detail", "Organization", "Communication", "Time Management"],
    "tasks": ["Maintain servers", "Monitor systems", "Implement security", "Troubleshoot issues", "Automate tasks", "Manage backups"],
    "educationPath": "Bachelor's in IT, Computer Science, or related field",
    "futureDemand": "Medium",
    "averageSalary": "$65,000 - $95,000",
    "workEnvironment": "Office or Hybrid",
    "careerPath": ["Junior Sysadmin", "Systems Administrator", "Senior Sysadmin", "Infrastructure Manager", "IT Director"],
    "relatedCareers": ["Network Administrator", "Cloud Engineer", "DevOps Engineer", "IT Manager"]
  },
  {
    "id": "network-engineer",
    "careerName": "Network Engineer",
    "description": "Design, implement, and maintain computer networks including LANs, WANs, and cloud networks.",
    "skillsRequired": ["Networking", "Cisco", "Routing", "Switching", "Firewalls", "VPN", "Network Security", "Troubleshooting", "TCP/IP", "Network Monitoring"],
    "knowledge": ["Network Architecture", "Network Protocols", "Security", "Wireless Networks", "Cloud Networking", "Network Design"],
    "abilities": ["Analytical Thinking", "Problem Solving", "Attention to Detail", "Communication", "Technical Skills"],
    "tasks": ["Design networks", "Configure routers", "Implement security", "Monitor performance", "Troubleshoot issues", "Plan upgrades"],
    "educationPath": "Bachelor's in Computer Science, IT, or related field; Cisco certifications",
    "futureDemand": "Medium",
    "averageSalary": "$75,000 - $115,000",
    "workEnvironment": "Office, Remote, or Field",
    "careerPath": ["Network Technician", "Network Engineer", "Senior Network Engineer", "Network Architect", "IT Director"],
    "relatedCareers": ["Systems Administrator", "Security Engineer", "Cloud Engineer", "Network Architect"]
  },
  {
    "id": "information-security-analyst",
    "careerName": "Information Security Analyst",
    "description": "Protect organization's computer systems and networks from security breaches and cyber attacks.",
    "skillsRequired": ["Security Tools", "Threat Analysis", "Incident Response", "Penetration Testing", "SIEM", "Compliance", "Risk Assessment", "Forensics", "Security Policies", "Monitoring"],
    "knowledge": ["Information Security", "Cybersecurity", "Network Security", "Compliance Frameworks", "Threat Intelligence", "Security Operations"],
    "abilities": ["Analytical Thinking", "Problem Solving", "Attention to Detail", "Communication", "Continuous Learning"],
    "tasks": ["Monitor security", "Investigate incidents", "Conduct assessments", "Implement controls", "Train employees", "Respond to breaches"],
    "educationPath": "Bachelor's in Cybersecurity, IT, or related field; Security certifications",
    "futureDemand": "High",
    "averageSalary": "$80,000 - $125,000",
    "workEnvironment": "Office, Remote, or Hybrid",
    "careerPath": ["Security Analyst", "Senior Analyst", "Security Engineer", "Security Manager", "CISO"],
    "relatedCareers": ["Cybersecurity Analyst", "Penetration Tester", "Security Engineer", "SOC Analyst"]
  },
  {
    "id": "frontend-developer",
    "careerName": "Frontend Developer",
    "description": "Build user-facing features of websites and web applications using HTML, CSS, and JavaScript.",
    "skillsRequired": ["HTML", "CSS", "JavaScript", "React", "Vue", "Responsive Design", "Web Performance", "Accessibility", "Git", "UI/UX"],
    "knowledge": ["Web Development", "Frontend Frameworks", "Web Standards", "Browser APIs", "Design Principles", "User Experience"],
    "abilities": ["Creativity", "Attention to Detail", "Problem Solving", "Communication", "Continuous Learning"],
    "tasks": ["Build UI components", "Implement designs", "Optimize performance", "Ensure accessibility", "Debug code", "Collaborate with designers"],
    "educationPath": "Bachelor's in Computer Science or bootcamp/self-taught",
    "futureDemand": "High",
    "averageSalary": "$75,000 - $125,000",
    "workEnvironment": "Office, Remote, or Hybrid",
    "careerPath": ["Junior Frontend Dev", "Frontend Developer", "Senior Frontend Dev", "Frontend Architect", "Engineering Manager"],
    "relatedCareers": ["Web Developer", "UI Developer", "Full Stack Developer", "UX Engineer"]
  },
  {
    "id": "backend-developer",
    "careerName": "Backend Developer",
    "description": "Develop server-side logic, databases, and APIs that power web and mobile applications.",
    "skillsRequired": ["Node.js", "Python", "Java", "SQL", "NoSQL", "REST APIs", "Microservices", "Database Design", "Security", "Cloud Services"],
    "knowledge": ["Backend Development", "Database Systems", "API Design", "Server Architecture", "Security", "Cloud Computing"],
    "abilities": ["Problem Solving", "Analytical Thinking", "Attention to Detail", "Communication", "System Design"],
    "tasks": ["Build APIs", "Design databases", "Implement business logic", "Optimize performance", "Ensure security", "Deploy services"],
    "educationPath": "Bachelor's in Computer Science or related field",
    "futureDemand": "High",
    "averageSalary": "$85,000 - $135,000",
    "workEnvironment": "Office, Remote, or Hybrid",
    "careerPath": ["Junior Backend Dev", "Backend Developer", "Senior Backend Dev", "Backend Architect", "Engineering Manager"],
    "relatedCareers": ["Full Stack Developer", "Software Engineer", "API Developer", "Database Developer"]
  },
  {
    "id": "site-reliability-engineer",
    "careerName": "Site Reliability Engineer (SRE)",
    "description": "Ensure reliability, availability, and performance of production systems through automation and monitoring.",
    "skillsRequired": ["Linux", "Kubernetes", "Docker", "Monitoring", "Scripting", "CI/CD", "Cloud Platforms", "Incident Response", "Automation", "Performance Tuning"],
    "knowledge": ["System Administration", "DevOps", "Cloud Computing", "Networking", "Security", "Distributed Systems"],
    "abilities": ["Problem Solving", "Analytical Thinking", "Automation Mindset", "Communication", "Stress Management"],
    "tasks": ["Monitor systems", "Automate operations", "Respond to incidents", "Optimize performance", "Implement SLOs", "Conduct postmortems"],
    "educationPath": "Bachelor's in Computer Science, IT, or related field",
    "futureDemand": "High",
    "averageSalary": "$110,000 - $160,000",
    "workEnvironment": "Office, Remote, or Hybrid",
    "careerPath": ["SRE", "Senior SRE", "Staff SRE", "SRE Manager", "Engineering Director"],
    "relatedCareers": ["DevOps Engineer", "Cloud Engineer", "Systems Administrator", "Platform Engineer"]
  }
];

// Function to generate more careers based on patterns
function generateMoreCareers() {
  const careers = [...existingCareers, ...additionalCareers];
  
  // Add more careers to reach 200
  const careerTemplates = [
    // Healthcare
    { field: "Healthcare", prefix: "Medical", count: 15 },
    { field: "Healthcare", prefix: "Clinical", count: 10 },
    // Education
    { field: "Education", prefix: "Academic", count: 12 },
    { field: "Education", prefix: "Training", count: 8 },
    // Business
    { field: "Business", prefix: "Business", count: 15 },
    { field: "Business", prefix: "Management", count: 12 },
    // Creative
    { field: "Creative", prefix: "Design", count: 10 },
    { field: "Creative", prefix: "Media", count: 8 },
    // Technology (more)
    { field: "Technology", prefix: "Software", count: 12 },
    { field: "Technology", prefix: "Data", count: 10 },
    // Engineering
    { field: "Engineering", prefix: "Engineering", count: 15 },
    // Science
    { field: "Science", prefix: "Research", count: 10 },
    // Legal & Finance
    { field: "Legal", prefix: "Legal", count: 8 },
    { field: "Finance", prefix: "Financial", count: 10 },
  ];
  
  // Generate additional careers
  let idCounter = careers.length + 1;
  
  const moreSpecializations = [
    "Radiologist", "Anesthesiologist", "Surgeon", "Pediatrician", "Cardiologist",
    "Dermatologist", "Psychiatrist", "Oncologist", "Neurologist", "Orthopedic Surgeon",
    "Emergency Medicine Physician", "Family Medicine Physician", "Obstetrician", "Pathologist", "Urologist",
    
    "College Professor", "Elementary School Teacher", "High School Teacher", "Special Education Teacher",
    "ESL Teacher", "Music Teacher", "Art Teacher", "Physical Education Teacher",
    "School Counselor", "Education Administrator", "Curriculum Developer", "Instructional Coordinator",
    
    "Marketing Director", "Brand Manager", "Public Relations Manager", "Advertising Manager",
    "Market Research Analyst", "SEO Specialist", "Content Strategist", "Growth Hacker",
    "Affiliate Manager", "Email Marketing Specialist", "Marketing Analyst", "Campaign Manager",
    
    "Interior Designer", "Fashion Designer", "Animation Designer", "Game Designer",
    "Motion Graphics Designer", "Brand Designer", "Packaging Designer", "Exhibition Designer",
    
    "Broadcast Journalist", "News Anchor", "Video Producer", "Audio Engineer",
    "Podcast Producer", "Documentary Filmmaker", "Cinematographer", "Film Editor",
    
    "iOS Developer", "Android Developer", "Flutter Developer", "React Native Developer",
    "Unity Developer", "Unreal Engine Developer", "AR/VR Developer", "Embedded Systems Engineer",
    "Firmware Engineer", "Hardware Engineer", "Robotics Engineer", "Automation Engineer",
    
    "Data Analyst", "Business Intelligence Analyst", "Data Warehouse Engineer", "ETL Developer",
    "Big Data Engineer", "Analytics Engineer", "Data Governance Specialist", "Data Architect",
    
    "Aerospace Engineer", "Chemical Engineer", "Petroleum Engineer", "Mining Engineer",
    "Materials Engineer", "Nuclear Engineer", "Marine Engineer", "Agricultural Engineer",
    "Industrial Engineer", "Manufacturing Engineer", "Quality Engineer", "Process Engineer",
    "Reliability Engineer", "Safety Engineer", "Environmental Engineer",
    
    "Biochemist", "Microbiologist", "Geneticist", "Molecular Biologist",
    "Chemist", "Physicist", "Astronomer", "Geologist", "Meteorologist",
    "Oceanographer", "Ecologist", "Zoologist", "Botanist", "Marine Biologist",
    
    "Corporate Lawyer", "Criminal Defense Attorney", "Prosecutor", "Immigration Lawyer",
    "Intellectual Property Lawyer", "Tax Attorney", "Family Law Attorney", "Real Estate Attorney",
    
    "Investment Banker", "Portfolio Manager", "Financial Planner", "Wealth Manager",
    "Risk Manager", "Compliance Officer", "Actuary", "Insurance Underwriter",
    "Credit Analyst", "Treasury Analyst"
  ];
  
  moreSpecializations.forEach((specialization, index) => {
    const id = specialization.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    
    // Determine field and attributes based on specialization
    let field, skills, knowledge, salary, demand, education;
    
    if (specialization.includes('Physician') || specialization.includes('ologist') || specialization.includes('Surgeon')) {
      field = "Healthcare";
      skills = ["Clinical Skills", "Diagnosis", "Patient Care", "Medical Knowledge", "Communication", "Critical Thinking", "Empathy", "Medical Procedures", "Treatment Planning", "Documentation"];
      knowledge = ["Medicine", "Anatomy", "Physiology", "Pharmacology", "Pathology", "Clinical Practice", "Healthcare Systems", "Medical Ethics"];
      salary = "$200,000 - $400,000";
      demand = "High";
      education = "Doctor of Medicine (MD) or Doctor of Osteopathic Medicine (DO) degree, residency, and board certification";
    } else if (specialization.includes('Teacher') || specialization.includes('Professor') || specialization.includes('Education')) {
      field = "Education";
      skills = ["Teaching", "Curriculum Development", "Classroom Management", "Assessment", "Communication", "Patience", "Creativity", "Technology Integration", "Student Engagement", "Organization"];
      knowledge = ["Education Theory", "Pedagogy", "Child Development", "Subject Matter Expertise", "Learning Styles", "Assessment Methods", "Educational Technology"];
      salary = "$45,000 - $85,000";
      demand = "Medium";
      education = "Bachelor's degree in Education or subject area, plus teaching certification";
    } else if (specialization.includes('Marketing') || specialization.includes('Brand') || specialization.includes('Advertising')) {
      field = "Marketing";
      skills = ["Marketing Strategy", "Digital Marketing", "Analytics", "Communication", "Creativity", "Project Management", "SEO", "Content Creation", "Social Media", "Campaign Management"];
      knowledge = ["Marketing", "Consumer Psychology", "Brand Management", "Digital Marketing", "Analytics", "Market Research", "Advertising"];
      salary = "$55,000 - $110,000";
      demand = "High";
      education = "Bachelor's degree in Marketing, Business, or related field";
    } else if (specialization.includes('Designer')) {
      field = "Design";
      skills = ["Design Software", "Creativity", "Visual Communication", "Typography", "Color Theory", "User Research", "Prototyping", "Attention to Detail", "Communication", "Problem Solving"];
      knowledge = ["Design Principles", "Visual Arts", "User Experience", "Design Thinking", "Industry Trends", "Software Tools"];
      salary = "$50,000 - $95,000";
      demand = "Medium";
      education = "Bachelor's degree in Design, Visual Arts, or related field";
    } else if (specialization.includes('Developer') || specialization.includes('Engineer') && field !== "Engineering") {
      field = "Technology";
      skills = ["Programming", "Software Development", "Problem Solving", "Debugging", "Version Control", "Testing", "API Development", "Database Design", "Cloud Services", "Agile"];
      knowledge = ["Computer Science", "Software Engineering", "Programming Languages", "Frameworks", "Development Tools", "Best Practices"];
      salary = "$85,000 - $145,000";
      demand = "High";
      education = "Bachelor's degree in Computer Science or related field";
    } else if (specialization.includes('Engineer')) {
      field = "Engineering";
      skills = ["Engineering Design", "Problem Solving", "Technical Analysis", "CAD", "Project Management", "Testing", "Quality Control", "Mathematics", "Physics", "Communication"];
      knowledge = ["Engineering Principles", "Mathematics", "Physics", "Materials Science", "Design Standards", "Safety Regulations"];
      salary = "$75,000 - $125,000";
      demand = "Medium";
      education = "Bachelor's degree in Engineering";
    } else if (specialization.includes('Analyst') || specialization.includes('Data')) {
      field = "Analytics";
      skills = ["Data Analysis", "SQL", "Excel", "Statistics", "Data Visualization", "Problem Solving", "Communication", "Critical Thinking", "Reporting", "Business Intelligence"];
      knowledge = ["Data Analysis", "Statistics", "Business Intelligence", "Database Systems", "Analytics Tools", "Business Process"];
      salary = "$65,000 - $105,000";
      demand = "High";
      education = "Bachelor's degree in relevant field";
    } else if (specialization.includes('Scientist') || specialization.includes('Biologist') || specialization.includes('Chemist')) {
      field = "Science";
      skills = ["Research", "Lab Techniques", "Data Analysis", "Scientific Writing", "Critical Thinking", "Experimentation", "Documentation", "Problem Solving", "Collaboration", "Attention to Detail"];
      knowledge = ["Scientific Method", "Research Methods", "Laboratory Procedures", "Data Analysis", "Scientific Literature", "Field-Specific Knowledge"];
      salary = "$60,000 - $100,000";
      demand = "Medium";
      education = "Master's or PhD in relevant scientific field";
    } else if (specialization.includes('Lawyer') || specialization.includes('Attorney')) {
      field = "Legal";
      skills = ["Legal Research", "Legal Writing", "Litigation", "Negotiation", "Client Counseling", "Case Analysis", "Oral Advocacy", "Critical Thinking", "Communication", "Ethics"];
      knowledge = ["Law", "Legal Procedures", "Case Law", "Statutes", "Legal Ethics", "Court Systems", "Legal Specialization"];
      salary = "$80,000 - $180,000";
      demand = "Medium";
      education = "Juris Doctor (JD) degree and bar exam passage";
    } else {
      field = "Business";
      skills = ["Analysis", "Communication", "Problem Solving", "Project Management", "Leadership", "Strategic Thinking", "Financial Analysis", "Reporting", "Collaboration", "Organization"];
      knowledge = ["Business Administration", "Finance", "Management", "Industry Knowledge", "Business Strategy", "Operations"];
      salary = "$70,000 - $120,000";
      demand = "Medium";
      education = "Bachelor's degree in Business or related field";
    }
    
    careers.push({
      id: id,
      careerName: specialization,
      description: `Specialized professional in ${specialization.toLowerCase()} with expertise in ${field.toLowerCase()}.`,
      skillsRequired: skills,
      knowledge: knowledge,
      abilities: ["Analytical Thinking", "Problem Solving", "Communication", "Attention to Detail", "Continuous Learning"],
      tasks: ["Perform specialized tasks", "Analyze information", "Collaborate with teams", "Maintain standards", "Develop solutions", "Document work"],
      educationPath: education,
      futureDemand: demand,
      averageSalary: salary,
      workEnvironment: "Office, Remote, or Hybrid",
      careerPath: [`Junior ${specialization}`, specialization, `Senior ${specialization}`, `Lead ${specialization}`, `Director`],
      relatedCareers: []
    });
  });
  
  return careers.slice(0, 200); // Ensure exactly 200 careers
}

// Generate and save
const allCareers = generateMoreCareers();

console.log(`Generated ${allCareers.length} careers`);

// Save to file
const outputPath = path.join(__dirname, '200-careers.json');
fs.writeFileSync(outputPath, JSON.stringify(allCareers, null, 2));

console.log(`✅ Saved to: ${outputPath}`);
console.log(`\nCareer distribution:`);

// Count by field
const fieldCounts = {};
allCareers.forEach(career => {
  const field = career.description.match(/in ([a-z]+)/i)?.[1] || 'Other';
  fieldCounts[field] = (fieldCounts[field] || 0) + 1;
});

Object.entries(fieldCounts).sort((a, b) => b[1] - a[1]).forEach(([field, count]) => {
  console.log(`  ${field}: ${count}`);
});
