const mongoose = require('mongoose');
const Career = require('../models/Career');
require('dotenv').config();

const sampleCareers = [
  {
    name: 'Software Engineer',
    category: 'technology',
    description: 'Design, develop, and maintain software applications and systems.',
    salary: { min: 400000, max: 2500000, currency: 'INR' },
    education: 'Bachelor\'s in Computer Science or related field',
    skills: ['Programming', 'Problem Solving', 'System Design', 'Testing', 'Version Control'],
    roadmap: [
      'Complete Bachelor\'s degree in Computer Science/IT',
      'Learn programming languages (Java, Python, C++)',
      'Build projects and contribute to open source',
      'Gain internship experience',
      'Apply for entry-level positions',
      'Continuously learn new technologies'
    ],
    recruiters: ['Google', 'Microsoft', 'Amazon', 'TCS', 'Infosys', 'Wipro'],
    demand: 'high',
    growth: 'fast'
  },
  {
    name: 'Data Scientist',
    category: 'technology',
    description: 'Analyze complex data to help organizations make informed decisions.',
    salary: { min: 600000, max: 3000000, currency: 'INR' },
    education: 'Bachelor\'s in Mathematics, Statistics, Computer Science, or related field',
    skills: ['Python/R', 'Machine Learning', 'Statistics', 'Data Visualization', 'SQL'],
    roadmap: [
      'Complete Bachelor\'s degree in relevant field',
      'Learn programming (Python/R) and statistics',
      'Master machine learning algorithms',
      'Work on data science projects',
      'Gain experience through internships',
      'Build a strong portfolio on GitHub'
    ],
    recruiters: ['Netflix', 'Uber', 'Flipkart', 'Amazon', 'Google', 'Facebook'],
    demand: 'high',
    growth: 'fast'
  },
  {
    name: 'Medical Doctor',
    category: 'healthcare',
    description: 'Diagnose and treat illnesses, injuries, and health conditions.',
    salary: { min: 800000, max: 5000000, currency: 'INR' },
    education: 'MBBS followed by specialization (MD/MS)',
    skills: ['Medical Knowledge', 'Patient Care', 'Communication', 'Decision Making', 'Empathy'],
    roadmap: [
      'Complete 12th with PCB (Physics, Chemistry, Biology)',
      'Clear NEET entrance exam',
      'Complete 5.5 years MBBS program',
      'Complete 1 year mandatory internship',
      'Choose specialization and complete MD/MS',
      'Obtain medical license and start practice'
    ],
    recruiters: ['AIIMS', 'Apollo Hospitals', 'Fortis Healthcare', 'Max Healthcare', 'Government Hospitals'],
    demand: 'high',
    growth: 'average'
  },
  {
    name: 'Teacher/Educator',
    category: 'education',
    description: 'Educate and guide students in academic and personal development.',
    salary: { min: 300000, max: 1200000, currency: 'INR' },
    education: 'Bachelor\'s degree with B.Ed qualification',
    skills: ['Subject Knowledge', 'Communication', 'Patience', 'Creativity', 'Classroom Management'],
    roadmap: [
      'Complete Bachelor\'s degree in relevant subject',
      'Complete B.Ed (Bachelor of Education) program',
      'Clear TET (Teacher Eligibility Test)',
      'Apply for teaching positions in schools',
      'Gain experience and pursue higher qualifications',
      'Consider specialization or administrative roles'
    ],
    recruiters: ['Government Schools', 'Private Schools', 'International Schools', 'Coaching Institutes'],
    demand: 'medium',
    growth: 'average'
  },
  {
    name: 'Business Analyst',
    category: 'business',
    description: 'Analyze business processes and recommend improvements.',
    salary: { min: 500000, max: 2200000, currency: 'INR' },
    education: 'Bachelor\'s degree in Business, Economics, or related field',
    skills: ['Data Analysis', 'Communication', 'Problem Solving', 'Project Management', 'SQL'],
    roadmap: [
      'Complete Bachelor\'s degree in relevant field',
      'Learn data analysis tools and techniques',
      'Gain experience in business processes',
      'Develop communication and presentation skills',
      'Apply for entry-level analyst positions',
      'Pursue advanced certifications'
    ],
    recruiters: ['McKinsey', 'Deloitte', 'KPMG', 'Accenture', 'IBM', 'TCS'],
    demand: 'high',
    growth: 'fast'
  },
  {
    name: 'Web Developer',
    category: 'technology',
    description: 'Create and maintain websites and web applications.',
    salary: { min: 300000, max: 1500000, currency: 'INR' },
    education: 'Bachelor\'s in Computer Science or related field',
    skills: ['HTML/CSS', 'JavaScript', 'React', 'Node.js', 'Responsive Design'],
    roadmap: [
      'Learn frontend technologies (HTML, CSS, JavaScript)',
      'Master a frontend framework (React, Angular, Vue)',
      'Learn backend development',
      'Build portfolio projects',
      'Apply for internships/junior positions',
      'Specialize in full-stack development'
    ],
    recruiters: ['Startups', 'IT Companies', 'Digital Agencies', 'E-commerce Companies'],
    demand: 'high',
    growth: 'fast'
  },
  {
    name: 'Mobile App Developer',
    category: 'technology',
    description: 'Develop applications for mobile devices.',
    salary: { min: 400000, max: 2000000, currency: 'INR' },
    education: 'Bachelor\'s in Computer Science or related field',
    skills: ['Java/Kotlin', 'Swift', 'React Native', 'Flutter', 'Mobile UI/UX'],
    roadmap: [
      'Learn programming fundamentals',
      'Choose platform (Android/iOS/Cross-platform)',
      'Master mobile development framework',
      'Build and publish apps',
      'Gain experience through projects',
      'Stay updated with mobile trends'
    ],
    recruiters: ['Google', 'Apple', 'Startups', 'IT Companies'],
    demand: 'high',
    growth: 'fast'
  },
  {
    name: 'Cybersecurity Analyst',
    category: 'technology',
    description: 'Protect organizations from cyber threats and attacks.',
    salary: { min: 600000, max: 3000000, currency: 'INR' },
    education: 'Bachelor\'s in Computer Science, IT, or Cybersecurity',
    skills: ['Network Security', 'Ethical Hacking', 'Risk Assessment', 'Incident Response', 'Cryptography'],
    roadmap: [
      'Complete degree in relevant field',
      'Learn cybersecurity fundamentals',
      'Obtain certifications (CEH, CISSP)',
      'Gain practical experience',
      'Specialize in specific security domain',
      'Pursue advanced roles'
    ],
    recruiters: ['Banks', 'Government Agencies', 'IT Companies', 'Consulting Firms'],
    demand: 'very high',  // Changed to valid enum value
    growth: 'very fast'   // Changed to valid enum value
  },
  {
    name: 'AI/Machine Learning Engineer',
    category: 'technology',
    description: 'Develop artificial intelligence systems and machine learning models.',
    salary: { min: 800000, max: 4000000, currency: 'INR' },
    education: 'Bachelor\'s/Master\'s in Computer Science, Mathematics, or related field',
    skills: ['Python', 'TensorFlow', 'PyTorch', 'Deep Learning', 'Neural Networks'],
    roadmap: [
      'Strong foundation in mathematics and programming',
      'Learn machine learning algorithms',
      'Master deep learning frameworks',
      'Work on real-world projects',
      'Pursue higher education/research',
      'Stay updated with AI advancements'
    ],
    recruiters: ['Google', 'Microsoft', 'Research Labs', 'AI Startups'],
    demand: 'very high',  // Changed to valid enum value
    growth: 'very fast'   // Changed to valid enum value
  },
  {
    name: 'Cloud Architect',
    category: 'technology',
    description: 'Design and manage cloud computing strategies.',
    salary: { min: 1000000, max: 3500000, currency: 'INR' },
    education: 'Bachelor\'s in Computer Science or related field',
    skills: ['AWS/Azure/GCP', 'Cloud Security', 'DevOps', 'Containerization', 'Infrastructure'],
    roadmap: [
      'Learn cloud computing fundamentals',
      'Get cloud certifications',
      'Gain hands-on experience',
      'Specialize in specific cloud platform',
      'Lead cloud migration projects',
      'Architect complex cloud solutions'
    ],
    recruiters: ['Amazon Web Services', 'Microsoft Azure', 'Google Cloud', 'Large Enterprises'],
    demand: 'high',
    growth: 'fast'
  },
  {
    name: 'Digital Marketing Manager',
    category: 'business',
    description: 'Develop and implement online marketing strategies.',
    salary: { min: 400000, max: 2000000, currency: 'INR' },
    education: 'Bachelor\'s in Marketing, Business, or related field',
    skills: ['SEO/SEM', 'Social Media Marketing', 'Content Strategy', 'Analytics', 'Campaign Management'],
    roadmap: [
      'Learn digital marketing fundamentals',
      'Gain experience with marketing tools',
      'Develop specialization areas',
      'Build successful campaigns',
      'Lead marketing teams',
      'Stay updated with digital trends'
    ],
    recruiters: ['Marketing Agencies', 'E-commerce Companies', 'Startups', 'Large Corporations'],
    demand: 'high',
    growth: 'fast'
  },
  {
    name: 'Financial Analyst',
    category: 'finance',
    description: 'Analyze financial data and provide investment recommendations.',
    salary: { min: 500000, max: 2500000, currency: 'INR' },
    education: 'Bachelor\'s in Finance, Economics, or MBA',
    skills: ['Financial Modeling', 'Data Analysis', 'Excel', 'Accounting', 'Risk Assessment'],
    roadmap: [
      'Complete finance/economics degree',
      'Learn financial analysis techniques',
      'Get relevant certifications (CFA)',
      'Gain industry experience',
      'Specialize in specific sector',
      'Advance to senior roles'
    ],
    recruiters: ['Banks', 'Investment Firms', 'Consulting Companies', 'Corporations'],
    demand: 'high',
    growth: 'average'
  },
  {
    name: 'Human Resources Manager',
    category: 'business',
    description: 'Manage recruitment, employee relations, and organizational development.',
    salary: { min: 400000, max: 1800000, currency: 'INR' },
    education: 'Bachelor\'s in HR, Psychology, or Business Administration',
    skills: ['Recruitment', 'Employee Relations', 'HR Policies', 'Training & Development', 'Conflict Resolution'],
    roadmap: [
      'Complete HR or business degree',
      'Gain entry-level HR experience',
      'Develop specialization area',
      'Get HR certifications',
      'Move into management roles',
      'Lead HR strategy'
    ],
    recruiters: ['All Industries', 'HR Consulting Firms', 'Large Organizations'],
    demand: 'medium',
    growth: 'average'
  },
  {
    name: 'Civil Engineer',
    category: 'engineering',
    description: 'Design and supervise construction projects.',
    salary: { min: 300000, max: 1500000, currency: 'INR' },
    education: 'Bachelor\'s in Civil Engineering',
    skills: ['Structural Design', 'Project Management', 'AutoCAD', 'Construction Methods', 'Site Supervision'],
    roadmap: [
      'Complete civil engineering degree',
      'Gain site experience',
      'Get professional license',
      'Specialize in specific area',
      'Lead large projects',
      'Move into consultancy'
    ],
    recruiters: ['Construction Companies', 'Government Agencies', 'Infrastructure Firms'],
    demand: 'medium',
    growth: 'average'
  },
  {
    name: 'Mechanical Engineer',
    category: 'engineering',
    description: 'Design and develop mechanical systems and products.',
    salary: { min: 350000, max: 1800000, currency: 'INR' },
    education: 'Bachelor\'s in Mechanical Engineering',
    skills: ['CAD/CAM', 'Thermodynamics', 'Machine Design', 'Manufacturing', 'Project Management'],
    roadmap: [
      'Complete mechanical engineering degree',
      'Gain industry experience',
      'Specialize in specific domain',
      'Get professional certifications',
      'Lead engineering projects',
      'Move into R&D or management'
    ],
    recruiters: ['Manufacturing Companies', 'Automotive Industry', 'Aerospace Companies'],
    demand: 'medium',
    growth: 'average'
  },
  {
    name: 'Electrical Engineer',
    category: 'engineering',
    description: 'Design and develop electrical systems and equipment.',
    salary: { min: 350000, max: 2000000, currency: 'INR' },
    education: 'Bachelor\'s in Electrical Engineering',
    skills: ['Circuit Design', 'Power Systems', 'Electronics', 'Control Systems', 'Project Management'],
    roadmap: [
      'Complete electrical engineering degree',
      'Gain practical experience',
      'Specialize in power/electronics',
      'Get professional license',
      'Lead engineering projects',
      'Move into specialized roles'
    ],
    recruiters: ['Power Companies', 'Electronics Firms', 'Manufacturing Companies'],
    demand: 'medium',
    growth: 'average'
  },
  {
    name: 'Graphic Designer',
    category: 'arts',
    description: 'Create visual concepts to communicate ideas.',
    salary: { min: 250000, max: 1200000, currency: 'INR' },
    education: 'Bachelor\'s in Design, Fine Arts, or related field',
    skills: ['Adobe Creative Suite', 'Typography', 'Layout Design', 'Branding', 'UI/UX Basics'],
    roadmap: [
      'Learn design fundamentals',
      'Master design software',
      'Build strong portfolio',
      'Gain industry experience',
      'Specialize in specific area',
      'Lead design teams'
    ],
    recruiters: ['Design Agencies', 'Advertising Firms', 'Publishing Houses', 'Tech Companies'],
    demand: 'medium',
    growth: 'average'
  },
  {
    name: 'Content Writer',
    category: 'arts',
    description: 'Create written content for various media platforms.',
    salary: { min: 200000, max: 800000, currency: 'INR' },
    education: 'Bachelor\'s in English, Journalism, or related field',
    skills: ['Writing', 'Research', 'SEO', 'Editing', 'Content Strategy'],
    roadmap: [
      'Develop strong writing skills',
      'Learn different writing styles',
      'Build writing portfolio',
      'Gain industry experience',
      'Specialize in niche areas',
      'Move into editorial roles'
    ],
    recruiters: ['Media Houses', 'Marketing Agencies', 'Tech Companies', 'Publishers'],
    demand: 'medium',
    growth: 'average'
  },
  {
    name: 'Lawyer',
    category: 'law',
    description: 'Provide legal advice and represent clients in legal matters.',
    salary: { min: 300000, max: 3000000, currency: 'INR' },
    education: 'LLB degree followed by bar exam',
    skills: ['Legal Research', 'Case Analysis', 'Argumentation', 'Document Drafting', 'Client Counseling'],
    roadmap: [
      'Complete law degree (LLB)',
      'Clear bar exam',
      'Gain practical experience',
      'Specialize in specific law area',
      'Build client base',
      'Establish practice or partnership'
    ],
    recruiters: ['Law Firms', 'Corporate Legal Departments', 'Government', 'Judiciary'],
    demand: 'medium',
    growth: 'average'
  },
  {
    name: 'Architect',
    category: 'arts',
    description: 'Design buildings and oversee construction projects.',
    salary: { min: 400000, max: 2000000, currency: 'INR' },
    education: 'Bachelor\'s in Architecture followed by license',
    skills: ['Architectural Design', 'AutoCAD', 'Building Codes', 'Project Management', '3D Modeling'],
    roadmap: [
      'Complete architecture degree',
      'Gain internship experience',
      'Get architectural license',
      'Build portfolio',
      'Establish practice',
      'Lead large projects'
    ],
    recruiters: ['Architecture Firms', 'Construction Companies', 'Real Estate Developers'],
    demand: 'medium',
    growth: 'average'
  },
  {
    name: 'Pharmacist',
    category: 'healthcare',
    description: 'Dispense medications and provide pharmaceutical care.',
    salary: { min: 300000, max: 1000000, currency: 'INR' },
    education: 'Bachelor\'s in Pharmacy (B.Pharm)',
    skills: ['Medication Knowledge', 'Patient Counseling', 'Inventory Management', 'Pharmaceutical Care', 'Drug Interactions'],
    roadmap: [
      'Complete pharmacy degree',
      'Get pharmacy license',
      'Gain hospital/retail experience',
      'Specialize in clinical pharmacy',
      'Pursue higher education',
      'Move into management or research'
    ],
    recruiters: ['Hospitals', 'Pharmacy Chains', 'Pharmaceutical Companies', 'Research Labs'],
    demand: 'high',
    growth: 'average'
  },
  {
    name: 'Nurse',
    category: 'healthcare',
    description: 'Provide patient care and support medical teams.',
    salary: { min: 250000, max: 800000, currency: 'INR' },
    education: 'Diploma or Bachelor\'s in Nursing',
    skills: ['Patient Care', 'Medical Procedures', 'Emergency Response', 'Patient Education', 'Team Collaboration'],
    roadmap: [
      'Complete nursing education',
      'Get nursing license',
      'Gain clinical experience',
      'Specialize in specific area',
      'Pursue advanced practice',
      'Move into nursing management'
    ],
    recruiters: ['Hospitals', 'Clinics', 'Nursing Homes', 'Community Health Centers'],
    demand: 'high',
    growth: 'fast'
  },
  {
    name: 'Research Scientist',
    category: 'science',
    description: 'Conduct scientific research and experiments.',
    salary: { min: 400000, max: 1800000, currency: 'INR' },
    education: 'Master\'s or PhD in relevant scientific field',
    skills: ['Research Methodology', 'Data Analysis', 'Laboratory Techniques', 'Scientific Writing', 'Experimental Design'],
    roadmap: [
      'Complete advanced degree',
      'Gain research experience',
      'Publish research papers',
      'Secure research funding',
      'Lead research projects',
      'Move into academic or industry research'
    ],
    recruiters: ['Research Institutes', 'Universities', 'Pharmaceutical Companies', 'Government Labs'],
    demand: 'medium',
    growth: 'average'
  },
  {
    name: 'Environmental Scientist',
    category: 'science',
    description: 'Study environmental problems and develop solutions.',
    salary: { min: 300000, max: 1200000, currency: 'INR' },
    education: 'Bachelor\'s/Master\'s in Environmental Science',
    skills: ['Environmental Assessment', 'Data Collection', 'Policy Analysis', 'Sustainability', 'Field Research'],
    roadmap: [
      'Complete environmental science degree',
      'Gain field experience',
      'Specialize in specific area',
      'Get relevant certifications',
      'Work on conservation projects',
      'Move into policy or consultancy'
    ],
    recruiters: ['Environmental Agencies', 'Consulting Firms', 'NGOs', 'Government Departments'],
    demand: 'medium',
    growth: 'fast'
  },
  {
    name: 'Social Worker',
    category: 'social',
    description: 'Help individuals and communities overcome challenges.',
    salary: { min: 200000, max: 800000, currency: 'INR' },
    education: 'Bachelor\'s/Master\'s in Social Work',
    skills: ['Counseling', 'Case Management', 'Community Outreach', 'Crisis Intervention', 'Advocacy'],
    roadmap: [
      'Complete social work education',
      'Gain field experience',
      'Get social work license',
      'Specialize in specific area',
      'Lead community programs',
      'Move into policy or administration'
    ],
    recruiters: ['NGOs', 'Government Agencies', 'Hospitals', 'Schools', 'Community Centers'],
    demand: 'medium',
    growth: 'average'
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/careercompass');
    console.log('Connected to MongoDB');

    // Clear existing data
    await Career.deleteMany({});
    console.log('Cleared existing careers');

    // Insert sample data
    await Career.insertMany(sampleCareers);
    console.log('Sample careers added successfully');

    console.log('\n🎉 Database seeded successfully!');
    console.log('📊 Total careers added:', sampleCareers.length);
    console.log('\n📈 Career Categories:');
    
    // Show category breakdown
    const categories = {};
    sampleCareers.forEach(career => {
      categories[career.category] = (categories[career.category] || 0) + 1;
    });
    
    Object.entries(categories).forEach(([category, count]) => {
      console.log(`   ${category}: ${count} careers`);
    });

    console.log('\n💡 Next steps:');
    console.log('   1. Your backend should be running on http://localhost:5000');
    console.log('   2. Open your HTML file in a browser');
    console.log('   3. Test registration, login, and career browsing');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();