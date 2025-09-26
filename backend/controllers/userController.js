const User = require('../models/User');

// Update user profile
exports.updateProfile = async (req, res) => {
  try {
    const { name, location, education, age, phone } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, location, education, age, phone },
      { new: true, runValidators: true }
    ).select('-password');

    res.json({ message: 'Profile updated successfully', user });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Save career to user's list
exports.saveCareer = async (req, res) => {
  try {
    const { careerId } = req.body;
    
    const user = await User.findById(req.user.id);
    
    if (!user.savedCareers.includes(careerId)) {
      user.savedCareers.push(careerId);
      await user.save();
    }

    await user.populate('savedCareers');
    
    res.json({ message: 'Career saved successfully', savedCareers: user.savedCareers });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Remove saved career
exports.unsaveCareer = async (req, res) => {
  try {
    const { careerId } = req.params;
    
    const user = await User.findById(req.user.id);
    user.savedCareers = user.savedCareers.filter(id => id.toString() !== careerId);
    await user.save();

    await user.populate('savedCareers');
    
    res.json({ message: 'Career removed successfully', savedCareers: user.savedCareers });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get user's saved careers
exports.getSavedCareers = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('savedCareers');
    res.json(user.savedCareers);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};