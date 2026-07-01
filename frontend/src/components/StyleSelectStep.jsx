const STYLES = [
  { name: 'Modern', img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=300' },
  { name: 'Scandinavian', img: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=300' },
  { name: 'Boho', img: 'https://images.unsplash.com/photo-1522444195799-478538b28823?w=300' },
  { name: 'Minimalist', img: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=300' },
  { name: 'Industrial', img: 'https://images.unsplash.com/photo-1505873242700-f289a29e1e0f?w=300' },
  { name: 'Luxury', img: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=300' },
  { name: 'Coastal', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=300' },
];

export default function StyleSelectStep({ selected, onSelect }) {
  return (
    <div>
      <h2 className="font-display text-2xl text-paper mb-1">Choose a style</h2>
      <p className="text-paper/60 text-sm mb-6">Pick the direction you want your room redesigned in.</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {STYLES.map((style) => {
          const active = selected === style.name;
          return (
            <button
              key={style.name}
              onClick={() => onSelect(style.name)}
              className={`relative rounded-xl overflow-hidden border-2 transition-colors text-left ${
                active ? 'border-emerald' : 'border-transparent hover:border-white/20'
              }`}
            >
              <img src={style.img} alt={style.name} className="w-full h-28 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 to-transparent" />
              <span className="absolute bottom-2 left-2.5 text-sm font-display text-paper">{style.name}</span>
              {active && (
                <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-emerald flex items-center justify-center text-paper text-xs">
                  ✓
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
