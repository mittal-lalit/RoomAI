import { useState, useEffect } from 'react';

const MESSAGES = [
  'Analyzing your room…',
  'Mapping the floor plan…',
  'Applying your chosen style…',
  'Building your color palette…',
  'Finding furniture to match…',
];

export default function GeneratingState() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % MESSAGES.length);
    }, 1400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-24">
      <div className="relative w-16 h-16 mb-6">
        <div className="absolute inset-0 rounded-full border-2 border-white/10" />
        <div className="absolute inset-0 rounded-full border-2 border-t-emerald border-transparent animate-spin" />
      </div>
      <p className="font-mono text-sm text-paper/70 transition-opacity">{MESSAGES[index]}</p>
    </div>
  );
}
