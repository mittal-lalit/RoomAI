import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'How it works', href: '/#how-it-works' },
      { label: 'Pricing', to: '/pricing' },
      { label: 'Compare', to: '/compare' },
      { label: 'Start free', to: '/signup' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Inspiration', to: '/inspiration' },
      { label: 'Careers', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'FAQ', to: '/faq' },
      { label: 'Help center', href: '#' },
      { label: 'API docs', href: '#' },
      { label: 'Status', href: '#' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy policy', href: '#' },
      { label: 'Terms of service', href: '#' },
      { label: 'Cookie policy', href: '#' },
    ],
  },
];

const SOCIALS = [
  { label: 'Instagram', href: '#' },
  { label: 'X', href: '#' },
  { label: 'Pinterest', href: '#' },
  { label: 'LinkedIn', href: '#' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 mt-10">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10 mb-14">
          <div className="col-span-2">
            <Link to="/" className="font-display text-xl text-paper inline-block mb-3">
              Room<span className="text-emerald">AI</span>
            </Link>
            <p className="text-paper/50 text-sm max-w-xs leading-relaxed">
              Upload a photo, pick a style, see your room redesigned by AI —
              with a color palette and shopping list to match.
            </p>
            <div className="flex items-center gap-3 mt-5">
              {SOCIALS.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  whileHover={{ y: -2, color: '#F2EDE4' }}
                  className="text-paper/40 text-xs font-mono uppercase tracking-wide"
                >
                  {s.label}
                </motion.a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="font-mono text-xs uppercase tracking-wide text-gold mb-4">{col.title}</p>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.to ? (
                      <Link to={link.to} className="text-paper/60 text-sm hover:text-paper transition-colors">
                        {link.label}
                      </Link>
                    ) : (
                      <a href={link.href} className="text-paper/60 text-sm hover:text-paper transition-colors">
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-8 border-t border-white/5 text-paper/40 text-xs">
          <span>© 2026 RoomAI. All rights reserved.</span>
          <span className="font-mono">Made for rooms that deserve better.</span>
        </div>
      </div>
    </footer>
  );
}
