const StudyLog = require('../models/StudyLog');
const SpacedRepetition = require('../models/SpacedRepetition');
const UserKnowledge = require('../models/UserKnowledge');
const KnowledgeNode = require('../models/KnowledgeNode');
const User = require('../models/User');
const CreditTransaction = require('../models/CreditTransaction');
const AIService = require('../services/ai.service');
const { calculateCreditValue, CREDIT_RATES } = require('../services/credit.service');
const { calculateProductivityScore, checkAndAwardBadges } = require('../services/scoring.service');

exports.createLog = async (req, res) => {
  try {
    const { subject, topic, description, difficulty, studyDuration, access, tags } = req.body;
    if (!subject || !topic || !description) return res.status(400).json({ success: false, message: 'Subject, topic, and description are required.' });
    
    // Anti-Abuse: Basic moderation
    if (description.length < 20) return res.status(400).json({ success: false, message: 'Description is too short. Please provide a detailed study log.' });
    if (topic.length < 3) return res.status(400).json({ success: false, message: 'Topic name is too short.' });

    // Anti-Abuse: Upload limit (5 per day)
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const uploadCount = await StudyLog.countDocuments({ userId: req.user._id, createdAt: { $gte: today } });
    if (uploadCount >= 5) return res.status(429).json({ success: false, message: 'Daily upload limit (5) reached. Come back tomorrow!' });

    const resources = (req.files || []).map((f) => ({ type: f.mimetype.includes('pdf') ? 'pdf' : f.mimetype.includes('audio') ? 'voice' : 'image', url: f.path, filename: f.originalname, size: f.size, publicId: f.filename }));
    const aiAnalysis = await AIService.evaluateAndSummarize(topic, description, subject);
    const creditValue = calculateCreditValue(difficulty || 'Intermediate', aiAnalysis.qualityScore, parseInt(studyDuration) || 60);
    const log = await StudyLog.create({ userId: req.user._id, subject, topic, description, difficulty: difficulty || 'Intermediate', studyDuration: parseInt(studyDuration) || 60, access: access || 'public', tags: tags ? (Array.isArray(tags) ? tags : tags.split(',').map((t) => t.trim())) : [], resources, aiSummary: aiAnalysis.summary, aiKeyPoints: aiAnalysis.keyPoints, aiQualityScore: aiAnalysis.qualityScore, creditValue });
    const hours = (parseInt(studyDuration) || 60) / 60;
    
    // Update Streak
    const userToUpdate = await User.findById(req.user._id);
    const todayStr = new Date().toDateString();
    const lastStudyStr = userToUpdate.lastStudyDate ? new Date(userToUpdate.lastStudyDate).toDateString() : null;
    const yesterdayStr = new Date(Date.now() - 86400000).toDateString();
    
    if (lastStudyStr === yesterdayStr) {
       userToUpdate.streak += 1;
       if (userToUpdate.streak > userToUpdate.maxStreak) userToUpdate.maxStreak = userToUpdate.streak;
    } else if (lastStudyStr !== todayStr) {
       userToUpdate.streak = 1;
    }
    userToUpdate.lastStudyDate = new Date();
    userToUpdate.credits += creditValue;
    userToUpdate.studyStats.totalLogs += 1;
    userToUpdate.studyStats.totalUploads += 1;
    userToUpdate.studyStats.totalHours += hours;
    await userToUpdate.save();

    const updatedUser = userToUpdate;
    await CreditTransaction.create({ userId: req.user._id, type: 'earn', amount: creditValue, reason: 'upload', relatedLogId: log._id, description: `Uploaded: ${topic}`, balanceAfter: updatedUser.credits });
    await calculateProductivityScore(req.user._id);
    const newBadges = await checkAndAwardBadges(req.user._id);
    const populatedLog = await StudyLog.findById(log._id).populate('userId', 'name avatar rank');

    // Fire-and-forget Spaced Repetition Flashcard Generation
    AIService.generateFlashcards(description).then(cards => {
      if (cards && cards.length > 0) {
        const repetitionDocs = cards.map(c => ({
          userId: req.user._id,
          conceptId: c.conceptName ? c.conceptName.toLowerCase().replace(/\s+/g, '-') : 'general',
          conceptName: c.conceptName || 'General Concept',
          frontContent: c.frontContent || 'Concept?',
          backContent: c.backContent || 'Definition',
          sourceType: 'flashcard'
        }));
        SpacedRepetition.insertMany(repetitionDocs).catch(console.error);
      }
    }).catch(console.error);

    // Fire-and-forget Knowledge Graph Update
    const nodeSlug = topic.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    KnowledgeNode.findOne({ id: nodeSlug }).then(node => {
      if (node) {
        UserKnowledge.findOneAndUpdate(
          { userId: req.user._id, nodeId: node.id },
          { $inc: { confidenceScore: aiAnalysis.qualityScore > 70 ? 20 : 10 }, $set: { lastStudied: new Date() } },
          { upsert: true, new: true }
        ).then(uk => {
          if (uk.confidenceScore > 100) { uk.confidenceScore = 100; uk.save(); }
        }).catch(console.error);
      }
    }).catch(console.error);

    res.status(201).json({ success: true, message: 'Study log created!', data: populatedLog, creditsEarned: creditValue, newBadges });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.getAllPublicLogs = async (req, res) => {
  try {
    const { subject, difficulty, sort = '-createdAt', page = 1, limit = 12 } = req.query;
    const filter = { access: 'public' };
    if (subject && subject !== 'All') filter.subject = subject;
    if (difficulty) filter.difficulty = difficulty;
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [logs, total] = await Promise.all([
      StudyLog.find(filter).populate('userId', 'name avatar rank').sort(sort).skip(skip).limit(parseInt(limit)),
      StudyLog.countDocuments(filter),
    ]);
    res.json({ success: true, data: logs, pagination: { total, page: parseInt(page), pages: Math.ceil(total / parseInt(limit)), hasMore: page * limit < total } });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.getMyLogs = async (req, res) => { try { res.json({ success: true, data: await StudyLog.find({ userId: req.user._id }).sort('-createdAt').limit(50) }); } catch (err) { res.status(500).json({ success: false, message: err.message }); } };
exports.getLogById = async (req, res) => { try { const log = await StudyLog.findById(req.params.id).populate('userId', 'name avatar rank streak'); if (!log) return res.status(404).json({ success: false, message: 'Log not found.' }); res.json({ success: true, data: log }); } catch (err) { res.status(500).json({ success: false, message: err.message }); } };
exports.updateLog = async (req, res) => { try { const log = await StudyLog.findById(req.params.id); if (!log) return res.status(404).json({ success: false, message: 'Log not found.' }); if (log.userId.toString() !== req.user._id.toString()) return res.status(403).json({ success: false, message: 'Not authorized.' }); ['topic','description','difficulty','access','tags','studyDuration'].forEach((f) => { if (req.body[f] !== undefined) log[f] = req.body[f]; }); await log.save(); res.json({ success: true, data: log }); } catch (err) { res.status(500).json({ success: false, message: err.message }); } };
exports.deleteLog = async (req, res) => { try { const log = await StudyLog.findById(req.params.id); if (!log) return res.status(404).json({ success: false, message: 'Log not found.' }); if (log.userId.toString() !== req.user._id.toString()) return res.status(403).json({ success: false, message: 'Not authorized.' }); await log.deleteOne(); res.json({ success: true, message: 'Log deleted.' }); } catch (err) { res.status(500).json({ success: false, message: err.message }); } };
exports.accessLog = async (req, res) => { try { const log = await StudyLog.findById(req.params.id).populate('userId', 'name email'); if (!log) return res.status(404).json({ success: false, message: 'Log not found.' }); if (log.userId._id.toString() === req.user._id.toString()) return res.json({ success: true, data: log, creditsSpent: 0, message: 'Your own note.' }); const user = await User.findById(req.user._id); const cost = CREDIT_RATES.ACCESS_NOTE_COST; if (user.credits < cost) return res.status(400).json({ success: false, message: 'Insufficient credits! Upload notes to earn more.' }); const creatorShare = Math.floor(cost * CREDIT_RATES.CREATOR_SHARE); const updatedUser = await User.findByIdAndUpdate(req.user._id, { $inc: { credits: -cost } }, { new: true }); await Promise.all([User.findByIdAndUpdate(log.userId._id, { $inc: { credits: creatorShare } }), StudyLog.findByIdAndUpdate(req.params.id, { $inc: { views: 1 }, $addToSet: { accessedBy: req.user._id } })]); await CreditTransaction.create({ userId: req.user._id, type: 'spend', amount: cost, reason: 'access_note', relatedLogId: log._id, description: `Accessed: ${log.topic}`, balanceAfter: updatedUser.credits }); res.json({ success: true, data: log, creditsSpent: cost, message: `Note unlocked. -${cost} credits.` }); } catch (err) { res.status(500).json({ success: false, message: err.message }); } };
exports.rateLog = async (req, res) => { try { const rating = Number(req.body.rating); if (!rating || rating < 1 || rating > 5) return res.status(400).json({ success: false, message: 'Rating must be 1-5.' }); const log = await StudyLog.findById(req.params.id); if (!log) return res.status(404).json({ success: false, message: 'Log not found.' }); const existing = log.ratings.find((r) => r.userId.toString() === req.user._id.toString()); if (existing) existing.value = rating; else log.ratings.push({ userId: req.user._id, value: rating }); log.ratingCount = log.ratings.length; log.rating = parseFloat((log.ratings.reduce((a, r) => a + r.value, 0) / log.ratingCount).toFixed(1)); await log.save(); res.json({ success: true, data: { rating: log.rating, ratingCount: log.ratingCount } }); } catch (err) { res.status(500).json({ success: false, message: err.message }); } };
exports.searchLogs = async (req, res) => { try { const { q } = req.query; if (!q) return res.status(400).json({ success: false, message: 'Query required.' }); const logs = await StudyLog.find({ $text: { $search: q }, access: 'public' }, { score: { $meta: 'textScore' } }).sort({ score: { $meta: 'textScore' } }).limit(20).populate('userId', 'name avatar'); res.json({ success: true, data: logs }); } catch (err) { res.status(500).json({ success: false, message: err.message }); } };
exports.generateAISummary = async (req, res) => {
  try {
    const log = await StudyLog.findById(req.params.id);
    if (!log) return res.status(404).json({ success: false, message: 'Log not found.' });
    const ai = await AIService.evaluateAndSummarize(log.topic, log.description, log.subject);
    log.aiSummary = ai.summary || log.aiSummary;
    log.aiKeyPoints = ai.keyPoints || log.aiKeyPoints;
    log.aiQualityScore = ai.qualityScore ?? log.aiQualityScore;
    await log.save();
    res.json({ success: true, data: { aiSummary: log.aiSummary, aiKeyPoints: log.aiKeyPoints, aiQualityScore: log.aiQualityScore } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
exports.generateAIQuiz = async (req, res) => { try { const log = await StudyLog.findById(req.params.id); if (!log) return res.status(404).json({ success: false, message: 'Log not found.' }); const quiz = await AIService.generateQuiz(log.topic, log.subject, log.difficulty, 5); await StudyLog.findByIdAndUpdate(req.params.id, { aiQuiz: quiz }); res.json({ success: true, data: quiz }); } catch (err) { res.status(500).json({ success: false, message: err.message }); } };
