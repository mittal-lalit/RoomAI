import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import MotionButton from './MotionButton';

export default function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative z-10 max-w-6xl mx-auto px-6 py-6 flex items-center justify-between"
    >
      <Link to="/" className="font-display text-xl tracking-tight text-paper">
        Room<span className="text-emerald">AI</span>
      </Link>
      <nav className="hidden md:flex items-center gap-7 text-sm text-paper/70 font-body">
        <a href="#how-it-works" className="hover:text-paper transition-colors">How it works</a>
        <Link to="/inspiration" className="hover:text-paper transition-colors">Inspiration</Link>
        <Link to="/pricing" className="hover:text-paper transition-colors">Pricing</Link>
        <Link to="/login" className="hover:text-paper transition-colors">Log in</Link>
      </nav>
      <MotionButton
        as={Link}
        to="/signup"
        className="font-body text-xs sm:text-sm px-3.5 sm:px-4 py-2 rounded-full bg-emerald text-paper inline-block whitespace-nowrap"
      >
        Start free
      </MotionButton>
    </motion.header>
  );
}
