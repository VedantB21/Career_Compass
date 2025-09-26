const mongoose = require('mongoose');

const quizResultSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  quizType: {
    type: String,
    enum: ['interest', 'aptitude', 'personality'],
    required: true
  },
  answers: [{
    questionIndex: Number,
    answer: String,
    score: Number
  }],
  totalScore: {
    type: Number,
    required: true
  },
  recommendations: [{
    category: String,
    careers: [String],
    description: String
  }],
  completedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('QuizResult', quizResultSchema);