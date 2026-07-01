const express = require('express');
const router = express.Router();
const creditController = require('../controllers/credit.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.get('/balance', authMiddleware, creditController.balance);

module.exports = router;
