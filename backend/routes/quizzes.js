const express = require('express');
const { 
  saveQuizResults, 
  getQuizResults, 
  getQuizResult 
} = require('../controllers/quizController');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth); // All routes below require authentication

router.post('/results', saveQuizResults);
router.get('/results', getQuizResults);
router.get('/results/:quizType', getQuizResult);

module.exports = router;