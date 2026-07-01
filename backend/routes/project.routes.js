const express = require('express');
const router = express.Router();
const projectController = require('../controllers/project.controller');
const authMiddleware = require('../middleware/auth.middleware');
const { upload } = require('../config/cloudinary');

router.use(authMiddleware);

router.post('/', upload.single('image'), projectController.create);
router.get('/', projectController.list);
router.get('/:id', projectController.get);

module.exports = router;
