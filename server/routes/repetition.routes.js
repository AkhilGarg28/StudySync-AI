const router = require('express').Router();
const { protect } = require('../middleware/auth.middleware');
const { getQueue, reviewItem } = require('../controllers/repetition.controller');

router.use(protect);
router.get('/queue', getQueue);
router.post('/:id/review', reviewItem);

module.exports = router;
