const Stripe = require('stripe');
const { User, Transaction } = require('../models');

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

// Map plan -> Stripe price + credits granted
const PLANS = {
  pro: { priceId: process.env.STRIPE_PRICE_PRO, credits: 50, label: 'Pro' },
  studio: { priceId: process.env.STRIPE_PRICE_STUDIO, credits: 200, label: 'Studio' },
};

exports.createCheckoutSession = async (req, res, next) => {
  try {
    const { plan } = req.body;
    const planConfig = PLANS[plan];
    if (!planConfig) {
      return res.status(422).json({ error: 'Please choose a valid plan.' });
    }

    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [{ price: planConfig.priceId, quantity: 1 }],
      customer_email: req.user.email,
      success_url: `${process.env.CLIENT_URL}/account?success=true`,
      cancel_url: `${process.env.CLIENT_URL}/pricing?canceled=true`,
      metadata: { user_id: req.user.id, plan },
    });

    res.json({ url: session.url });
  } catch (err) {
    next(err);
  }
};

// Stripe requires the raw body for signature verification — see server.js
// where this route is mounted before the JSON body parser.
exports.webhook = async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return res.status(400).send(`Webhook signature verification failed: ${err.message}`);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const userId = session.metadata.user_id;
    const plan = session.metadata.plan;
    const planConfig = PLANS[plan];

    const user = await User.findByPk(userId);
    if (user && planConfig) {
      await user.increment('credits_remaining', { by: planConfig.credits });
      await user.update({ plan });

      await Transaction.create({
        user_id: user.id,
        stripe_payment_id: session.id,
        credits_purchased: planConfig.credits,
        amount: (session.amount_total || 0) / 100,
        currency: session.currency,
        status: 'succeeded',
      });
    }
  }

  res.json({ received: true });
};
