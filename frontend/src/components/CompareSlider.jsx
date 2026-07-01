import { useRef, useState, useCallback } from 'react';

export default function CompareSlider({ beforeSrc, afterSrc, beforeLabel = 'Before', afterLabel = 'After' }) {
  const containerRef = useRef(null);
  const [position, setPosition] = useState(50);
  const dragging = useRef(false);

  const updatePosition = useCallback((clientX) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, pct)));
  }, []);

  const onPointerDown = (e) => {
    dragging.current = true;
    updatePosition(e.clientX);
  };
  const onPointerMove = (e) => {
    if (!dragging.current) return;
    updatePosition(e.clientX);
  };
  const onPointerUp = () => {
    dragging.current = false;
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 select-none cursor-ew-resize"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
    >
      <img src={beforeSrc} alt={beforeLabel} className="absolute inset-0 w-full h-full object-cover" draggable={false} />

      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img src={afterSrc} alt={afterLabel} className="absolute inset-0 w-full h-full object-cover" draggable={false} />
      </div>

      {/* blueprint-line wipe divider */}
      <div
        className="absolute top-0 bottom-0 w-px bg-gold/80"
        style={{ left: `${position}%`, boxShadow: '0 0 12px 1px rgba(201,164,104,0.5)' }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 left-1/2 w-9 h-9 rounded-full bg-ink border border-gold/70 flex items-center justify-center">
          <span className="text-gold text-xs font-mono">↔</span>
        </div>
      </div>

      <span className="absolute top-3 left-3 text-[11px] font-mono uppercase tracking-wide bg-ink/70 text-paper/80 px-2 py-1 rounded">
        {beforeLabel}
      </span>
      <span className="absolute top-3 right-3 text-[11px] font-mono uppercase tracking-wide bg-ink/70 text-paper/80 px-2 py-1 rounded">
        {afterLabel}
      </span>
    </div>
  );
}
