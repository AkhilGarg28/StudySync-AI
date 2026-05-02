const StudyLog = require('../models/StudyLog');
const User = require('../models/User');

const calculateProductivityScore = async (userId) => {
  const user = await User.findById(userId);
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const weekLogs = await StudyLog.find({ userId, createdAt: { $gte: sevenDaysAgo } });
  
  let score = 0;
  const uniqueDays = new Set(weekLogs.map(l => new Date(l.createdAt).toDateString())).size;
  score += (uniqueDays / 7) * 40;
  
  const weekHours = weekLogs.reduce((a, l) => a + (l.studyDuration || 60) / 60, 0);
  const goalHours = (user.preferences?.studyGoalHours || 4) * 7;
  score += Math.min(weekHours / goalHours, 1) * 30;
  
  if (weekLogs.length > 0) {
    const avgQuality = weekLogs.reduce((a, l) => a + (l.aiQualityScore || 50), 0) / weekLogs.length;
    score += (avgQuality / 100) * 20;
  }
  
  score += Math.min(user.streak / 30, 1) * 10;
  const finalScore = Math.round(Math.min(score, 100));
  
  await User.findByIdAndUpdate(userId, { 'studyStats.productivityScore': finalScore });
  return finalScore;
};

const checkAndAwardBadges = async (userId) => {
  const user = await User.findById(userId);
  if (!user) return [];
  
  const currentBadges = user.badges || [];
  const newBadges = [];
  
  const addBadge = (badgeName) => {
    if (!currentBadges.includes(badgeName)) {
      newBadges.push(badgeName);
      currentBadges.push(badgeName);
    }
  };

  if (user.streak >= 7) addBadge('🔥 7 Day Streak');
  if (user.streak >= 30) addBadge('🔥 30 Day Streak');
  if (user.studyStats?.totalHours >= 100) addBadge('⭐ 100 Hours Studied');
  if (user.studyStats?.totalHours >= 10) addBadge('⭐ 10 Hours Studied');
  if (user.studyStats?.totalLogs >= 1) addBadge('📚 First Log');
  if (user.studyStats?.totalLogs >= 50) addBadge('🎯 Quiz Master');

  if (newBadges.length > 0) {
    await User.findByIdAndUpdate(userId, { badges: currentBadges });
  }

  return newBadges;
};

module.exports = { calculateProductivityScore, checkAndAwardBadges };
