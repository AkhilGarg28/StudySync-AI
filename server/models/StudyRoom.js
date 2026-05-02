const mongoose = require('mongoose');

const studyRoomSchema = new mongoose.Schema({
  name: { type: String, required: true },
  host: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  subject: String,
  description: String,
  isActive: { type: Boolean, default: true },
  maxParticipants: { type: Number, default: 10 },

  participants: [{
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    joinedAt: Date,
    isActive: Boolean
  }],

  pomodoro: {
    isRunning: { type: Boolean, default: false },
    mode: { type: String, enum: ['work', 'break'], default: 'work' },
    timeRemaining: { type: Number, default: 1500 }, // seconds
    cycleCount: { type: Number, default: 0 }
  },

  messages: [{
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    text: String,
    sentAt: Date
  }],

  roomCode: { type: String, unique: true },
  password: String,

}, { timestamps: true });

module.exports = mongoose.model('StudyRoom', studyRoomSchema);
