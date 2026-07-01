// A faint architectural floor-plan grid that lives behind the hero.
// Grounds the page in the subject's own world (blueprints/floor plans)
// instead of a generic gradient mesh.
export default function BlueprintGrid({ className = '' }) {
  return (
    <svg
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      preserveAspectRatio="none"
      viewBox="0 0 1200 800"
      aria-hidden="true"
    >
      <defs>
        <pattern id="bp-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M0 0H40V40" fill="none" stroke="#2F6F5E" strokeOpacity="0.08" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="1200" height="800" fill="url(#bp-grid)" />

      {/* Suggestive "floor plan" lines — a partial room outline */}
      <g stroke="#C9A468" strokeOpacity="0.18" strokeWidth="1.5" fill="none">
        <rect x="160" y="120" width="380" height="280" />
        <line x1="160" y1="260" x2="540" y2="260" />
        <rect x="620" y="420" width="420" height="260" />
        <path d="M540 260 Q 580 260 580 220" />
        <circle cx="200" cy="160" r="3" fill="#C9A468" fillOpacity="0.4" />
        <circle cx="660" cy="460" r="3" fill="#C9A468" fillOpacity="0.4" />
      </g>
    </svg>
  );
}
