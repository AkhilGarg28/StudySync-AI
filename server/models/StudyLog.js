const mongoose = require('mongoose');

const studyLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

  subject: {
    type: String,
    required: true,
    enum: ['DSA','DBMS','OS','CN','OOPs','Maths','English','Physics','React','Node.js','Python','ML','System Design','Other']
  },
  topic: { type: String, required: true, trim: true },
  description: { type: String, required: true },

  resources: [{
    type: { type: String, enum: ['pdf', 'image', 'link', 'voice'] },
    url: String,
    filename: String,
    size: Number
  }],

  difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Intermediate' },
  studyDuration: { type: Number, default: 60 }, // minutes

  // AI-generated content
  aiSummary: { type: String, default: '' },
  aiKeyPoints: [String],
  aiQuiz: [{
    question: String,
    options: [String],
    correctAnswer: Number,
    explanation: String
  }],
  aiQualityScore: { type: Number, default: 0 }, // 0-100, affects credit value

  // Credit economy
  creditValue: { type: Number, default: 20 },

  // Social
  access: { type: String, enum: ['public', 'private', 'friends'], default: 'public' },
  rating: { type: Number, default: 0 },
  ratingCount: { type: Number, default: 0 },
  views: { type: Number, default: 0 },
  bookmarkCount: { type: Number, default: 0 },

  tags: [String],

}, { timestamps: true });

// Index for search performance
studyLogSchema.index({ subject: 1, difficulty: 1, userId: 1, createdAt: -1 });
studyLogSchema.index({ topic: 'text', description: 'text', tags: 'text' });

module.exports = mongoose.model('StudyLog', studyLogSchema);
