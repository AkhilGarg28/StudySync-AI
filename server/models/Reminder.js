const mongoose = require('mongoose');

const reminderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  time: { type: String, required: true }, // "09:00"
  days: [{ type: String, enum: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'] }],
  isActive: { type: Boolean, default: true },
  type: { type: String, enum: ['daily', 'weekly', 'custom'], default: 'daily' },
  goalHours: { type: Number, default: 1 },
}, { timestamps: true });

module.exports = mongoose.model('Reminder', reminderSchema);
