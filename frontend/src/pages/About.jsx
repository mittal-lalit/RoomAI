import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Reveal from '../components/Reveal';
import StatCounter from '../components/StatCounter';
import MotionButton from '../components/MotionButton';

export default function About() {
  return (
    <div className="min-h-screen bg-ink">
      <Navbar />

      <section className="px-6 pt-8 pb-16 max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="font-mono text-xs uppercase tracking-widest text-gold mb-4">About RoomAI</p>
          <h1 className="font-display text-4xl sm:text-5xl text-paper mb-6 leading-tight">
            We think you should see it before you buy it.
          </h1>
          <p className="text-paper/70 text-lg leading-relaxed mb-4">
            RoomAI started from a simple frustration: redecorating a room means committing to paint,
            furniture, and layout choices you can't actually preview until it's too late to return them.
            Professional designers solve this, but at a cost most people redecorate too rarely to justify.
          </p>
          <p className="text-paper/70 text-lg leading-relaxed">
            So we built a way to see the outcome first — upload a photo, choose a direction, and get a
            redesign with a real palette and shopping list behind it, in under a minute.
          </p>
        </motion.div>
      </section>

      <section className="px-6 py-14 max-w-6xl mx-auto border-t border-white/5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <StatCounter value={12400} suffix="+" label="Rooms redesigned" />
          <StatCounter value={7} label="Design styles" />
          <StatCounter value={98} suffix="%" label="Would recommend" />
          <StatCounter value={2026} label="Founded" />
        </div>
      </section>

      <section className="px-6 py-16 max-w-4xl mx-auto border-t border-white/5">
        <Reveal>
          <h2 className="font-display text-2xl text-paper mb-4">What we believe</h2>
          <p className="text-paper/70 leading-relaxed mb-3">
            Good design tools should be fast, honest about cost, and built for real spaces — not just
            polished show homes. We'd rather ship a redesign with a usable color palette than a beautiful
            render that leaves you no closer to actually buying anything.
          </p>
          <p className="text-paper/70 leading-relaxed">
            We also believe this kind of tool is useful beyond individual homeowners — real estate agents
            staging a listing and designers pitching a client deserve the same speed and clarity.
          </p>
        </Reveal>
      </section>

      <section className="px-6 py-16 max-w-4xl mx-auto border-t border-white/5 text-center">
        <Reveal>
          <h2 className="font-display text-2xl text-paper mb-4">See your room differently</h2>
          <p className="text-paper/60 mb-8">Three free redesigns, no card required.</p>
          <MotionButton as={Link} to="/signup" className="inline-block px-7 py-3 rounded-full bg-emerald text-paper font-medium">
            Start free
          </MotionButton>
        </Reveal>
      </section>

      <Footer />
    </div>
  );
}
