const mongoose = require('mongoose');

const creditTransactionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['earn', 'spend'], required: true },
  amount: { type: Number, required: true },
  reason: {
    type: String,
    enum: ['upload', 'access_note', 'daily_streak', 'quiz_complete', 'received_rating', 'referral', 'admin_grant', 'purchase'],
    required: true
  },
  relatedLogId: { type: mongoose.Schema.Types.ObjectId, ref: 'StudyLog' },
  description: String,
  balanceAfter: Number,
}, { timestamps: true });

module.exports = mongoose.model('CreditTransaction', creditTransactionSchema);
