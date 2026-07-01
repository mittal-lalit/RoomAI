import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import Navbar from '../components/Navbar';
import BlueprintGrid from '../components/BlueprintGrid';
import CompareSlider from '../components/CompareSlider';
import Hero3D from '../components/Hero3D';
import Reveal from '../components/Reveal';
import TiltCard from '../components/TiltCard';
import MotionButton from '../components/MotionButton';
import ParticleField from '../components/ParticleField';
import StatCounter from '../components/StatCounter';
import Footer from '../components/Footer';
import ScrollStory from '../components/ScrollStory';
import Testimonials from '../components/Testimonials';
import { STYLES } from '../data/styles';

const STEPS = [
  { n: '01', title: 'Upload your room', body: 'A single photo, taken on your phone, is all the floor plan AI needs to start.' },
  { n: '02', title: 'Choose a style', body: 'Pick from seven curated design directions, each trained on real interiors.' },
  { n: '03', title: 'Get your redesign', body: 'See the same room reimagined, with a matching palette and shopping list.' },
];

export default function Landing() {
  const heroRef = useRef(null);
  const scrollProgressRef = useRef(0);
  const [activeStyle, setActiveStyle] = useState('modern');

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Drives the "3D room dissolves into the real photo" morph as the user
  // scrolls from the hero into the before/after slider below it.
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.6]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  // const sliderOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  // const sliderScale = useTransform(scrollYProgress, [0, 0.3], [0.97, 1]);

  useEffect(() => {
    const unsub = scrollYProgress.on('change', (v) => {
      scrollProgressRef.current = v;
    });
    return unsub;
  }, [scrollYProgress]);

  return (
    <div className="min-h-screen bg-ink overflow-x-hidden">
      <Navbar />

      {/* HERO */}
      <section ref={heroRef} className="relative px-6 pt-12 sm:pt-16 pb-20 sm:pb-24 max-w-6xl mx-auto">
        <BlueprintGrid className="opacity-70" />
        <ParticleField className="opacity-60" count={36} />

        <div className="relative grid md:grid-cols-2 gap-10 md:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-mono text-xs uppercase tracking-widest text-gold mb-5">
              Floor plan to finished room
            </p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.08] text-paper mb-6">
              See your room
              <br />
              redesigned <span className="text-emerald">before</span>
              <br />
              you move a thing.
            </h1>
            <p className="text-paper/70 text-lg mb-8 max-w-md">
              Upload one photo. RoomAI redraws it in seven interior styles, with
              a real color palette and shopping list to match.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <MotionButton
                as={Link}
                to="/signup"
                className="px-6 py-3 rounded-full bg-emerald text-paper font-body font-medium inline-block"
              >
                Redesign your room — free
              </MotionButton>
              <a href="#how-it-works" className="text-paper/60 text-sm hover:text-paper transition-colors">
                See how it works ↓
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            style={{ opacity: heroOpacity, scale: heroScale }}
            className="relative aspect-square md:aspect-[4/3]"
          >
            <Hero3D scrollRef={scrollProgressRef} styleKey={activeStyle} draggable />
            <p className="absolute bottom-2 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-widest text-paper/30">
              Drag to rotate — it's a real 3D room
            </p>

            {/* Style-morph chips: click to retexture the 3D room live */}
            <div className="absolute top-0 left-0 right-0 flex flex-wrap gap-1.5 justify-center">
              {STYLES.slice(0, 5).map((s) => (
                <button
                  key={s.slug}
                  onClick={() => setActiveStyle(s.slug)}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wide border transition-colors ${
                    activeStyle === s.slug
                      ? 'bg-emerald border-emerald text-paper'
                      : 'bg-ink/50 border-white/15 text-paper/50 hover:text-paper/80'
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        <Reveal delay={0.15} className="mt-16">
            <p className="text-center font-mono text-[11px] uppercase tracking-widest text-gold/70 mb-4">
              From a 3D idea to your real room
            </p>
            <CompareSlider
              beforeSrc="https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=900"
              afterSrc="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900"
              beforeLabel="Before - Your room"
              afterLabel="After - Modern"
            />
         </Reveal>
      </section>

      <ScrollStory />

      {/* STATS */}
      <section className="px-6 py-14 max-w-6xl mx-auto border-t border-white/5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <StatCounter value={12400} suffix="+" label="Rooms redesigned" />
          <StatCounter value={7} label="Design styles" />
          <StatCounter value={98} suffix="%" label="Would recommend" />
          <StatCounter value={3} label="Free credits to start" />
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="px-6 py-20 max-w-6xl mx-auto border-t border-white/5">
        <Reveal>
          <h2 className="font-display text-3xl text-paper mb-12">How it works</h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-10">
          {STEPS.map((step, i) => (
            <Reveal key={step.n} delay={i * 0.12}>
              <span className="font-mono text-sm text-gold">{step.n}</span>
              <h3 className="font-display text-xl text-paper mt-3 mb-2">{step.title}</h3>
              <p className="text-paper/60 text-sm leading-relaxed">{step.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* STYLES */}
      <section id="styles" className="px-6 py-20 max-w-6xl mx-auto border-t border-white/5">
        <Reveal>
          <h2 className="font-display text-3xl text-paper mb-2">Seven styles, one room</h2>
          <p className="text-paper/60 mb-10">Every redesign comes with a palette and shopping list tailored to it.</p>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {STYLES.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.06} y={16}>
              <Link to={`/styles/${s.slug}`} className="block">
                <TiltCard className="group relative rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-md cursor-pointer">
                  <img src={s.cover} alt={s.name} className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-4">
                    <p className="font-display text-lg text-paper">{s.name}</p>
                    <p className="text-paper/60 text-xs">{s.tagline}</p>
                  </div>
                  <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-ink/60 border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-paper text-xs">→</span>
                  </div>
                </TiltCard>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <Testimonials />

      {/* PRICING PREVIEW */}
      <section id="pricing" className="px-6 py-20 max-w-6xl mx-auto border-t border-white/5">
        <Reveal>
          <h2 className="font-display text-3xl text-paper mb-12">Simple, credit-based pricing</h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: 'Free', price: '$0', credits: '3 redesigns', cta: 'Start free', highlight: false },
            { name: 'Pro', price: '$19/mo', credits: '50 redesigns', cta: 'Go Pro', highlight: true },
            { name: 'Studio', price: '$49/mo', credits: '200 redesigns + white-label', cta: 'Go Studio', highlight: false },
          ].map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.1}>
              <TiltCard
                tiltStrength={4}
                className={`rounded-2xl p-8 border h-full backdrop-blur-md ${
                  plan.highlight ? 'border-emerald bg-emerald/10' : 'border-white/10 bg-white/5'
                }`}
              >
                <p className="font-display text-xl text-paper mb-1">{plan.name}</p>
                <p className="font-display text-3xl text-paper mb-4">{plan.price}</p>
                <p className="text-paper/60 text-sm mb-6">{plan.credits}</p>
                <MotionButton
                  as={Link}
                  to="/signup"
                  className={`block text-center py-2.5 rounded-full text-sm font-medium ${
                    plan.highlight ? 'bg-emerald text-paper' : 'bg-white/5 text-paper'
                  }`}
                >
                  {plan.cta}
                </MotionButton>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
