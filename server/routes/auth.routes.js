const router = require('express').Router();
const { register, login, logout, refreshToken, forgotPassword, resetPassword, verifyEmail } = require('../controllers/auth.controller');
const { protect } = require('../middleware/auth.middleware');

router.post('/register', register);
router.post('/login', login);
router.post('/logout', protect, logout);
router.post('/refresh-token', refreshToken);
router.post('/forgot-password', forgotPassword);
router.put('/reset-password/:token', resetPassword);
router.get('/verify/:token', verifyEmail);

module.exports = router;
