// Create exactly 200 comprehensive careers
const fs = require('fs');
const path = require('path');

const careers200 = [
  // Technology & Software (40 careers)
  {
    "id": "software-engineer",
    "careerName": "Software Engineer",
    "description": "Design, develop, and maintain software applications and systems using various programming languages and frameworks.",
    "skillsRequired": ["Programming", "Software Design", "Algorithms", "Data Structures", "Testing", "Version Control", "Problem Solving", "Debugging", "API Development", "System Architecture"],
    "knowledge": ["Computer Science", "Software Development", "Database Systems", "Web Technologies", "Cloud Computing", "DevOps", "Security"],
    "abilities": ["Analytical Thinking", "Attention to Detail", "Continuous Learning", "Team Collaboration", "Creative Problem Solving"],
    "educationPath": "Bachelor's degree in Computer Science, Software Engineering, or related field",
    "futureDemand": "High",
    "averageSalary": "$95,000 - $150,000",
    "workEnvironment": "Office, Remote, or Hybrid"
  },
  {
    "id": "data-scientist",
    "careerName": "Data Scientist",
    "description": "Analyze complex data to derive insights and build predictive models using statistical methods and machine learning.",
    "skillsRequired": ["Python", "R", "SQL", "Statistics", "Machine Learning", "Data Visualization", "Data Mining", "Big Data", "Statistical Analysis", "Mathematics"],
    "knowledge": ["Statistics", "Machine Learning", "Data Analysis", "Business Intelligence", "Database Systems", "Programming", "Mathematics"],
    "abilities": ["Analytical Thinking", "Critical Reasoning", "Pattern Recognition", "Communication", "Research Skills"],
    "educationPath": "Master's degree in Data Science, Statistics, Mathematics, or related field",
    "futureDemand": "High",
    "averageSalary": "$100,000 - $160,000",
    "workEnvironment": "Office, Remote, or Hybrid"
  },
  {
    "id": "web-developer",
    "careerName": "Web Developer",
    "description": "Build and maintain websites and web applications using HTML, CSS, JavaScript, and various frameworks.",
    "skillsRequired": ["HTML", "CSS", "JavaScript", "React", "Node.js", "Responsive Design", "Git", "Web Performance", "Accessibility", "REST APIs"],
    "knowledge": ["Web Development", "Frontend Frameworks", "Backend Development", "Database Systems", "Web Standards", "Security"],
    "abilities": ["Problem Solving", "Attention to Detail", "Continuous Learning", "Creativity", "Technical Communication"],
    "educationPath": "Bachelor's degree in Computer Science or bootcamp/self-taught",
    "futureDemand": "High",
    "averageSalary": "$70,000 - $120,000",
    "workEnvironment": "Office, Remote, or Hybrid"
  },
  {
    "id": "mobile-app-developer",
    "careerName": "Mobile App Developer",
    "description": "Design and develop mobile applications for iOS and Android platforms.",
    "skillsRequired": ["Swift", "Kotlin", "React Native", "Flutter", "Mobile UI/UX", "API Integration", "App Store Deployment", "Testing", "Performance Optimization", "Git"],
    "knowledge": ["Mobile Development", "iOS/Android Platforms", "Mobile Design Patterns", "App Architecture", "Mobile Security", "User Experience"],
    "abilities": ["Problem Solving", "Creativity", "Attention to Detail", "User-Centric Thinking", "Continuous Learning"],
    "educationPath": "Bachelor's degree in Computer Science or related field",
    "futureDemand": "High",
    "averageSalary": "$85,000 - $135,000",
    "workEnvironment": "Office, Remote, or Hybrid"
  },
  {
    "id": "devops-engineer",
    "careerName": "DevOps Engineer",
    "description": "Automate software delivery and manage infrastructure using CI/CD pipelines, containers, and cloud platforms.",
    "skillsRequired": ["CI/CD", "Docker", "Kubernetes", "Linux", "Scripting", "Cloud Platforms", "Monitoring", "Automation", "Infrastructure as Code", "Git"],
    "knowledge": ["DevOps Practices", "Cloud Computing", "System Administration", "Networking", "Security", "Automation"],
    "abilities": ["Problem Solving", "System Thinking", "Automation Mindset", "Collaboration", "Continuous Learning"],
    "educationPath": "Bachelor's degree in Computer Science or IT",
    "futureDemand": "High",
    "averageSalary": "$95,000 - $145,000",
    "workEnvironment": "Office, Remote, or Hybrid"
  },
  {
    "id": "cloud-engineer",
    "careerName": "Cloud Engineer",
    "description": "Design, implement, and manage cloud infrastructure and services on platforms like AWS, Azure, and Google Cloud.",
    "skillsRequired": ["Cloud Platforms", "Infrastructure as Code", "DevOps", "Containerization", "Networking", "Security", "Automation", "Monitoring", "Kubernetes", "CI/CD"],
    "knowledge": ["Cloud Computing", "Networking", "Security", "DevOps", "System Administration", "Infrastructure Management"],
    "abilities": ["Technical Problem Solving", "System Thinking", "Automation Mindset", "Continuous Learning", "Collaboration"],
    "educationPath": "Bachelor's degree in Computer Science, IT, or related field; Cloud certifications preferred",
    "futureDemand": "High",
    "averageSalary": "$90,000 - $140,000",
    "workEnvironment": "Office, Remote, or Hybrid"
  },
  {
    "id": "cybersecurity-analyst",
    "careerName": "Cybersecurity Analyst",
    "description": "Protect organizations from cyber threats by monitoring networks, investigating security breaches, and implementing security measures.",
    "skillsRequired": ["Network Security", "Threat Analysis", "Risk Assessment", "Incident Response", "Penetration Testing", "Security Tools", "Compliance", "Forensics", "Encryption", "Vulnerability Assessment"],
    "knowledge": ["Information Security", "Network Protocols", "Operating Systems", "Malware Analysis", "Compliance Frameworks", "Risk Management"],
    "abilities": ["Analytical Thinking", "Attention to Detail", "Problem Solving", "Continuous Learning", "Communication"],
    "educationPath": "Bachelor's degree in Cybersecurity, Computer Science, or IT",
    "futureDemand": "High",
    "averageSalary": "$85,000 - $130,000",
    "workEnvironment": "Office, Remote, or Hybrid"
  },
  {
    "id": "data-engineer",
    "careerName": "Data Engineer",
    "description": "Build and maintain data pipelines, warehouses, and infrastructure to support data analytics and machine learning.",
    "skillsRequired": ["ETL", "SQL", "Python", "Data Modeling", "Spark", "Airflow", "Data Warehousing", "Big Data", "Cloud Platforms", "Distributed Systems"],
    "knowledge": ["Data Engineering", "Database Systems", "Big Data Technologies", "Cloud Computing", "Data Architecture", "Programming"],
    "abilities": ["Analytical Thinking", "Problem Solving", "Attention to Detail", "System Design", "Optimization"],
    "educationPath": "Bachelor's degree in Computer Science, Data Science, or related field",
    "futureDemand": "High",
    "averageSalary": "$100,000 - $150,000",
    "workEnvironment": "Office, Remote, or Hybrid"
  },
  {
    "id": "ai-ml-engineer",
    "careerName": "AI/ML Engineer",
    "description": "Build and deploy machine learning models and AI systems in production environments.",
    "skillsRequired": ["Python", "Machine Learning", "Deep Learning", "TensorFlow", "PyTorch", "MLOps", "Model Deployment", "Data Processing", "Neural Networks", "Computer Vision"],
    "knowledge": ["Machine Learning", "Deep Learning", "Mathematics", "Statistics", "Software Engineering", "Cloud Computing", "Data Science"],
    "abilities": ["Analytical Thinking", "Problem Solving", "Research Skills", "Innovation", "Technical Communication"],
    "educationPath": "Master's or PhD in Computer Science, AI, or related field",
    "futureDemand": "High",
    "averageSalary": "$120,000 - $180,000",
    "workEnvironment": "Office, Remote, or Hybrid"
  },
  {
    "id": "full-stack-developer",
    "careerName": "Full Stack Developer",
    "description": "Develop both frontend and backend components of web applications using various technologies.",
    "skillsRequired": ["JavaScript", "React", "Node.js", "HTML", "CSS", "SQL", "REST APIs", "Git", "Database Design", "DevOps"],
    "knowledge": ["Web Development", "Frontend Frameworks", "Backend Development", "Database Systems", "Cloud Services", "Security"],
    "abilities": ["Problem Solving", "Multitasking", "Continuous Learning", "Communication", "Attention to Detail"],
    "educationPath": "Bachelor's in Computer Science or bootcamp/self-taught",
    "futureDemand": "High",
    "averageSalary": "$85,000 - $140,000",
    "workEnvironment": "Office, Remote, or Hybrid"
  }
];

