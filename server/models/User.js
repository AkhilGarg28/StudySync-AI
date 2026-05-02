const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, minlength: 6 },
  avatar: { type: String, default: '' },
  credits: { type: Number, default: 100 },
  streak: { type: Number, default: 0 },
  maxStreak: { type: Number, default: 0 },
  lastStudyDate: { type: Date, default: null },
  referralCode: { type: String, unique: true, sparse: true },
  referredBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },

  studyStats: {
    totalHours: { type: Number, default: 0 },
    totalLogs: { type: Number, default: 0 },
    totalUploads: { type: Number, default: 0 },
    weeklyHours: { type: Number, default: 0 },
    productivityScore: { type: Number, default: 0 },
  },

  subjects: [{
    name: String,
    hoursSpent: Number,
    progressPercent: Number
  }],

  preferences: {
    reminderEnabled: { type: Boolean, default: true },
    emailReminders: { type: Boolean, default: true },
    studyGoalHours: { type: Number, default: 4 },
    preferredSubjects: [String],
    theme: { type: String, default: 'light' }
  },

  badges: [{
    name: String,
    icon: String,
    earnedAt: Date,
    description: String
  }],

  bookmarks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'StudyLog' }],
  friends: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],

  refreshToken: String,
  isVerified: { type: Boolean, default: false },
  verifyToken: String,
  resetPasswordToken: String,
  resetPasswordExpire: Date,

}, { timestamps: true });

// Hash password before save
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Virtual: rank calculation
userSchema.virtual('rank').get(function() {
  const score = this.studyStats.productivityScore;
  if (score >= 90) return 'Grandmaster';
  if (score >= 75) return 'Expert';
  if (score >= 55) return 'Intermediate';
  if (score >= 30) return 'Beginner';
  return 'Newcomer';
});

module.exports = mongoose.model('User', userSchema);
