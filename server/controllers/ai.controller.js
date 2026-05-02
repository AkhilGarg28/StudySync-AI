const AIService = require('../services/ai.service');

exports.chat = async (req, res) => {
  try {
    const { messages, userContext } = req.body;
    const reply = await AIService.chat(messages || [], userContext, req.user);
    res.json({ success: true, data: { reply } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.generateStudyPlan = async (req, res) => {
  try {
    const { subjects, hoursPerDay, goal, weakAreas } = req.body;
    const plan = await AIService.generateStudyPlan({ subjects, hoursPerDay, goal, weakAreas });
    res.json({ success: true, data: plan });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.evaluateNote = async (req, res) => {
  try {
    const { topic, description, subject } = req.body;
    const result = await AIService.evaluateAndSummarize(topic, description, subject);
    res.json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.generateQuiz = async (req, res) => {
  try {
    const { topic, subject, difficulty, count = 5 } = req.body;
    const quiz = await AIService.generateQuiz(topic, subject, difficulty, count);
    res.json({ success: true, data: quiz });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.voiceToNotes = async (req, res) => {
  res.json({ success: true, data: { note: 'Voice-to-notes endpoint ready. Connect ASR provider.' } });
};
exports.getDailySummary = async (req, res) => {
  try {
    const StudyLog = require('../models/StudyLog');
    const yesterday = new Date(Date.now() - 86400000);
    const logs = await StudyLog.find({ userId: req.user._id, createdAt: { $gte: yesterday } });
    if (logs.length === 0) {
      return res.json({ success: true, data: { summary: "You haven't logged any study sessions in the past 24 hours. Time to build that streak!", weakAreas: [], suggestedNextTopic: "Start with your weakest subject" }});
    }
    const summary = await AIService.generateDailySummary(logs);
    res.json({ success: true, data: summary });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.generateStudyMaterial = async (req, res) => {
  try {
    const { content, subject, goal, format, difficulty, length } = req.body;
    if (!content || !format) {
      return res.status(400).json({ success: false, message: 'Content and format are required' });
    }
    const result = await AIService.generateStudyMaterial({ content, subject, goal, format, difficulty, length });
    res.json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.generateStudyRoadmap = async (req, res) => {
  try {
    const { subject, topic, content, difficulty, goal } = req.body;
    if (!subject && !content) {
      return res.status(400).json({ success: false, message: 'Subject or content is required' });
    }
    const result = await AIService.generateStudyRoadmap({ subject, topic, content, difficulty, goal });
    res.json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
