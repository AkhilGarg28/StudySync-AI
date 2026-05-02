const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { generateToken } = require('../utils/generateToken');
const { sendEmail } = require('../utils/sendEmail');
const crypto = require('crypto');

exports.register = async (req, res) => {
  try {
    const { name, email, password, referralCode } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ success: false, message: 'Email already registered' });

    let referredByUser = null;
    if (referralCode) {
       referredByUser = await User.findOne({ referralCode });
    }

    const myReferralCode = crypto.randomBytes(4).toString('hex').toUpperCase();
    const user = await User.create({ name, email, password, referralCode: myReferralCode, referredBy: referredByUser ? referredByUser._id : null });
    
    if (referredByUser) {
       await User.findByIdAndUpdate(referredByUser._id, { $inc: { credits: 50 } });
       user.credits += 50; 
    }

    const accessToken = generateToken(user._id, '15m');
    const refreshToken = generateToken(user._id, '7d');
    user.refreshToken = refreshToken;
    await user.save();

    res.status(201).json({
      success: true,
      data: {
        _id: user._id, name: user.name, email: user.email,
        credits: user.credits, streak: user.streak,
        accessToken, refreshToken,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.matchPassword(password))) return res.status(401).json({ success: false, message: 'Invalid credentials' });

    const today = new Date().toDateString();
    const lastStudy = user.lastStudyDate ? new Date(user.lastStudyDate).toDateString() : null;
    const yesterday = new Date(Date.now() - 86400000).toDateString();

    let streakRisk = false;
    // We don't increment streak just for logging in.
    // But we check if they broke it.
    if (lastStudy !== today && lastStudy !== yesterday && user.streak > 0) {
      user.streak = 0; // Streak broken
    } else if (lastStudy === yesterday && user.streak > 0) {
      streakRisk = true; // At risk if they don't study today
    }
    // We don't update lastStudyDate here, it's updated when they upload a log.


    const accessToken = generateToken(user._id, '15m');
    const refreshToken = generateToken(user._id, '7d');
    user.refreshToken = refreshToken;
    await user.save();

    res.json({
      success: true,
      data: {
        _id: user._id, name: user.name, email: user.email, avatar: user.avatar,
        credits: user.credits, streak: user.streak, maxStreak: user.maxStreak,
        studyStats: user.studyStats, preferences: user.preferences,
        badges: user.badges, rank: user.rank,
        accessToken, refreshToken, streakRisk, referralCode: user.referralCode
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.logout = async (req, res) => {
  await User.findByIdAndUpdate(req.user._id, { refreshToken: null });
  res.json({ success: true, message: 'Logged out successfully' });
};

exports.refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.status(401).json({ success: false, message: 'Refresh token required.' });

    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user || user.refreshToken !== refreshToken) return res.status(401).json({ success: false, message: 'Invalid refresh token.' });

    const accessToken = generateToken(user._id, '15m');
    const newRefresh = generateToken(user._id, '7d');
    user.refreshToken = newRefresh;
    await user.save();

    res.json({ success: true, data: { accessToken, refreshToken: newRefresh } });
  } catch (err) {
    res.status(401).json({ success: false, message: 'Token invalid or expired.' });
  }
};

exports.forgotPassword = async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (!user) return res.status(404).json({ success: false, message: 'No user with that email.' });
    const resetToken = crypto.randomBytes(20).toString('hex');
    user.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex');
    user.resetPasswordExpire = Date.now() + 10 * 60 * 1000;
    await user.save();

    const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;
    await sendEmail({ to: user.email, subject: 'StudySync ? Password Reset', html: `<a href="${resetUrl}">Reset password</a>` });
    res.json({ success: true, message: 'Reset link sent.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.resetPassword = async (req, res) => {
  try {
    const hashedToken = crypto.createHash('sha256').update(req.params.token).digest('hex');
    const user = await User.findOne({ resetPasswordToken: hashedToken, resetPasswordExpire: { $gt: Date.now() } });
    if (!user) return res.status(400).json({ success: false, message: 'Invalid or expired token.' });

    user.password = req.body.password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save();
    res.json({ success: true, message: 'Password reset successful.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.verifyEmail = async (req, res) => {
  res.json({ success: true, message: 'Email verification endpoint ready.' });
};
