const router = require('express').Router();
const { protect } = require('../middleware/auth.middleware');
const { getWeekly, getAllTime, getSubjectToppers } = require('../controllers/leaderboard.controller');

router.use(protect);
router.get('/week', getWeekly);
router.get('/all-time', getAllTime);
router.get('/subject/:subject', getSubjectToppers);

module.exports = router;
