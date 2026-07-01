import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Reveal from '../components/Reveal';
import MotionButton from '../components/MotionButton';

const FAQS = [
  {
    q: 'How does RoomAI actually redesign my room?',
    a: 'You upload a photo of your room, choose one of seven styles, and our AI analyzes the layout and lighting to generate a redesigned version — along with a matching color palette and furniture suggestions.',
  },
  {
    q: 'Do I need design experience to use it?',
    a: 'No. The styles are pre-curated by design direction (Modern, Boho, Industrial, etc.), so you just pick the look you want and RoomAI handles the rest.',
  },
  {
    q: 'How many redesigns do I get for free?',
    a: 'Every account starts with 3 free credits, each good for one full redesign. No credit card required to start.',
  },
  {
    q: 'Can I use RoomAI for a real estate listing?',
    a: 'Yes — many agents use RoomAI for fast virtual staging. The Studio plan includes bulk credits and white-label links suited to handling multiple listings.',
  },
  {
    q: 'What happens to my uploaded photos?',
    a: 'Your photos are stored securely and only used to generate your redesigns. We don\u2019t use your images to train external models without consent.',
  },
  {
    q: 'Can I cancel my subscription anytime?',
    a: 'Yes, Pro and Studio plans are billed monthly with no long-term commitment. You can cancel anytime from your account settings.',
  },
  {
    q: 'What image formats can I upload?',
    a: 'JPG, PNG, and WEBP, up to 8MB per photo. For best results, use a well-lit, horizontally framed photo of the room.',
  },
];

function FAQItem({ faq, isOpen, onToggle }) {
  return (
    <div className="border-b border-white/10">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 text-left"
      >
        <span className="text-paper font-medium pr-6">{faq.q}</span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-gold text-xl flex-shrink-0"
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="text-paper/60 text-sm leading-relaxed pb-5 pr-10">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="min-h-screen bg-ink">
      <Navbar />

      <section className="px-6 pt-8 pb-16 max-w-3xl mx-auto">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-gold mb-4">FAQ</p>
          <h1 className="font-display text-4xl text-paper mb-3">Frequently asked questions</h1>
          <p className="text-paper/60 mb-10">Everything you need to know before you start.</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div>
            {FAQS.map((faq, i) => (
              <FAQItem key={faq.q} faq={faq} isOpen={openIndex === i} onToggle={() => setOpenIndex(openIndex === i ? -1 : i)} />
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15} className="text-center mt-14">
          <p className="text-paper/60 mb-5">Still have questions?</p>
          <MotionButton as={Link} to="/signup" className="inline-block px-7 py-3 rounded-full bg-emerald text-paper font-medium">
            Try it free
          </MotionButton>
        </Reveal>
      </section>

      <Footer />
    </div>
  );
}
