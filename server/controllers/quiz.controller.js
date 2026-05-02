const Quiz = require('../models/Quiz');
const User = require('../models/User');
const AIService = require('../services/ai.service');
const { CREDIT_RATES } = require('../services/credit.service');

exports.generateQuiz = async (req, res) => {
  try {
    const { topic, subject, difficulty = 'Intermediate', count = 5 } = req.body;
    if (!topic || !subject) return res.status(400).json({ success: false, message: 'Topic and subject required.' });

    const questions = await AIService.generateQuiz(topic, subject, difficulty, count);
    const quiz = await Quiz.create({ userId: req.user._id, topic, subject, difficulty, questions, total: questions.length });

    res.json({ success: true, data: quiz });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.submitQuiz = async (req, res) => {
  try {
    const { answers = [] } = req.body;
    const quiz = await Quiz.findOne({ _id: req.params.id, userId: req.user._id });
    if (!quiz) return res.status(404).json({ success: false, message: 'Quiz not found.' });

    let score = 0;
    quiz.questions.forEach((q, i) => { if (answers[i] === q.correctAnswer) score += 1; });
    quiz.score = score;
    quiz.completedAt = new Date();
    await quiz.save();

    // reward on completion
    const updatedUser = await User.findByIdAndUpdate(req.user._id, { $inc: { credits: CREDIT_RATES.QUIZ_COMPLETE } }, { new: true });

    res.json({ success: true, data: { quizId: quiz._id, score, total: quiz.total, creditsEarned: CREDIT_RATES.QUIZ_COMPLETE, balance: updatedUser.credits } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getMyQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find({ userId: req.user._id }).sort('-createdAt').limit(30);
    res.json({ success: true, data: quizzes });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
