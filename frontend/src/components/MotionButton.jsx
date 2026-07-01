import { motion } from 'framer-motion';

// Drop-in replacement for a styled button/link with a magnetic hover feel.
// Pass `as` to render as a Link (react-router) or plain button.
export default function MotionButton({ as: Component = 'button', className = '', children, ...props }) {
  const MotionComp = motion.create ? motion.create(Component) : motion(Component);
  return (
    <MotionComp
      whileHover={{ scale: 1.035, y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className={className}
      {...props}
    >
      {children}
    </MotionComp>
  );
}
