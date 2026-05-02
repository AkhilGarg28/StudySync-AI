const router = require('express').Router();
const { protect } = require('../middleware/auth.middleware');
const upload = require('../middleware/upload.middleware');
const { createLog, getMyLogs, getAllPublicLogs, getLogById, updateLog, deleteLog, rateLog, accessLog, generateAISummary, generateAIQuiz, searchLogs } = require('../controllers/logs.controller');

router.use(protect);
router.route('/').get(getAllPublicLogs).post(upload.array('resources', 5), createLog);
router.get('/my', getMyLogs);
router.get('/search', searchLogs);
router.route('/:id').get(getLogById).put(updateLog).delete(deleteLog);
router.post('/:id/rate', rateLog);
router.post('/:id/access', accessLog);
router.post('/:id/summarize', generateAISummary);
router.post('/:id/quiz', generateAIQuiz);

module.exports = router;
