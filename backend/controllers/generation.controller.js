const { Project, Generation, User } = require('../models');
const { generateRoomImage, generateDesignDetails } = require('../utils/ai.service');

const STYLE_NAMES = ['Modern', 'Scandinavian', 'Boho', 'Minimalist', 'Industrial', 'Luxury', 'Coastal'];

exports.generate = async (req, res, next) => {
  try {
    const { project_id, style_name } = req.body;

    if (!STYLE_NAMES.includes(style_name)) {
      return res.status(422).json({ error: 'Please choose a valid style.' });
    }

    const user = await User.findByPk(req.user.id);
    if (user.credits_remaining <= 0) {
      return res.status(402).json({ error: 'You\'re out of credits. Upgrade your plan to keep generating.' });
    }

    const project = await Project.findOne({ where: { id: project_id, user_id: req.user.id } });
    if (!project) {
      return res.status(404).json({ error: 'Project not found.' });
    }

    // Deduct credit up front to prevent abuse from concurrent requests.
    await user.decrement('credits_remaining', { by: 1 });

    const generation = await Generation.create({
      project_id: project.id,
      style_name,
      status: 'processing',
    });

    try {
      const [generated_image_url, details] = await Promise.all([
        generateRoomImage({ originalImageUrl: project.original_image_url, styleName: style_name }),
        generateDesignDetails({ styleName: style_name, roomType: project.room_type }),
      ]);

      await generation.update({
        generated_image_url,
        color_palette: details.color_palette,
        shopping_suggestions: details.shopping_suggestions,
        status: 'completed',
      });

      await project.update({ status: 'completed' });

      res.status(201).json({ generation, credits_remaining: user.credits_remaining - 1 });
    } catch (aiError) {
      await generation.update({ status: 'failed' });
      // Refund the credit since generation failed.
      await user.increment('credits_remaining', { by: 1 });
      throw aiError;
    }
  } catch (err) {
    next(err);
  }
};

exports.styleOptions = (req, res) => {
  res.json({ styles: STYLE_NAMES });
};
