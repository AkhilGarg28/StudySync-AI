const User = require('../models/User');
const StudyLog = require('../models/StudyLog');

exports.getWeekly = async (req, res) => {
  try {
    const users = await User.find({}).select('name avatar credits streak studyStats badges');
    const unifiedUsers = users.map(u => ({
       u,
       unifiedScore: Math.round((u.studyStats.productivityScore * 0.4) + (u.credits * 0.3) + (u.streak * 5))
    })).sort((a, b) => b.unifiedScore - a.unifiedScore).slice(0, 20);

    const leaderboard = unifiedUsers.map((item, i) => ({ rank: i + 1, _id: item.u._id, name: item.u.name, avatar: item.u.avatar, streak: item.u.streak, credits: item.u.credits, totalLogs: item.u.studyStats.totalLogs, score: item.unifiedScore, isCurrentUser: item.u._id.toString() === req.user._id.toString() }));
    res.json({ success: true, data: leaderboard });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.getAllTime = async (req, res) => {
  try {
    const users = await User.find({}).select('name avatar credits streak maxStreak studyStats').sort({ 'studyStats.totalHours': -1 }).limit(20);
    res.json({ success: true, data: users.map((u, i) => ({ rank: i + 1, _id: u._id, name: u.name, avatar: u.avatar, credits: u.credits, totalHours: u.studyStats.totalHours, maxStreak: u.maxStreak })) });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.getSubjectToppers = async (req, res) => {
  try {
    const { subject } = req.params;
    const agg = await StudyLog.aggregate([
      { $match: { subject } },
      { $group: { _id: '$userId', totalHours: { $sum: { $divide: ['$studyDuration', 60] } }, totalLogs: { $sum: 1 } } },
      { $sort: { totalHours: -1 } },
      { $limit: 20 },
    ]);
    res.json({ success: true, data: agg });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
