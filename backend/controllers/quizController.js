const QuizResult = require('../models/QuizResult');
const User = require('../models/User');

// Save quiz results
exports.saveQuizResults = async (req, res) => {
  try {
    const { quizType, answers, totalScore, recommendations } = req.body;
    
    // Create quiz result
    const quizResult = new QuizResult({
      user: req.user.id,
      quizType,
      answers,
      totalScore,
      recommendations
    });

    await quizResult.save();

    // Update user's quiz results
    await User.findByIdAndUpdate(req.user.id, {
      [`quizResults.${quizType}`]: {
        answers,
        completedAt: new Date(),
        score: totalScore
      }
    });

    res.json({ message: 'Quiz results saved successfully', quizResult });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get user's quiz results
exports.getQuizResults = async (req, res) => {
  try {
    const quizResults = await QuizResult.find({ user: req.user.id }).sort({ completedAt: -1 });
    res.json(quizResults);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get specific quiz result
exports.getQuizResult = async (req, res) => {
  try {
    const { quizType } = req.params;
    const quizResult = await QuizResult.findOne({ 
      user: req.user.id, 
      quizType 
    }).sort({ completedAt: -1 });

    res.json(quizResult);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};