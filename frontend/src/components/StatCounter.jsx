import { useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';

export default function StatCounter({ value, suffix = '', label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { stiffness: 50, damping: 20 });
  const nodeRef = useRef(null);

  useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, value, motionValue]);

  useEffect(() => {
    const unsubscribe = spring.on('change', (v) => {
      if (nodeRef.current) nodeRef.current.textContent = Math.round(v).toLocaleString() + suffix;
    });
    return unsubscribe;
  }, [spring, suffix]);

  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
      <p className="font-display text-4xl text-paper">
        <span ref={nodeRef}>0{suffix}</span>
      </p>
      <p className="text-paper/50 text-sm font-mono mt-1">{label}</p>
    </motion.div>
  );
}
