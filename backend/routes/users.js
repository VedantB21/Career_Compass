const express = require('express');
const { 
  updateProfile, 
  saveCareer, 
  unsaveCareer, 
  getSavedCareers 
} = require('../controllers/userController');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth); // All routes below require authentication

router.put('/profile', updateProfile);
router.post('/save-career', saveCareer);
router.delete('/unsave-career/:careerId', unsaveCareer);
router.get('/saved-careers', getSavedCareers);

module.exports = router;