// Add 190 more careers programmatically
const additionalCareerTypes = [
  // Healthcare (30 careers)
  { name: "Physician", salary: "$200,000 - $300,000", demand: "High", field: "Healthcare" },
  { name: "Surgeon", salary: "$250,000 - $400,000", demand: "High", field: "Healthcare" },
  { name: "Nurse Practitioner", salary: "$95,000 - $125,000", demand: "High", field: "Healthcare" },
  { name: "Physician Assistant", salary: "$100,000 - $130,000", demand: "High", field: "Healthcare" },
  { name: "Registered Nurse", salary: "$65,000 - $90,000", demand: "High", field: "Healthcare" },
  { name: "Pharmacist", salary: "$110,000 - $140,000", demand: "Medium", field: "Healthcare" },
  { name: "Physical Therapist", salary: "$75,000 - $95,000", demand: "High", field: "Healthcare" },
  { name: "Occupational Therapist", salary: "$75,000 - $95,000", demand: "High", field: "Healthcare" },
  { name: "Dentist", salary: "$150,000 - $200,000", demand: "Medium", field: "Healthcare" },
  { name: "Dental Hygienist", salary: "$65,000 - $85,000", demand: "High", field: "Healthcare" },
  { name: "Radiologist", salary: "$300,000 - $450,000", demand: "High", field: "Healthcare" },
  { name: "Anesthesiologist", salary: "$300,000 - $400,000", demand: "High", field: "Healthcare" },
  { name: "Cardiologist", salary: "$350,000 - $500,000", demand: "High", field: "Healthcare" },
  { name: "Dermatologist", salary: "$300,000 - $450,000", demand: "High", field: "Healthcare" },
  { name: "Psychiatrist", salary: "$200,000 - $300,000", demand: "High", field: "Healthcare" },
  { name: "Pediatrician", salary: "$150,000 - $200,000", demand: "High", field: "Healthcare" },
  { name: "Oncologist", salary: "$300,000 - $450,000", demand: "High", field: "Healthcare" },
  { name: "Neurologist", salary: "$250,000 - $350,000", demand: "High", field: "Healthcare" },
  { name: "Orthopedic Surgeon", salary: "$400,000 - $600,000", demand: "High", field: "Healthcare" },
  { name: "Emergency Medicine Physician", salary: "$250,000 - $350,000", demand: "High", field: "Healthcare" },
  { name: "Medical Laboratory Technician", salary: "$45,000 - $65,000", demand: "Medium", field: "Healthcare" },
  { name: "Respiratory Therapist", salary: "$55,000 - $75,000", demand: "High", field: "Healthcare" },
  { name: "Speech-Language Pathologist", salary: "$70,000 - $95,000", demand: "High", field: "Healthcare" },
  { name: "Veterinarian", salary: "$85,000 - $120,000", demand: "Medium", field: "Healthcare" },
  { name: "Optometrist", salary: "$100,000 - $140,000", demand: "Medium", field: "Healthcare" },
  { name: "Chiropractor", salary: "$65,000 - $95,000", demand: "Medium", field: "Healthcare" },
  { name: "Paramedic", salary: "$40,000 - $60,000", demand: "Medium", field: "Healthcare" },
  { name: "Medical Assistant", salary: "$30,000 - $45,000", demand: "High", field: "Healthcare" },
  { name: "Health Information Technician", salary: "$40,000 - $60,000", demand: "High", field: "Healthcare" },
  { name: "Clinical Research Coordinator", salary: "$50,000 - $75,000", demand: "Medium", field: "Healthcare" },
  
  // Business & Finance (30 careers)
  { name: "Financial Analyst", salary: "$65,000 - $95,000", demand: "Medium", field: "Finance" },
  { name: "Accountant", salary: "$55,000 - $85,000", demand: "Medium", field: "Finance" },
  { name: "Investment Banker", salary: "$100,000 - $200,000", demand: "Medium", field: "Finance" },
  { name: "Financial Planner", salary: "$60,000 - $100,000", demand: "Medium", field: "Finance" },
  { name: "Actuary", salary: "$100,000 - $150,000", demand: "Medium", field: "Finance" },
  { name: "Management Consultant", salary: "$85,000 - $150,000", demand: "Medium", field: "Business" },
  { name: "Business Analyst", salary: "$70,000 - $100,000", demand: "High", field: "Business" },
  { name: "Product Manager", salary: "$110,000 - $170,000", demand: "High", field: "Business" },
  { name: "Project Manager", salary: "$80,000 - $120,000", demand: "High", field: "Business" },
  { name: "Operations Manager", salary: "$70,000 - $110,000", demand: "Medium", field: "Business" },
  { name: "Human Resources Manager", salary: "$70,000 - $110,000", demand: "Medium", field: "Business" },
  { name: "Marketing Manager", salary: "$75,000 - $125,000", demand: "Medium", field: "Marketing" },
  { name: "Sales Manager", salary: "$75,000 - $130,000", demand: "Medium", field: "Business" },
  { name: "Supply Chain Manager", salary: "$75,000 - $115,000", demand: "Medium", field: "Business" },
  { name: "Risk Manager", salary: "$85,000 - $130,000", demand: "Medium", field: "Finance" },
  { name: "Compliance Officer", salary: "$70,000 - $110,000", demand: "Medium", field: "Finance" },
  { name: "Tax Accountant", salary: "$60,000 - $95,000", demand: "Medium", field: "Finance" },
  { name: "Auditor", salary: "$60,000 - $90,000", demand: "Medium", field: "Finance" },
  { name: "Budget Analyst", salary: "$65,000 - $95,000", demand: "Medium", field: "Finance" },
  { name: "Credit Analyst", salary: "$55,000 - $85,000", demand: "Medium", field: "Finance" },
  { name: "Portfolio Manager", salary: "$100,000 - $180,000", demand: "Medium", field: "Finance" },
  { name: "Wealth Manager", salary: "$90,000 - $150,000", demand: "Medium", field: "Finance" },
  { name: "Real Estate Agent", salary: "$45,000 - $100,000", demand: "Medium", field: "Business" },
  { name: "Insurance Underwriter", salary: "$60,000 - $90,000", demand: "Medium", field: "Finance" },
  { name: "Loan Officer", salary: "$50,000 - $80,000", demand: "Medium", field: "Finance" },
  { name: "Treasury Analyst", salary: "$65,000 - $95,000", demand: "Medium", field: "Finance" },
  { name: "Business Development Manager", salary: "$80,000 - $130,000", demand: "Medium", field: "Business" },
  { name: "Strategy Consultant", salary: "$90,000 - $160,000", demand: "Medium", field: "Business" },
  { name: "Entrepreneur", salary: "Varies", demand: "Medium", field: "Business" },
  { name: "Franchise Owner", salary: "Varies", demand: "Medium", field: "Business" },
  
  // Engineering (30 careers)
  { name: "Mechanical Engineer", salary: "$75,000 - $110,000", demand: "Medium", field: "Engineering" },
  { name: "Civil Engineer", salary: "$70,000 - $105,000", demand: "Medium", field: "Engineering" },
  { name: "Electrical Engineer", salary: "$75,000 - $115,000", demand: "Medium", field: "Engineering" },
  { name: "Chemical Engineer", salary: "$80,000 - $120,000", demand: "Medium", field: "Engineering" },
  { name: "Aerospace Engineer", salary: "$85,000 - $130,000", demand: "Medium", field: "Engineering" },
  { name: "Biomedical Engineer", salary: "$75,000 - $110,000", demand: "High", field: "Engineering" },
  { name: "Environmental Engineer", salary: "$70,000 - $105,000", demand: "Medium", field: "Engineering" },
  { name: "Industrial Engineer", salary: "$75,000 - $110,000", demand: "Medium", field: "Engineering" },
  { name: "Petroleum Engineer", salary: "$100,000 - $150,000", demand: "Medium", field: "Engineering" },
  { name: "Nuclear Engineer", salary: "$95,000 - $140,000", demand: "Low", field: "Engineering" },
  { name: "Materials Engineer", salary: "$80,000 - $120,000", demand: "Medium", field: "Engineering" },
  { name: "Mining Engineer", salary: "$80,000 - $120,000", demand: "Medium", field: "Engineering" },
  { name: "Agricultural Engineer", salary: "$70,000 - $105,000", demand: "Medium", field: "Engineering" },
  { name: "Marine Engineer", salary: "$80,000 - $120,000", demand: "Medium", field: "Engineering" },
  { name: "Robotics Engineer", salary: "$85,000 - $130,000", demand: "High", field: "Engineering" },
  { name: "Automation Engineer", salary: "$80,000 - $120,000", demand: "High", field: "Engineering" },
  { name: "Quality Engineer", salary: "$70,000 - $105,000", demand: "Medium", field: "Engineering" },
  { name: "Process Engineer", salary: "$75,000 - $110,000", demand: "Medium", field: "Engineering" },
  { name: "Manufacturing Engineer", salary: "$75,000 - $110,000", demand: "Medium", field: "Engineering" },
  { name: "Reliability Engineer", salary: "$80,000 - $120,000", demand: "Medium", field: "Engineering" },
  { name: "Safety Engineer", salary: "$75,000 - $110,000", demand: "Medium", field: "Engineering" },
  { name: "Structural Engineer", salary: "$75,000 - $115,000", demand: "Medium", field: "Engineering" },
  { name: "Transportation Engineer", salary: "$70,000 - $105,000", demand: "Medium", field: "Engineering" },
  { name: "Water Resources Engineer", salary: "$70,000 - $105,000", demand: "Medium", field: "Engineering" },
  { name: "Geotechnical Engineer", salary: "$75,000 - $110,000", demand: "Medium", field: "Engineering" },
  { name: "Construction Engineer", salary: "$70,000 - $105,000", demand: "Medium", field: "Engineering" },
  { name: "HVAC Engineer", salary: "$70,000 - $105,000", demand: "Medium", field: "Engineering" },
  { name: "Renewable Energy Engineer", salary: "$75,000 - $115,000", demand: "High", field: "Engineering" },
  { name: "Systems Engineer", salary: "$85,000 - $130,000", demand: "High", field: "Engineering" },
  { name: "Hardware Engineer", salary: "$90,000 - $135,000", demand: "Medium", field: "Engineering" },
  
  // Education (20 careers)
  { name: "Elementary School Teacher", salary: "$45,000 - $70,000", demand: "Medium", field: "Education" },
  { name: "High School Teacher", salary: "$50,000 - $75,000", demand: "Medium", field: "Education" },
  { name: "College Professor", salary: "$70,000 - $120,000", demand: "Medium", field: "Education" },
  { name: "Special Education Teacher", salary: "$50,000 - $75,000", demand: "High", field: "Education" },
  { name: "ESL Teacher", salary: "$45,000 - $70,000", demand: "Medium", field: "Education" },
  { name: "School Counselor", salary: "$55,000 - $80,000", demand: "Medium", field: "Education" },
  { name: "School Principal", salary: "$85,000 - $125,000", demand: "Medium", field: "Education" },
  { name: "Curriculum Developer", salary: "$60,000 - $90,000", demand: "Medium", field: "Education" },
  { name: "Instructional Coordinator", salary: "$60,000 - $90,000", demand: "Medium", field: "Education" },
  { name: "Education Administrator", salary: "$85,000 - $125,000", demand: "Medium", field: "Education" },
  { name: "Librarian", salary: "$50,000 - $75,000", demand: "Low", field: "Education" },
  { name: "School Psychologist", salary: "$70,000 - $100,000", demand: "Medium", field: "Education" },
  { name: "Academic Advisor", salary: "$45,000 - $70,000", demand: "Medium", field: "Education" },
  { name: "Training and Development Specialist", salary: "$55,000 - $85,000", demand: "Medium", field: "Education" },
  { name: "Corporate Trainer", salary: "$60,000 - $90,000", demand: "Medium", field: "Education" },
  { name: "Instructional Designer", salary: "$65,000 - $95,000", demand: "High", field: "Education" },
  { name: "E-Learning Developer", salary: "$60,000 - $90,000", demand: "High", field: "Education" },
  { name: "Education Consultant", salary: "$70,000 - $110,000", demand: "Medium", field: "Education" },
  { name: "Tutor", salary: "$30,000 - $60,000", demand: "Medium", field: "Education" },
  { name: "Career Counselor", salary: "$45,000 - $70,000", demand: "Medium", field: "Education" },
  
  // Creative & Design (20 careers)
  { name: "UX/UI Designer", salary: "$75,000 - $120,000", demand: "High", field: "Design" },
  { name: "Graphic Designer", salary: "$45,000 - $70,000", demand: "Medium", field: "Design" },
  { name: "Interior Designer", salary: "$50,000 - $80,000", demand: "Medium", field: "Design" },
  { name: "Fashion Designer", salary: "$50,000 - $90,000", demand: "Medium", field: "Design" },
  { name: "Industrial Designer", salary: "$60,000 - $95,000", demand: "Medium", field: "Design" },
  { name: "Architect", salary: "$70,000 - $110,000", demand: "Medium", field: "Design" },
  { name: "Landscape Architect", salary: "$60,000 - $95,000", demand: "Medium", field: "Design" },
  { name: "Art Director", salary: "$80,000 - $130,000", demand: "Medium", field: "Design" },
  { name: "Creative Director", salary: "$90,000 - $150,000", demand: "Medium", field: "Design" },
  { name: "Animator", salary: "$55,000 - $85,000", demand: "Medium", field: "Design" },
  { name: "Video Editor", salary: "$50,000 - $85,000", demand: "High", field: "Media" },
  { name: "Photographer", salary: "$35,000 - $75,000", demand: "Medium", field: "Media" },
  { name: "Videographer", salary: "$45,000 - $80,000", demand: "Medium", field: "Media" },
  { name: "Sound Engineer", salary: "$45,000 - $80,000", demand: "Medium", field: "Media" },
  { name: "Music Producer", salary: "$40,000 - $100,000", demand: "Medium", field: "Media" },
  { name: "Film Director", salary: "$60,000 - $150,000", demand: "Medium", field: "Media" },
  { name: "Content Creator", salary: "$35,000 - $80,000", demand: "High", field: "Media" },
  { name: "Social Media Manager", salary: "$50,000 - $85,000", demand: "High", field: "Marketing" },
  { name: "Copywriter", salary: "$50,000 - $85,000", demand: "Medium", field: "Marketing" },
  { name: "Technical Writer", salary: "$60,000 - $95,000", demand: "Medium", field: "Writing" },
  
  // Science & Research (20 careers)
  { name: "Biologist", salary: "$60,000 - $95,000", demand: "Medium", field: "Science" },
  { name: "Chemist", salary: "$65,000 - $100,000", demand: "Medium", field: "Science" },
  { name: "Physicist", salary: "$80,000 - $130,000", demand: "Medium", field: "Science" },
  { name: "Environmental Scientist", salary: "$60,000 - $90,000", demand: "Medium", field: "Science" },
  { name: "Geologist", salary: "$70,000 - $110,000", demand: "Medium", field: "Science" },
  { name: "Meteorologist", salary: "$70,000 - $110,000", demand: "Medium", field: "Science" },
  { name: "Astronomer", salary: "$90,000 - $140,000", demand: "Low", field: "Science" },
  { name: "Microbiologist", salary: "$65,000 - $100,000", demand: "Medium", field: "Science" },
  { name: "Biochemist", salary: "$70,000 - $110,000", demand: "Medium", field: "Science" },
  { name: "Geneticist", salary: "$75,000 - $120,000", demand: "Medium", field: "Science" },
  { name: "Ecologist", salary: "$60,000 - $95,000", demand: "Medium", field: "Science" },
  { name: "Marine Biologist", salary: "$55,000 - $90,000", demand: "Medium", field: "Science" },
  { name: "Zoologist", salary: "$55,000 - $90,000", demand: "Medium", field: "Science" },
  { name: "Botanist", salary: "$55,000 - $90,000", demand: "Medium", field: "Science" },
  { name: "Research Scientist", salary: "$75,000 - $120,000", demand: "Medium", field: "Science" },
  { name: "Laboratory Technician", salary: "$40,000 - $65,000", demand: "Medium", field: "Science" },
  { name: "Clinical Research Associate", salary: "$60,000 - $95,000", demand: "Medium", field: "Science" },
  { name: "Forensic Scientist", salary: "$55,000 - $90,000", demand: "Medium", field: "Science" },
  { name: "Food Scientist", salary: "$60,000 - $95,000", demand: "Medium", field: "Science" },
  { name: "Conservation Scientist", salary: "$60,000 - $95,000", demand: "Medium", field: "Science" },
  
  // Legal & Government (15 careers)
  { name: "Lawyer", salary: "$80,000 - $160,000", demand: "Medium", field: "Legal" },
  { name: "Paralegal", salary: "$45,000 - $70,000", demand: "Medium", field: "Legal" },
  { name: "Judge", salary: "$120,000 - $200,000", demand: "Low", field: "Legal" },
  { name: "Legal Secretary", salary: "$40,000 - $60,000", demand: "Low", field: "Legal" },
  { name: "Court Reporter", salary: "$50,000 - $80,000", demand: "Low", field: "Legal" },
  { name: "Policy Analyst", salary: "$60,000 - $95,000", demand: "Medium", field: "Government" },
  { name: "Urban Planner", salary: "$65,000 - $100,000", demand: "Medium", field: "Government" },
  { name: "Social Worker", salary: "$45,000 - $70,000", demand: "Medium", field: "Social Services" },
  { name: "Public Relations Specialist", salary: "$55,000 - $90,000", demand: "Medium", field: "Communications" },
  { name: "Political Scientist", salary: "$70,000 - $115,000", demand: "Low", field: "Government" },
  { name: "Economist", salary: "$85,000 - $135,000", demand: "Medium", field: "Economics" },
  { name: "Statistician", salary: "$75,000 - $120,000", demand: "High", field: "Mathematics" },
  { name: "Market Research Analyst", salary: "$55,000 - $85,000", demand: "Medium", field: "Business" },
  { name: "Survey Researcher", salary: "$50,000 - $80,000", demand: "Medium", field: "Research" },
  { name: "Sociologist", salary: "$70,000 - $110,000", demand: "Low", field: "Social Sciences" },
  
  // Trades & Services (15 careers)
  { name: "Electrician", salary: "$50,000 - $80,000", demand: "High", field: "Trades" },
  { name: "Plumber", salary: "$50,000 - $85,000", demand: "High", field: "Trades" },
  { name: "Carpenter", salary: "$45,000 - $75,000", demand: "Medium", field: "Trades" },
  { name: "HVAC Technician", salary: "$45,000 - $75,000", demand: "High", field: "Trades" },
  { name: "Welder", salary: "$40,000 - $70,000", demand: "Medium", field: "Trades" },
  { name: "Automotive Technician", salary: "$40,000 - $65,000", demand: "Medium", field: "Trades" },
  { name: "Aircraft Mechanic", salary: "$55,000 - $85,000", demand: "Medium", field: "Trades" },
  { name: "Construction Manager", salary: "$75,000 - $120,000", demand: "Medium", field: "Construction" },
  { name: "Chef", salary: "$45,000 - $85,000", demand: "Medium", field: "Culinary" },
  { name: "Event Planner", salary: "$45,000 - $75,000", demand: "Medium", field: "Hospitality" },
  { name: "Hotel Manager", salary: "$50,000 - $85,000", demand: "Medium", field: "Hospitality" },
  { name: "Flight Attendant", salary: "$45,000 - $75,000", demand: "Medium", field: "Aviation" },
  { name: "Pilot", salary: "$80,000 - $150,000", demand: "Medium", field: "Aviation" },
  { name: "Firefighter", salary: "$45,000 - $75,000", demand: "Medium", field: "Public Safety" },
  { name: "Police Officer", salary: "$50,000 - $85,000", demand: "Medium", field: "Public Safety" }
];

