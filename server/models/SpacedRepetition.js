const mongoose = require('mongoose');

const spacedRepetitionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  conceptId: { type: String, required: true },
  conceptName: { type: String, required: true },
  
  sourceType: { type: String, enum: ['quiz', 'flashcard', 'concept'], default: 'flashcard' },
  frontContent: { type: String, required: true },
  backContent: { type: String, required: true },
  
  easeFactor: { type: Number, default: 2.5 },
  interval: { type: Number, default: 0 },
  repetitions: { type: Number, default: 0 },
  dueDate: { type: Date, default: Date.now },
  lastRating: { type: Number, min: 0, max: 5, default: null },
  
}, { timestamps: true });

spacedRepetitionSchema.index({ userId: 1, dueDate: 1 });

module.exports = mongoose.model('SpacedRepetition', spacedRepetitionSchema);
