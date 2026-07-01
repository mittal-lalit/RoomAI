import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import BlueprintGrid from './BlueprintGrid';

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen bg-ink flex items-center justify-center px-6 relative overflow-hidden">
      <BlueprintGrid className="opacity-60" />
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-sm"
      >
        <Link to="/" className="font-display text-xl text-paper block text-center mb-8">
          Room<span className="text-emerald">AI</span>
        </Link>
        <div className="bg-surface border border-white/10 rounded-2xl p-8">
          <h1 className="font-display text-2xl text-paper mb-1">{title}</h1>
          {subtitle && <p className="text-paper/60 text-sm mb-6">{subtitle}</p>}
          {children}
        </div>
        {footer && <div className="text-center mt-6 text-sm text-paper/60">{footer}</div>}
      </motion.div>
    </div>
  );
}
