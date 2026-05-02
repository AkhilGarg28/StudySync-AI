const router = require('express').Router();
const { protect } = require('../middleware/auth.middleware');
const { generateQuiz, submitQuiz, getMyQuizzes } = require('../controllers/quiz.controller');

router.use(protect);
router.get('/my', getMyQuizzes);
router.post('/generate', generateQuiz);
router.post('/:id/submit', submitQuiz);

module.exports = router;