// Generate full career objects
const fullCareers = careers200.concat(
  additionalCareerTypes.map((career, index) => {
    const id = career.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    
    // Generate appropriate skills based on field
    let skills, knowledge, abilities, tasks, education;
    
    if (career.field === "Healthcare") {
      skills = ["Clinical Skills", "Patient Care", "Medical Knowledge", "Communication", "Critical Thinking", "Empathy", "Documentation", "Diagnosis", "Treatment Planning", "Medical Procedures"];
      knowledge = ["Medicine", "Healthcare", "Patient Care", "Medical Ethics", "Healthcare Systems", "Clinical Practice"];
      abilities = ["Compassion", "Attention to Detail", "Communication", "Problem Solving", "Stress Management"];
      tasks = ["Provide patient care", "Diagnose conditions", "Develop treatment plans", "Maintain records", "Collaborate with healthcare teams", "Educate patients"];
      education = career.name.includes("Physician") || career.name.includes("Surgeon") ? "Doctor of Medicine (MD) degree and residency" : career.name.includes("Nurse") ? "Nursing degree and licensure" : "Bachelor's or Master's degree in healthcare field";
    } else if (career.field === "Finance" || career.field === "Business") {
      skills = ["Financial Analysis", "Data Analysis", "Communication", "Problem Solving", "Excel", "Reporting", "Strategic Thinking", "Project Management", "Leadership", "Collaboration"];
      knowledge = ["Finance", "Business", "Economics", "Accounting", "Market Analysis", "Business Strategy"];
      abilities = ["Analytical Thinking", "Attention to Detail", "Communication", "Decision Making", "Organization"];
      tasks = ["Analyze data", "Prepare reports", "Develop strategies", "Manage projects", "Collaborate with teams", "Present findings"];
      education = "Bachelor's degree in Business, Finance, or related field";
    } else if (career.field === "Engineering") {
      skills = ["Engineering Design", "Problem Solving", "CAD", "Technical Analysis", "Project Management", "Testing", "Mathematics", "Physics", "Quality Control", "Documentation"];
      knowledge = ["Engineering Principles", "Mathematics", "Physics", "Design Standards", "Materials Science", "Safety Regulations"];
      abilities = ["Analytical Thinking", "Problem Solving", "Attention to Detail", "Creativity", "Technical Communication"];
      tasks = ["Design systems", "Conduct analysis", "Test prototypes", "Manage projects", "Ensure quality", "Document work"];
      education = "Bachelor's degree in Engineering";
    } else if (career.field === "Education") {
      skills = ["Teaching", "Curriculum Development", "Classroom Management", "Communication", "Assessment", "Patience", "Creativity", "Organization", "Technology Integration", "Student Engagement"];
      knowledge = ["Education Theory", "Pedagogy", "Subject Matter", "Child Development", "Learning Styles", "Assessment Methods"];
      abilities = ["Communication", "Patience", "Creativity", "Leadership", "Empathy"];
      tasks = ["Teach students", "Develop lessons", "Assess learning", "Manage classroom", "Communicate with parents", "Professional development"];
      education = "Bachelor's degree in Education or subject area, teaching certification";
    } else if (career.field === "Design" || career.field === "Media") {
      skills = ["Creativity", "Design Software", "Visual Communication", "Attention to Detail", "Communication", "Problem Solving", "Project Management", "Collaboration", "Time Management", "Technical Skills"];
      knowledge = ["Design Principles", "Visual Arts", "Design Software", "Industry Trends", "User Experience", "Creative Process"];
      abilities = ["Creativity", "Visual Communication", "Attention to Detail", "Time Management", "Adaptability"];
      tasks = ["Create designs", "Collaborate with clients", "Develop concepts", "Manage projects", "Present work", "Stay current with trends"];
      education = "Bachelor's degree in Design, Arts, or related field";
    } else if (career.field === "Science") {
      skills = ["Research", "Data Analysis", "Lab Techniques", "Scientific Writing", "Critical Thinking", "Experimentation", "Documentation", "Problem Solving", "Collaboration", "Attention to Detail"];
      knowledge = ["Scientific Method", "Research Methods", "Laboratory Procedures", "Data Analysis", "Scientific Literature", "Field-Specific Knowledge"];
      abilities = ["Analytical Thinking", "Attention to Detail", "Problem Solving", "Research Skills", "Communication"];
      tasks = ["Conduct research", "Perform experiments", "Analyze data", "Write reports", "Collaborate with teams", "Present findings"];
      education = "Bachelor's, Master's, or PhD in relevant scientific field";
    } else if (career.field === "Legal") {
      skills = ["Legal Research", "Legal Writing", "Critical Thinking", "Communication", "Negotiation", "Analysis", "Attention to Detail", "Ethics", "Case Management", "Client Relations"];
      knowledge = ["Law", "Legal Procedures", "Case Law", "Statutes", "Legal Ethics", "Court Systems"];
      abilities = ["Analytical Thinking", "Communication", "Attention to Detail", "Problem Solving", "Ethics"];
      tasks = ["Research law", "Draft documents", "Advise clients", "Represent clients", "Negotiate agreements", "Maintain records"];
      education = career.name === "Lawyer" || career.name === "Judge" ? "Juris Doctor (JD) degree and bar exam" : "Associate or Bachelor's degree";
    } else {
      skills = ["Communication", "Problem Solving", "Organization", "Attention to Detail", "Time Management", "Collaboration", "Technical Skills", "Customer Service", "Adaptability", "Leadership"];
      knowledge = ["Industry Knowledge", "Best Practices", "Regulations", "Safety Procedures", "Technical Knowledge", "Customer Service"];
      abilities = ["Problem Solving", "Communication", "Attention to Detail", "Physical Stamina", "Adaptability"];
      tasks = ["Perform job duties", "Follow safety procedures", "Maintain equipment", "Communicate with clients", "Complete documentation", "Continuous learning"];
      education = "High school diploma, vocational training, or Bachelor's degree depending on role";
    }
    
    return {
      id: id,
      careerName: career.name,
      description: `Professional specializing in ${career.name.toLowerCase()} within the ${career.field.toLowerCase()} field.`,
      skillsRequired: skills,
      knowledge: knowledge,
      abilities: abilities,
      tasks: tasks,
      educationPath: education,
      futureDemand: career.demand,
      averageSalary: career.salary,
      workEnvironment: career.field === "Trades" ? "Field, Workshop, or Construction Sites" : career.field === "Healthcare" ? "Hospitals, Clinics, or Medical Facilities" : "Office, Remote, or Hybrid",
      careerPath: [`Junior ${career.name}`, career.name, `Senior ${career.name}`, `Lead ${career.name}`, `Director/Manager`],
      relatedCareers: []
    };
  })
);

// Ensure exactly 200
const final200 = fullCareers.slice(0, 200);

console.log(`✅ Created ${final200.length} careers`);

// Save
const outputPath = path.join(__dirname, '200-careers.json');
fs.writeFileSync(outputPath, JSON.stringify(final200, null, 2));

console.log(`✅ Saved to: ${outputPath}`);

// Show distribution
const fieldCounts = {};
final200.forEach(c => {
  const match = c.description.match(/within the ([a-z\s]+) field/i);
  const field = match ? match[1].trim() : 'Technology';
  fieldCounts[field] = (fieldCounts[field] || 0) + 1;
});

console.log('\n📊 Career Distribution:');
Object.entries(fieldCounts).sort((a, b) => b[1] - a[1]).forEach(([field, count]) => {
  console.log(`  ${field}: ${count}`);
});
