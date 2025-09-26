const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  location: {
    type: String,
    required: true
  },
  education: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true,
    min: 13,
    max: 100
  },
  phone: {
    type: String,
    required: true
  },
  quizResults: {
    interest: {
      answers: [String],
      completedAt: Date,
      score: Number
    },
    aptitude: {
      answers: [String],
      completedAt: Date,
      score: Number
    },
    personality: {
      answers: [String],
      completedAt: Date,
      score: Number
    }
  },
  savedCareers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Career'
  }]
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);