const mongoose = require('mongoose');

const careerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  category: {
    type: String,
    required: true,
    enum: ['technology', 'healthcare', 'education', 'business', 'engineering', 'law', 'science', 'social', 'arts', 'finance', 'government', 'defense']
  },
  description: {
    type: String,
    required: true
  },
  salary: {
    min: {
      type: Number,
      required: true
    },
    max: {
      type: Number,
      required: true
    },
    currency: {
      type: String,
      default: 'INR'
    }
  },
  education: {
    type: String,
    required: true
  },
  skills: [String],
  roadmap: [String],
  recruiters: [String],
  demand: {
    type: String,
    enum: ['high', 'medium', 'low'],
    default: 'medium'
  },
  growth: {
    type: String,
    enum: ['fast', 'average', 'slow'],
    default: 'average'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Career', careerSchema);