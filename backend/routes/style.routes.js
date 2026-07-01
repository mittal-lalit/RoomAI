const express = require('express');
const router = express.Router();
const styleController = require('../controllers/style.controller');

router.get('/', styleController.list);

module.exports = router;
