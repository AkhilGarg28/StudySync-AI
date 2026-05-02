const router = require('express').Router();
const { protect } = require('../middleware/auth.middleware');
const { 
  chat, 
  generateStudyPlan, 
  evaluateNote, 
  generateQuiz, 
  voiceToNotes, 
  getDailySummary,
  generateStudyMaterial,
  generateStudyRoadmap
} = require('../controllers/ai.controller');

router.use(protect);
router.post('/chat', chat);
router.post('/study-plan', generateStudyPlan);
router.post('/evaluate', evaluateNote);
router.post('/quiz', generateQuiz);
router.post('/voice-to-notes', voiceToNotes);
router.get('/daily-summary', getDailySummary);
router.post('/study-assistant', generateStudyMaterial);
router.post('/study-planner', generateStudyRoadmap);

module.exports = router;
