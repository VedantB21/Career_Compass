const express = require('express');
const { 
  getCareers, 
  getCareer, 
  getCareersByCategory,
  seedCareers 
} = require('../controllers/careerController');

const router = express.Router();

router.get('/', getCareers);
router.get('/:id', getCareer);
router.get('/category/:category', getCareersByCategory);
router.post('/seed', seedCareers); // For adding sample data

module.exports = router;