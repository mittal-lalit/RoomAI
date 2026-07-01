import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Hero3D from './Hero3D';

const FRAMES = [
  {
    n: '01',
    title: 'Start with any room',
    body: 'A single photo is enough — RoomAI reconstructs the space and lighting automatically.',
    style: 'modern',
  },
  {
    n: '02',
    title: 'Pick a direction',
    body: 'Switch styles instantly and watch the materials, palette, and mood shift in real time.',
    style: 'boho',
  },
  {
    n: '03',
    title: 'Walk away with a plan',
    body: 'Every redesign ships with a usable palette and a shopping list — not just a pretty render.',
    style: 'luxury',
  },
];

export default function ScrollStory() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  // Map continuous scroll progress (0-1) to a discrete "active frame" index
  const frameIndexMV = useTransform(scrollYProgress, [0, 0.33, 0.34, 0.66, 0.67, 1], [0, 0, 1, 1, 2, 2]);

  return (
    <section ref={ref} className="relative" style={{ height: '110vh' }}>
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center w-full">
          <div className="relative aspect-square md:aspect-[4/3] order-2 md:order-1">
            <StoryHero3D frameIndexMV={frameIndexMV} />
          </div>

          <div className="order-1 md:order-2 relative h-64">
            {FRAMES.map((f, i) => (
              <StoryFrameText key={f.n} frame={f} index={i} frameIndexMV={frameIndexMV} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Bridges the continuous scroll-driven motion value to a plain React state
// string (the style slug), updating only when the rounded frame index
// actually changes so Hero3D doesn't re-render on every scroll pixel.
function StoryHero3D({ frameIndexMV }) {
  const [styleKey, setStyleKey] = useState(FRAMES[0].style);
  const lastRef = useRef(0);

  useEffect(() => {
    const unsub = frameIndexMV.on('change', (v) => {
      const idx = Math.round(v);
      if (idx !== lastRef.current) {
        lastRef.current = idx;
        setStyleKey(FRAMES[idx]?.style || FRAMES[0].style);
      }
    });
    return unsub;
  }, [frameIndexMV]);

  return <Hero3D styleKey={styleKey} draggable={false} />;
}

function StoryFrameText({ frame, index, frameIndexMV }) {
  const opacity = useTransform(frameIndexMV, (v) => (Math.round(v) === index ? 1 : 0));
  const y = useTransform(frameIndexMV, (v) => (Math.round(v) === index ? 0 : 16));

  return (
    <motion.div style={{ opacity, y }} className="absolute inset-0 flex flex-col justify-center">
      <span className="font-mono text-sm text-gold mb-3">{frame.n}</span>
      <h3 className="font-display text-3xl text-paper mb-4">{frame.title}</h3>
      <p className="text-paper/60 text-base max-w-sm leading-relaxed">{frame.body}</p>
    </motion.div>
  );
}
