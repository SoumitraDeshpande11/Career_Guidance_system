#!/usr/bin/env python3
"""
Enhance careers database with specific, granular skills for better matching.
"""

import json

# Skill enhancement mappings - add specific tools/technologies to generic skills
SKILL_ENHANCEMENTS = {
    "Software Engineer": [
        "Python", "JavaScript", "Java", "C++", "Git", "GitHub", "Docker", "Kubernetes",
        "REST API", "GraphQL", "Microservices", "Agile", "Scrum", "JIRA", "CI/CD",
        "Unit Testing", "Code Review", "Object-Oriented Programming", "Linux", "AWS"
    ],
    "Data Scientist": [
        "Python", "R", "SQL", "Pandas", "NumPy", "Scikit-learn", "TensorFlow", "PyTorch",
        "Jupyter", "Tableau", "Power BI", "Excel", "Statistics", "Machine Learning",
        "Deep Learning", "Data Visualization", "A/B Testing", "Spark", "Hadoop", "Git"
    ],
    "UX/UI Designer": [
        "Figma", "Adobe XD", "Sketch", "Photoshop", "Illustrator", "InVision",
        "HTML", "CSS", "JavaScript", "Wireframing", "Prototyping", "User Research",
        "Usability Testing", "Design Systems", "Responsive Design", "Accessibility",
        "User Personas", "Journey Mapping", "Information Architecture", "Visual Design"
    ],
    "Cybersecurity Analyst": [
        "Python", "Linux", "Network Security", "Firewalls", "IDS/IPS", "SIEM",
        "Penetration Testing", "Wireshark", "Nmap", "Metasploit", "Kali Linux",
        "Security Auditing", "Incident Response", "Threat Intelligence", "Encryption",
        "Vulnerability Assessment", "Security Compliance", "ISO 27001", "NIST", "Risk Management"
    ],
    "Product Manager": [
        "Product Strategy", "Roadmapping", "JIRA", "Confluence", "Agile", "Scrum",
        "User Stories", "A/B Testing", "Analytics", "Google Analytics", "Mixpanel",
        "SQL", "Excel", "Presentation", "Stakeholder Management", "Market Research",
        "Competitive Analysis", "Product Launch", "Feature Prioritization", "User Research"
    ],
    "Digital Marketing Specialist": [
        "Google Analytics", "Google Ads", "Facebook Ads", "SEO", "SEM", "Content Marketing",
        "Email Marketing", "Social Media", "Mailchimp", "HubSpot", "WordPress", "Hootsuite",
        "Canva", "Photoshop", "Copywriting", "A/B Testing", "Marketing Automation",
        "CRM", "Analytics", "Campaign Management"
    ],
    "Cloud Engineer": [
        "AWS", "Azure", "Google Cloud", "Terraform", "Ansible", "Docker", "Kubernetes",
        "Linux", "Python", "Bash", "CI/CD", "Jenkins", "GitLab", "Networking",
        "Security", "Monitoring", "CloudFormation", "Lambda", "EC2", "S3"
    ],
    "Financial Analyst": [
        "Excel", "Financial Modeling", "SQL", "Python", "R", "Bloomberg Terminal",
        "Tableau", "Power BI", "Valuation", "DCF", "Financial Statements", "Budgeting",
        "Forecasting", "Risk Analysis", "Investment Analysis", "Accounting", "PowerPoint",
        "Data Analysis", "VBA", "Financial Reporting"
    ],
    "Web Developer": [
        "HTML", "CSS", "JavaScript", "React", "Vue", "Angular", "Node.js", "Express",
        "MongoDB", "PostgreSQL", "MySQL", "Git", "GitHub", "REST API", "GraphQL",
        "Responsive Design", "TypeScript", "Webpack", "NPM", "Sass"
    ],
    "Machine Learning Engineer": [
        "Python", "TensorFlow", "PyTorch", "Scikit-learn", "Keras", "Pandas", "NumPy",
        "Deep Learning", "Neural Networks", "NLP", "Computer Vision", "MLOps", "Docker",
        "Kubernetes", "AWS", "Git", "SQL", "Spark", "Model Deployment", "Feature Engineering"
    ],
    "DevOps Engineer": [
        "Docker", "Kubernetes", "Jenkins", "GitLab CI", "Terraform", "Ansible", "AWS",
        "Azure", "Linux", "Bash", "Python", "Git", "CI/CD", "Monitoring", "Prometheus",
        "Grafana", "ELK Stack", "Nginx", "Apache", "Infrastructure as Code"
    ],
    "Mobile Developer": [
        "Swift", "Kotlin", "React Native", "Flutter", "iOS", "Android", "Xcode",
        "Android Studio", "Git", "REST API", "Firebase", "SQLite", "UI/UX Design",
        "App Store", "Google Play", "Mobile Testing", "Push Notifications", "Core Data",
        "Room Database", "Material Design"
    ],
    "Business Analyst": [
        "SQL", "Excel", "Tableau", "Power BI", "JIRA", "Confluence", "Requirements Gathering",
        "Process Modeling", "Data Analysis", "Business Intelligence", "Agile", "Scrum",
        "Stakeholder Management", "Documentation", "Visio", "PowerPoint", "User Stories",
        "Gap Analysis", "UAT", "Project Management"
    ],
    "Data Analyst": [
        "SQL", "Excel", "Python", "R", "Tableau", "Power BI", "Google Analytics",
        "Data Visualization", "Statistics", "Data Cleaning", "Pandas", "NumPy",
        "Pivot Tables", "Dashboard Design", "Reporting", "A/B Testing", "ETL",
        "Data Mining", "Looker", "Qlik"
    ],
    "Network Engineer": [
        "Cisco", "Routing", "Switching", "TCP/IP", "VPN", "Firewalls", "Network Security",
        "CCNA", "CCNP", "BGP", "OSPF", "VLAN", "DNS", "DHCP", "Load Balancing",
        "Network Monitoring", "Wireshark", "Network Troubleshooting", "SD-WAN", "QoS"
    ],
    "Database Administrator": [
        "SQL", "MySQL", "PostgreSQL", "Oracle", "MongoDB", "SQL Server", "Database Design",
        "Performance Tuning", "Backup and Recovery", "Replication", "High Availability",
        "Database Security", "Query Optimization", "Indexing", "ETL", "Data Modeling",
        "NoSQL", "Redis", "Cassandra", "Database Migration"
    ],
    "AI/ML Engineer": [
        "Python", "TensorFlow", "PyTorch", "Scikit-learn", "Keras", "Deep Learning",
        "Neural Networks", "NLP", "Computer Vision", "Reinforcement Learning", "MLOps",
        "Docker", "Kubernetes", "AWS", "Azure", "Git", "Jupyter", "Pandas", "NumPy", "Spark"
    ],
    "Full Stack Developer": [
        "JavaScript", "React", "Node.js", "Express", "MongoDB", "PostgreSQL", "HTML",
        "CSS", "TypeScript", "Git", "REST API", "GraphQL", "Docker", "AWS", "Redux",
        "Next.js", "Tailwind CSS", "Jest", "Testing", "CI/CD"
    ],
    "Content Writer": [
        "Copywriting", "SEO", "Content Strategy", "WordPress", "Google Docs", "Grammarly",
        "Research", "Editing", "Proofreading", "Storytelling", "Social Media", "Blog Writing",
        "Technical Writing", "Creative Writing", "Content Management", "AP Style", "MLA",
        "Keyword Research", "Content Marketing", "Email Writing"
    ],
    "Graphic Designer": [
        "Photoshop", "Illustrator", "InDesign", "Figma", "Canva", "CorelDRAW",
        "Typography", "Color Theory", "Layout Design", "Branding", "Logo Design",
        "Print Design", "Digital Design", "Adobe Creative Suite", "Sketch",
        "Brand Identity", "Visual Communication", "Design Principles", "Mockups", "Prototyping"
    ],
    "Project Manager": [
        "Project Management", "Agile", "Scrum", "JIRA", "MS Project", "Confluence",
        "Risk Management", "Budget Management", "Stakeholder Management", "Gantt Charts",
        "Resource Planning", "PMP", "Prince2", "Kanban", "Sprint Planning", "Team Leadership",
        "Communication", "Problem Solving", "Excel", "PowerPoint"
    ],
    "HR Manager": [
        "Recruitment", "HR Management", "Employee Relations", "Performance Management",
        "HRIS", "Workday", "BambooHR", "ATS", "Talent Acquisition", "Onboarding",
        "Training and Development", "Compensation", "Benefits Administration", "HR Compliance",
        "Labor Laws", "Conflict Resolution", "Employee Engagement", "HR Analytics", "Excel", "Communication"
    ],
    "Sales Manager": [
        "Sales Strategy", "CRM", "Salesforce", "HubSpot", "Lead Generation", "Pipeline Management",
        "Negotiation", "Closing", "Account Management", "Sales Forecasting", "Team Leadership",
        "Customer Relationship", "Presentation", "Excel", "Sales Analytics", "Cold Calling",
        "Prospecting", "Contract Negotiation", "Territory Management", "Revenue Growth"
    ],
    "Operations Manager": [
        "Operations Management", "Process Improvement", "Lean", "Six Sigma", "Supply Chain",
        "Inventory Management", "Quality Control", "Project Management", "Budget Management",
        "Team Leadership", "KPI Tracking", "Excel", "ERP Systems", "SAP", "Oracle",
        "Logistics", "Vendor Management", "Cost Reduction", "Efficiency Optimization", "Data Analysis"
    ],
    "Video Editor": [
        "Adobe Premiere Pro", "Final Cut Pro", "After Effects", "DaVinci Resolve", "Avid",
        "Video Editing", "Color Grading", "Audio Editing", "Motion Graphics", "Visual Effects",
        "Storytelling", "Cinematography", "Video Production", "Sound Design", "Transitions",
        "Compositing", "Rendering", "Video Compression", "YouTube", "Social Media Video"
    ],
    "Social Media Manager": [
        "Social Media Marketing", "Content Creation", "Facebook", "Instagram", "Twitter",
        "LinkedIn", "TikTok", "Hootsuite", "Buffer", "Canva", "Photoshop", "Analytics",
        "Community Management", "Social Media Strategy", "Copywriting", "Engagement",
        "Influencer Marketing", "Paid Social", "Content Calendar", "Brand Voice"
    ],
    "Blockchain Developer": [
        "Solidity", "Ethereum", "Smart Contracts", "Web3.js", "Blockchain", "Cryptocurrency",
        "DeFi", "NFT", "Truffle", "Hardhat", "JavaScript", "Node.js", "Cryptography",
        "Consensus Algorithms", "Distributed Systems", "Git", "React", "Testing",
        "Security", "Token Standards"
    ],
    "Game Developer": [
        "Unity", "Unreal Engine", "C#", "C++", "Game Design", "3D Modeling", "Animation",
        "Physics", "AI Programming", "Multiplayer", "Game Mechanics", "Level Design",
        "Shader Programming", "Version Control", "Git", "Debugging", "Optimization",
        "Mobile Games", "Console Games", "VR/AR"
    ],
    "SEO Specialist": [
        "SEO", "Google Analytics", "Google Search Console", "Keyword Research", "On-Page SEO",
        "Off-Page SEO", "Technical SEO", "Link Building", "Content Optimization", "SEMrush",
        "Ahrefs", "Moz", "Schema Markup", "Site Speed", "Mobile Optimization", "Analytics",
        "Reporting", "Competitor Analysis", "Local SEO", "WordPress"
    ],
    "QA Engineer": [
        "Manual Testing", "Automation Testing", "Selenium", "JIRA", "Test Cases", "Bug Tracking",
        "Regression Testing", "API Testing", "Postman", "Performance Testing", "Load Testing",
        "JMeter", "Cypress", "Jest", "Test Planning", "Quality Assurance", "Agile", "CI/CD",
        "Git", "SQL"
    ],
    "Systems Administrator": [
        "Linux", "Windows Server", "Active Directory", "PowerShell", "Bash", "Networking",
        "Virtualization", "VMware", "Hyper-V", "Backup and Recovery", "System Monitoring",
        "Security", "Troubleshooting", "DNS", "DHCP", "Firewall", "Patch Management",
        "Scripting", "Cloud", "AWS"
    ],
    "Technical Writer": [
        "Technical Writing", "Documentation", "API Documentation", "User Manuals", "Style Guides",
        "Markdown", "Confluence", "Git", "JIRA", "Editing", "Proofreading", "Information Architecture",
        "Content Management", "Screenshots", "Diagrams", "Visio", "Research", "Communication",
        "Software Documentation", "Release Notes"
    ],
    "Nurse Practitioner": [
        "Patient Care", "Diagnosis", "Treatment Planning", "Prescribing", "Physical Examination",
        "Medical Records", "EMR", "Epic", "Cerner", "Patient Education", "Clinical Skills",
        "Pharmacology", "Pathophysiology", "Health Assessment", "Primary Care", "Acute Care",
        "Chronic Disease Management", "Communication", "Critical Thinking", "Evidence-Based Practice"
    ],
    "Physician Assistant": [
        "Patient Care", "Diagnosis", "Treatment", "Physical Examination", "Medical Procedures",
        "EMR", "Epic", "Cerner", "Prescribing", "Patient Education", "Clinical Skills",
        "Anatomy", "Physiology", "Pharmacology", "Surgery Assistance", "Emergency Medicine",
        "Primary Care", "Communication", "Critical Thinking", "Medical Documentation"
    ],
    "Pharmacist": [
        "Pharmacy", "Medication Dispensing", "Drug Interactions", "Patient Counseling",
        "Prescription Verification", "Pharmacology", "Clinical Pharmacy", "Compounding",
        "Inventory Management", "Healthcare", "Patient Safety", "Drug Information",
        "Immunizations", "Pharmacy Software", "Communication", "Attention to Detail",
        "Regulatory Compliance", "Insurance", "Medication Therapy Management", "Clinical Guidelines"
    ],
    "Mechanical Engineer": [
        "CAD", "SolidWorks", "AutoCAD", "CATIA", "Mechanical Design", "3D Modeling",
        "FEA", "CFD", "Manufacturing", "Materials Science", "Thermodynamics", "Mechanics",
        "Product Design", "Prototyping", "Testing", "GD&T", "Engineering Drawing",
        "Project Management", "Problem Solving", "MATLAB"
    ],
    "Civil Engineer": [
        "AutoCAD", "Civil 3D", "Structural Analysis", "Construction Management", "Project Management",
        "Site Planning", "Surveying", "Geotechnical Engineering", "Hydraulics", "Transportation",
        "Building Codes", "Revit", "Engineering Design", "Cost Estimation", "Contract Management",
        "Safety", "Environmental Engineering", "Materials Testing", "Technical Drawing", "Communication"
    ],
    "Electrical Engineer": [
        "Circuit Design", "PCB Design", "Electrical Systems", "AutoCAD", "MATLAB", "Simulink",
        "Power Systems", "Control Systems", "Embedded Systems", "Microcontrollers", "Arduino",
        "PLC Programming", "Testing", "Troubleshooting", "Schematics", "Signal Processing",
        "Electronics", "Power Electronics", "Instrumentation", "Project Management"
    ],
    "Biomedical Engineer": [
        "Medical Devices", "Biomechanics", "Biomaterials", "CAD", "SolidWorks", "MATLAB",
        "Medical Imaging", "Regulatory Compliance", "FDA", "ISO 13485", "Clinical Testing",
        "Product Development", "Prototyping", "Anatomy", "Physiology", "Data Analysis",
        "Research", "Problem Solving", "Technical Documentation", "Project Management"
    ],
    "Environmental Scientist": [
        "Environmental Science", "Data Analysis", "Field Research", "GIS", "ArcGIS", "QGIS",
        "Environmental Regulations", "EPA", "Sampling", "Water Quality", "Air Quality",
        "Soil Analysis", "Report Writing", "Environmental Impact Assessment", "Sustainability",
        "Ecology", "Chemistry", "Statistics", "Excel", "Communication"
    ],
    "Teacher": [
        "Lesson Planning", "Classroom Management", "Curriculum Development", "Assessment",
        "Student Engagement", "Differentiated Instruction", "Educational Technology", "Google Classroom",
        "Canvas", "Zoom", "PowerPoint", "Communication", "Patience", "Creativity", "Organization",
        "Subject Matter Expertise", "Grading", "Parent Communication", "Behavior Management", "Mentoring"
    ],
    "Lawyer": [
        "Legal Research", "Legal Writing", "Contract Law", "Litigation", "Negotiation",
        "Case Management", "Legal Analysis", "Court Procedures", "Client Communication",
        "Legal Documentation", "Westlaw", "LexisNexis", "Trial Preparation", "Deposition",
        "Legal Strategy", "Compliance", "Regulatory Law", "Critical Thinking", "Persuasion", "Ethics"
    ],
    "Psychologist": [
        "Psychology", "Clinical Assessment", "Therapy", "Counseling", "Cognitive Behavioral Therapy",
        "Psychotherapy", "Diagnosis", "Treatment Planning", "Patient Care", "Mental Health",
        "Research", "Data Analysis", "SPSS", "Psychological Testing", "Report Writing",
        "Communication", "Empathy", "Active Listening", "Ethics", "Crisis Intervention"
    ],
    "Real Estate Agent": [
        "Real Estate", "Sales", "Negotiation", "Market Analysis", "Property Valuation",
        "Client Relations", "MLS", "CRM", "Marketing", "Social Media", "Photography",
        "Staging", "Contract Management", "Closing", "Networking", "Communication",
        "Customer Service", "Lead Generation", "Property Showing", "Market Research"
    ],
    "Chef": [
        "Cooking", "Food Preparation", "Menu Planning", "Recipe Development", "Kitchen Management",
        "Food Safety", "HACCP", "Culinary Techniques", "Plating", "Inventory Management",
        "Cost Control", "Team Leadership", "Creativity", "Time Management", "Knife Skills",
        "Baking", "Grilling", "Sautéing", "Food Presentation", "Customer Service"
    ],
    "Event Planner": [
        "Event Planning", "Project Management", "Budget Management", "Vendor Management",
        "Negotiation", "Timeline Management", "Client Relations", "Marketing", "Social Media",
        "Event Design", "Logistics", "Problem Solving", "Communication", "Organization",
        "Creativity", "Contract Management", "Event Marketing", "Catering", "Venue Selection", "Excel"
    ],
    "Translator": [
        "Translation", "Bilingual", "Language Proficiency", "Localization", "Interpretation",
        "Cultural Awareness", "Proofreading", "Editing", "CAT Tools", "SDL Trados", "MemoQ",
        "Grammar", "Writing", "Research", "Subject Matter Expertise", "Communication",
        "Attention to Detail", "Time Management", "Terminology Management", "Quality Assurance"
    ],
    "Renewable Energy Engineer": [
        "Renewable Energy", "Solar Energy", "Wind Energy", "Energy Systems", "CAD", "AutoCAD",
        "PV Design", "Energy Modeling", "Project Management", "Electrical Systems", "Grid Integration",
        "Energy Storage", "Sustainability", "Environmental Impact", "Cost Analysis", "Regulations",
        "Technical Documentation", "Site Assessment", "Energy Efficiency", "MATLAB"
    ]
}

