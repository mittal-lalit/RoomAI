const { User } = require('../models');

exports.balance = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.user.id, { attributes: ['credits_remaining', 'plan'] });
    res.json({ credits_remaining: user.credits_remaining, plan: user.plan });
  } catch (err) {
    next(err);
  }
};
