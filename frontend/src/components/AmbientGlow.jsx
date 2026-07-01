import { motion } from 'framer-motion';

export default function AmbientGlow({ className = '' }) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <motion.div
        className="absolute w-[36rem] h-[36rem] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(47,111,94,0.25), transparent 70%)', top: '-10%', left: '-10%' }}
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-[28rem] h-[28rem] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(201,164,104,0.18), transparent 70%)', bottom: '-10%', right: '-5%' }}
        animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}
