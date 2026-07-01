const { Style } = require('../models');

exports.list = async (req, res, next) => {
  try {
    const styles = await Style.findAll({ order: [['sort_order', 'ASC']] });
    res.json({ styles });
  } catch (err) {
    next(err);
  }
};
