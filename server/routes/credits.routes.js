const router = require('express').Router();
const { protect } = require('../middleware/auth.middleware');
const { getBalance, getHistory, earnCredits, spendCredits } = require('../controllers/credits.controller');

router.use(protect);
router.get('/balance', getBalance);
router.get('/history', getHistory);
router.post('/earn', earnCredits);
router.post('/spend', spendCredits);

module.exports = router;
