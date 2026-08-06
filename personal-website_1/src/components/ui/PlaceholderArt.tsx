import { useId } from 'react';

type Accent = 'blue' | 'violet' | 'teal' | 'rose' | 'amber';

const accentStops: Record<Accent, [string, string]> = {
  blue: ['#0A84FF', '#5AC8FA'],
  violet: ['#7C6CF6', '#A78BFA'],
  teal: ['#14B8A6', '#5EEAD4'],
  rose: ['#FB7185', '#F9A8D4'],
  amber: ['#F59E0B', '#FCD34D'],
};

interface PlaceholderArtProps {
  accent: Accent;
  label: string;
  className?: string;
}

/**
 * Generates a unique abstract gradient "product shot" entirely in SVG —
 * no network request, no external image license, instantly swappable.
 * Drop a real screenshot in later by replacing the <img>/component usage.
 */
export function PlaceholderArt({ accent, label, className }: PlaceholderArtProps) {
  const uid = useId().replace(/:/g, '');
  const [from, to] = accentStops[accent];

  return (
    <svg
      viewBox="0 0 480 300"
      className={className}
      role="img"
      aria-label={`Abstract cover artwork for ${label}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FBFAF7" />
          <stop offset="100%" stopColor="#F0EDE5" />
        </linearGradient>
        <radialGradient id={`glow-${uid}`} cx="30%" cy="20%" r="75%">
          <stop offset="0%" stopColor={from} stopOpacity="0.35" />
          <stop offset="100%" stopColor={from} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`shape-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
        <filter id={`blur-${uid}`}>
          <feGaussianBlur stdDeviation="18" />
        </filter>
      </defs>

      <rect width="480" height="300" fill={`url(#bg-${uid})`} />
      <rect width="480" height="300" fill={`url(#glow-${uid})`} />

      {/* Faint grid to suggest an interface/product context */}
      <g stroke="#1A1A1A" strokeOpacity="0.05">
        {Array.from({ length: 7 }).map((_, i) => (
          <line key={`v-${i}`} x1={i * 80} y1="0" x2={i * 80} y2="300" />
        ))}
        {Array.from({ length: 5 }).map((_, i) => (
          <line key={`h-${i}`} x1="0" y1={i * 75} x2="480" y2={i * 75} />
        ))}
      </g>

      {/* Signature floating shapes */}
      <circle cx="120" cy="230" r="70" fill={`url(#shape-${uid})`} opacity="0.22" filter={`url(#blur-${uid})`} />
      <rect
        x="260"
        y="60"
        width="150"
        height="150"
        rx="32"
        fill={`url(#shape-${uid})`}
        opacity="0.85"
        transform="rotate(18 335 135)"
      />
      <circle cx="370" cy="220" r="10" fill={to} />
      <circle cx="90" cy="70" r="6" fill={from} opacity="0.8" />
    </svg>
  );
}
