const router = require('express').Router();
const { protect } = require('../middleware/auth.middleware');
const { getGraph, getUserKnowledge, getRecommendation } = require('../controllers/knowledge.controller');

router.use(protect);
router.get('/graph/:subject', getGraph);
router.get('/user-state', getUserKnowledge);
router.get('/recommendation', getRecommendation);

module.exports = router;