def enhance_careers(input_file, output_file):
    """Enhance careers with specific skills."""
    with open(input_file, 'r') as f:
        careers = json.load(f)
    
    enhanced_count = 0
    for career in careers:
        career_name = career.get('careerName', '')
        
        # Add specific skills if we have enhancements for this career
        if career_name in SKILL_ENHANCEMENTS:
            existing_skills = career.get('skillsRequired', [])
            enhanced_skills = SKILL_ENHANCEMENTS[career_name]
            
            # Combine and deduplicate (keep order, prefer enhanced skills)
            combined = []
            seen = set()
            
            # Add enhanced skills first
            for skill in enhanced_skills:
                skill_lower = skill.lower()
                if skill_lower not in seen:
                    combined.append(skill)
                    seen.add(skill_lower)
            
            # Add existing skills that aren't duplicates
            for skill in existing_skills:
                skill_lower = skill.lower()
                if skill_lower not in seen:
                    combined.append(skill)
                    seen.add(skill_lower)
            
            career['skillsRequired'] = combined
            enhanced_count += 1
            print(f"✅ Enhanced {career_name}: {len(combined)} skills")
    
    # Write enhanced data
    with open(output_file, 'w') as f:
        json.dump(careers, f, indent=2)
    
    print(f"\n🎉 Enhanced {enhanced_count}/{len(careers)} careers")
    print(f"📝 Saved to: {output_file}")

if __name__ == '__main__':
    enhance_careers('enhanced-careers.json', 'enhanced-careers-v2.json')
