import { motion } from 'framer-motion';
import Reveal from './Reveal';
import TiltCard from './TiltCard';

const REVIEWS = [
  {
    name: 'Priya Nair',
    role: 'Homeowner',
    quote: 'I redesigned my living room three times before picking paint colors — for free, in an afternoon.',
    avatarColor: '#2F6F5E',
  },
  {
    name: 'Marcus Webb',
    role: 'Real Estate Agent',
    quote: 'Virtual staging that used to take my photographer two days now takes me two minutes per listing.',
    avatarColor: '#C9A468',
  },
  {
    name: 'Elena Ruiz',
    role: 'Interior Designer',
    quote: 'I show clients three styles before our first call. It closes the gap between "I like it" and signing.',
    avatarColor: '#C76B4A',
  },
];

export default function Testimonials() {
  return (
    <section className="px-6 py-20 max-w-6xl mx-auto border-t border-white/5">
      <Reveal>
        <h2 className="font-display text-3xl text-paper mb-2">What people are saying</h2>
        <p className="text-paper/60 mb-10">Homeowners, agents, and designers all use RoomAI differently.</p>
      </Reveal>
      <div className="grid md:grid-cols-3 gap-6">
        {REVIEWS.map((r, i) => (
          <Reveal key={r.name} delay={i * 0.1}>
            <TiltCard tiltStrength={4} className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 h-full flex flex-col">
              <p className="text-paper/80 text-sm leading-relaxed mb-6 flex-1">&ldquo;{r.quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-ink text-sm font-display font-bold"
                  style={{ backgroundColor: r.avatarColor }}
                >
                  {r.name.charAt(0)}
                </div>
                <div>
                  <p className="text-paper text-sm font-medium">{r.name}</p>
                  <p className="text-paper/50 text-xs">{r.role}</p>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
