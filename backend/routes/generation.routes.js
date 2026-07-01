const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const generationController = require('../controllers/generation.controller');
const authMiddleware = require('../middleware/auth.middleware');

const generateLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 5, // 5 generation requests per minute per IP
  message: { error: 'Too many generation requests. Please wait a moment and try again.' },
});

router.use(authMiddleware);

router.get('/styles', generationController.styleOptions);
router.post('/', generateLimiter, generationController.generate);

module.exports = router;
