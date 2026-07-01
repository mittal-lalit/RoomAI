import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import PageTransition from './PageTransition';

export default function AppShell({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-ink">
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="border-b border-white/5 px-6 py-4 flex flex-wrap items-center justify-between gap-3 max-w-6xl mx-auto"
      >
        <Link to="/dashboard" className="font-display text-lg text-paper">
          Room<span className="text-emerald">AI</span>
        </Link>
        <div className="flex items-center gap-3 sm:gap-5 flex-wrap">
          <motion.span
            key={user?.credits_remaining}
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            className="font-mono text-xs text-gold border border-gold/30 rounded-full px-3 py-1.5 whitespace-nowrap"
          >
            {user?.credits_remaining ?? '—'} credits
          </motion.span>
          <Link to="/pricing" className="text-sm text-paper/60 hover:text-paper transition-colors">
            Upgrade
          </Link>
          <Link to="/account" className="text-sm text-paper/60 hover:text-paper transition-colors">
            {user?.name?.split(' ')[0]}
          </Link>
          <button onClick={handleLogout} className="text-sm text-paper/40 hover:text-paper/70 transition-colors">
            Log out
          </button>
        </div>
      </motion.header>
      <main className="max-w-6xl mx-auto px-6 py-10">
        <PageTransition>{children}</PageTransition>
      </main>
    </div>
  );
}
