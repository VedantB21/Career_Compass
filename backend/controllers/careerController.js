const Career = require('../models/Career');

// Get all careers with pagination and filtering
exports.getCareers = async (req, res) => {
  try {
    const { page = 1, limit = 10, category, search, salaryRange } = req.query;
    
    let query = {};
    
    // Category filter
    if (category) {
      query.category = category;
    }
    
    // Search filter
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { skills: { $in: [new RegExp(search, 'i')] } }
      ];
    }
    
    // Salary range filter
    if (salaryRange) {
      const ranges = {
        '0-3': { min: 0, max: 300000 },
        '3-6': { min: 300000, max: 600000 },
        '6-12': { min: 600000, max: 1200000 },
        '12-25': { min: 1200000, max: 2500000 },
        '25+': { min: 2500000, max: 10000000 }
      };
      
      if (ranges[salaryRange]) {
        query['salary.min'] = { $gte: ranges[salaryRange].min };
        query['salary.max'] = { $lte: ranges[salaryRange].max };
      }
    }

    const careers = await Career.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ name: 1 });

    const total = await Career.countDocuments(query);

    res.json({
      careers,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get single career
exports.getCareer = async (req, res) => {
  try {
    const career = await Career.findById(req.params.id);
    
    if (!career) {
      return res.status(404).json({ message: 'Career not found' });
    }

    res.json(career);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get careers by category
exports.getCareersByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const careers = await Career.find({ category }).sort({ name: 1 });
    res.json(careers);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Seed database with sample careers
exports.seedCareers = async (req, res) => {
  try {
    const sampleCareers = [
      {
        name: 'Software Engineer',
        category: 'technology',
        description: 'Design, develop, and maintain software applications and systems.',
        salary: { min: 400000, max: 2500000 },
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
        salary: { min: 600000, max: 3000000 },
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
      }
    ];

    await Career.deleteMany({});
    await Career.insertMany(sampleCareers);

    res.json({ message: 'Sample careers added successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};const API_BASE_URL = 'http://localhost:5003/api';