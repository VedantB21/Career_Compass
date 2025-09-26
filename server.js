const express = require('express');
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

// Try different ports if the default is busy
const portsToTry = [5000, 5001, 5002, 5003, 5004, 3000, 3001, 8000, 8080];

const startServer = (portIndex = 0) => {
  if (portIndex >= portsToTry.length) {
    console.error('❌ All ports are busy. Please free up a port or try again.');
    process.exit(1);
  }

  const port = portsToTry[portIndex];
  
  app.listen(port, () => {
    console.log(`🚀 Server is running on port ${port}`);
    console.log(`📍 Local: http://localhost:${port}`);
    console.log(`🌐 Health check: http://localhost:${port}/api/health`);
    console.log(`📊 API Base: http://localhost:${port}/api`);
    
    console.log('\n💡 Update your frontend API_BASE_URL to:');
    console.log(`   const API_BASE_URL = 'http://localhost:${port}/api';`);
  }).on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`Port ${port} is busy, trying next port...`);
      startServer(portIndex + 1);
    } else {
      console.error('Server error:', err);
      process.exit(1);
    }
  });
};

startServer();