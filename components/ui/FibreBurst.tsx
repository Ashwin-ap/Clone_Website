/** Glowing blue fibre-optic burst fanning upward — decoration for the dark
 * "backbone of global commerce" section. */
export default function FibreBurst({ className = "" }: { className?: string }) {
  const lines = Array.from({ length: 60 });
  return (
    <svg
      viewBox="0 0 800 400"
      className={className}
      aria-hidden
      preserveAspectRatio="xMidYMax meet"
    >
      <defs>
        <linearGradient id="fibre" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#4f8bff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#a5c8ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {lines.map((_, i) => {
        const spread = (i / (lines.length - 1) - 0.5) * 2; // -1..1
        const x2 = 400 + spread * 520;
        const len = 260 - Math.abs(spread) * 90;
        const y2 = 400 - len;
        return (
          <line
            key={i}
            x1="400"
            y1="400"
            x2={x2}
            y2={y2}
            stroke="url(#fibre)"
            strokeWidth={0.8}
          />
        );
      })}
    </svg>
  );
}
