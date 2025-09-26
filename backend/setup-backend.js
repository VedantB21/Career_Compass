const fs = require('fs');
const path = require('path');

const files = {
  'server.js': `const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
require('dotenv').config();

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/quizzes', require('./routes/quizzes'));
app.use('/api/careers', require('./routes/careers'));

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Career Compass API is running!' });
});

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is healthy' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(\`Server is running on port \${PORT}\`);
  console.log(\`Health check: http://localhost:\${PORT}/api/health\`);
});`,

  '.env': `NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/careercompass
JWT_SECRET=your-super-secret-jwt-key-here-change-this-in-production`,

  'config/database.js': `const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/careercompass', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(\`MongoDB Connected: \${conn.connection.host}\`);
  } catch (error) {
    console.error('Database connection error:', error);
    process.exit(1);
  }
};

module.exports = connectDB;`,

  'routes/auth.js': `const express = require('express');
const { register, login, getMe } = require('../controllers/authController');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', auth, getMe);

module.exports = router;`,

  'routes/users.js': `const express = require('express');
const { updateProfile, saveCareer, unsaveCareer, getSavedCareers } = require('../controllers/userController');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth);

router.put('/profile', updateProfile);
router.post('/save-career', saveCareer);
router.delete('/unsave-career/:careerId', unsaveCareer);
router.get('/saved-careers', getSavedCareers);

module.exports = router;`,

  'routes/quizzes.js': `const express = require('express');
const { saveQuizResults, getQuizResults, getQuizResult } = require('../controllers/quizController');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth);

router.post('/results', saveQuizResults);
router.get('/results', getQuizResults);
router.get('/results/:quizType', getQuizResult);

module.exports = router;`,

  'routes/careers.js': `const express = require('express');
const { getCareers, getCareer, getCareersByCategory, seedCareers } = require('../controllers/careerController');

const router = express.Router();

router.get('/', getCareers);
router.get('/:id', getCareer);
router.get('/category/:category', getCareersByCategory);
router.post('/seed', seedCareers);

module.exports = router;`,

  'middleware/auth.js': `const jwt = require('jsonwebtoken');
const User = require('../models/User');

const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ message: 'No token, authorization denied' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    const user = await User.findById(decoded.id).select('-password');
    
    if (!user) {
      return res.status(401).json({ message: 'Token is not valid' });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

module.exports = auth;`
};

// Create directories
const directories = ['config', 'controllers', 'models', 'routes', 'middleware', 'scripts'];
directories.forEach(dir => {
  const dirPath = path.join(__dirname, dir);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`Created directory: ${dir}`);
  }
});

// Create files
Object.entries(files).forEach(([filePath, content]) => {
  const fullPath = path.join(__dirname, filePath);
  
  // Create directory if it doesn't exist
  const dir = path.dirname(fullPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  
  if (!fs.existsSync(fullPath)) {
    fs.writeFileSync(fullPath, content);
    console.log(`Created file: ${filePath}`);
  } else {
    console.log(`File already exists: ${filePath}`);
  }
});

console.log('Backend setup complete!');
console.log('Run: npm install');
console.log('Then: npm run dev');