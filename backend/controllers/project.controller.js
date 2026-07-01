const { Project, Generation } = require('../models');
const { uploadBufferToCloudinary } = require('../config/cloudinary');

exports.create = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Please upload a room photo.' });
    }

    const result = await uploadBufferToCloudinary(req.file.buffer, 'roomai/originals');

    const project = await Project.create({
      user_id: req.user.id,
      title: req.body.title || null,
      room_type: req.body.room_type || null,
      original_image_url: result.secure_url,
      status: 'pending',
    });

    res.status(201).json({ project });
  } catch (err) {
    next(err);
  }
};

exports.list = async (req, res, next) => {
  try {
    const projects = await Project.findAll({
      where: { user_id: req.user.id },
      order: [['created_at', 'DESC']],
      include: [{ model: Generation, attributes: ['id', 'style_name', 'generated_image_url', 'status'] }],
    });
    res.json({ projects });
  } catch (err) {
    next(err);
  }
};

exports.get = async (req, res, next) => {
  try {
    const project = await Project.findOne({
      where: { id: req.params.id, user_id: req.user.id },
      include: [{ model: Generation }],
    });
    if (!project) return res.status(404).json({ error: 'Project not found.' });
    res.json({ project });
  } catch (err) {
    next(err);
  }
};
