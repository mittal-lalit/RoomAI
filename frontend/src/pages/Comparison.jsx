import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Reveal from '../components/Reveal';
import MotionButton from '../components/MotionButton';

const ROWS = [
  { label: 'Time to see a result', roomai: 'Under 1 minute', designer: '1\u20132 weeks', diy: 'Hours of searching' },
  { label: 'Typical cost', roomai: 'Free \u2013 $19/mo', designer: '$50\u2013$200/hr', diy: 'Free, but risky purchases' },
  { label: 'Personalized to your room', roomai: true, designer: true, diy: false },
  { label: 'Color palette included', roomai: true, designer: true, diy: false },
  { label: 'Shopping suggestions', roomai: true, designer: 'Sometimes', diy: false },
  { label: 'No scheduling required', roomai: true, designer: false, diy: true },
  { label: 'Multiple styles to compare', roomai: true, designer: 'Limited', diy: false },
];

function Cell({ value }) {
  if (value === true) return <span className="text-emerald text-lg">✓</span>;
  if (value === false) return <span className="text-paper/20 text-lg">—</span>;
  return <span className="text-paper/70 text-sm">{value}</span>;
}

export default function Comparison() {
  return (
    <div className="min-h-screen bg-ink">
      <Navbar />

      <section className="px-6 pt-8 pb-12 max-w-5xl mx-auto text-center">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-gold mb-4">Compare</p>
          <h1 className="font-display text-4xl text-paper mb-3">RoomAI vs. the alternatives</h1>
          <p className="text-paper/60 max-w-xl mx-auto">
            Hiring a designer and DIY guesswork both work \u2014 they're just slower or riskier than seeing the result first.
          </p>
        </Reveal>
      </section>

      <section className="px-6 pb-20 max-w-5xl mx-auto">
        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-white/10 overflow-hidden">
            <div className="grid grid-cols-4 bg-white/5">
              <div className="p-4"></div>
              <div className="p-4 text-center border-l border-white/10 bg-emerald/15">
                <p className="font-display text-paper">RoomAI</p>
              </div>
              <div className="p-4 text-center border-l border-white/10">
                <p className="font-display text-paper/70">Interior Designer</p>
              </div>
              <div className="p-4 text-center border-l border-white/10">
                <p className="font-display text-paper/70">DIY</p>
              </div>
            </div>
            {ROWS.map((row, i) => (
              <div key={row.label} className={`grid grid-cols-4 ${i % 2 === 0 ? 'bg-white/[0.02]' : ''}`}>
                <div className="p-4 text-paper/80 text-sm">{row.label}</div>
                <div className="p-4 text-center border-l border-white/10 bg-emerald/5">
                  <Cell value={row.roomai} />
                </div>
                <div className="p-4 text-center border-l border-white/10">
                  <Cell value={row.designer} />
                </div>
                <div className="p-4 text-center border-l border-white/10">
                  <Cell value={row.diy} />
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15} className="text-center mt-12">
          <MotionButton as={Link} to="/signup" className="inline-block px-7 py-3 rounded-full bg-emerald text-paper font-medium">
            Try RoomAI free
          </MotionButton>
        </Reveal>
      </section>

      <Footer />
    </div>
  );
}
