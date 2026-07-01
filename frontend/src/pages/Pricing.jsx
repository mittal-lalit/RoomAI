import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import BlueprintGrid from '../components/BlueprintGrid';
import Reveal from '../components/Reveal';
import TiltCard from '../components/TiltCard';
import MotionButton from '../components/MotionButton';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../lib/api';

const PLANS = [
  {
    key: 'free',
    name: 'Free',
    price: '$0',
    period: '',
    credits: '3 redesigns, one time',
    features: ['All 7 styles', 'Color palette + shopping list', 'Standard resolution download'],
    highlight: false,
  },
  {
    key: 'pro',
    name: 'Pro',
    price: '$19',
    period: '/mo',
    credits: '50 redesigns / month',
    features: ['Everything in Free', 'High-resolution download', 'Priority generation queue'],
    highlight: true,
  },
  {
    key: 'studio',
    name: 'Studio',
    price: '$49',
    period: '/mo',
    credits: '200 redesigns / month',
    features: ['Everything in Pro', 'White-label client links', 'Bulk project export'],
    highlight: false,
  },
];

export default function Pricing() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loadingPlan, setLoadingPlan] = useState(null);
  const [error, setError] = useState('');

  const handleChoose = async (plan) => {
    if (plan.key === 'free') {
      navigate(user ? '/dashboard' : '/signup');
      return;
    }
    if (!user) {
      navigate('/signup');
      return;
    }
    setError('');
    setLoadingPlan(plan.key);
    try {
      const { data } = await api.post('/payments/checkout', { plan: plan.key });
      window.location.href = data.url;
    } catch (err) {
      setError(err.response?.data?.error || 'Could not start checkout. Please try again.');
      setLoadingPlan(null);
    }
  };

  return (
    <div className="min-h-screen bg-ink">
      <Navbar />

      <section className="relative px-6 py-20 max-w-6xl mx-auto">
        <BlueprintGrid className="opacity-50" />
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-mono text-xs uppercase tracking-widest text-gold mb-4 text-center">Pricing</p>
            <h1 className="font-display text-4xl text-paper text-center mb-3">
              Pay for redesigns, not seats.
            </h1>
            <p className="text-paper/60 text-center mb-14 max-w-md mx-auto">
              Every plan includes all 7 styles, the full color palette, and shopping suggestions.
            </p>
          </motion.div>

          {error && <p className="text-center text-red-400 text-sm mb-6">{error}</p>}

          <div className="grid md:grid-cols-3 gap-6">
            {PLANS.map((plan, i) => (
              <Reveal key={plan.key} delay={i * 0.1}>
                <TiltCard
                  tiltStrength={4}
                  className={`rounded-2xl p-8 border flex flex-col h-full ${
                    plan.highlight ? 'border-emerald bg-emerald/10 backdrop-blur-md' : 'border-white/10 bg-white/5 backdrop-blur-md'
                  }`}
                >
                  {plan.highlight && (
                    <span className="font-mono text-[10px] uppercase tracking-wide text-gold mb-3">Most popular</span>
                  )}
                  <p className="font-display text-xl text-paper mb-1">{plan.name}</p>
                  <p className="font-display text-3xl text-paper mb-1">
                    {plan.price}
                    <span className="text-base text-paper/50">{plan.period}</span>
                  </p>
                  <p className="text-paper/60 text-sm mb-6">{plan.credits}</p>

                  <ul className="space-y-2 mb-8 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="text-sm text-paper/70 flex items-start gap-2">
                        <span className="text-emerald mt-0.5">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <MotionButton
                    onClick={() => handleChoose(plan)}
                    disabled={loadingPlan === plan.key}
                    className={`w-full py-2.5 rounded-full text-sm font-medium disabled:opacity-60 ${
                      plan.highlight ? 'bg-emerald text-paper' : 'bg-white/5 text-paper'
                    }`}
                  >
                    {loadingPlan === plan.key ? 'Redirecting…' : plan.key === 'free' ? 'Start free' : `Choose ${plan.name}`}
                  </MotionButton>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
