import React from 'react';

interface HeartLanternProps {
  className?: string;
  showHeart?: boolean;
  glowStrength?: 'none' | 'normal' | 'high';
}

export function HeartLantern({
  className = 'h-48 w-36',
  showHeart = true,
  glowStrength = 'normal',
}: HeartLanternProps) {
  const glowClass =
    glowStrength === 'none'
      ? ''
      : glowStrength === 'high'
      ? 'drop-shadow-[0_0_44px_rgba(255,190,82,0.82)]'
      : 'drop-shadow-[0_0_30px_rgba(255,180,72,0.62)]';

  return (
    <svg
      viewBox="0 0 140 180"
      fill="none"
      className={`${className} ${glowClass}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="lanternBodyGrad" x1="70" y1="14" x2="70" y2="152" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffcf70" />
          <stop offset="42%" stopColor="#ffebb0" />
          <stop offset="76%" stopColor="#fff9de" />
          <stop offset="100%" stopColor="#ffc85f" />
        </linearGradient>
        <radialGradient id="lanternCoreGlow" cx="50%" cy="68%" r="48%">
          <stop offset="0%" stopColor="#fffef2" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#ffdf8a" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ff9e3d" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Lantern paper body */}
      <path
        d="M34 24 C34 14, 106 14, 106 24 L118 82 C121 102, 108 138, 92 150 L48 150 C32 138, 19 102, 22 82 Z"
        fill="url(#lanternBodyGrad)"
      />
      {/* Warm inner flame illumination */}
      <ellipse cx="70" cy="112" rx="34" ry="38" fill="url(#lanternCoreGlow)" />

      {/* Subtle paper rib lines */}
      <path
        d="M70 16 L70 150 M50 18 C42 64, 42 108, 56 150 M90 18 C98 64, 98 108, 84 150"
        stroke="#e09a3e"
        strokeOpacity="0.24"
        strokeWidth="1.2"
      />

      {/* Rim shadow at bottom */}
      <ellipse cx="70" cy="150" rx="22" ry="4.5" fill="#d9872b" fillOpacity="0.55" />
      <ellipse cx="70" cy="148.5" rx="11" ry="3.2" fill="#fff9db" />

      {/* Painted red heart on the front */}
      {showHeart && (
        <path
          d="M70 86 C70 86, 51 73, 51 59.5 C51 51.5, 57.5 46, 64.2 46 C67.5 46, 69.2 48.1, 70 50 C70.8 48.1, 72.5 46, 75.8 46 C82.5 46, 89 51.5, 89 59.5 C89 73, 70 86, 70 86 Z"
          fill="#ec4c4e"
          fillOpacity="0.92"
        />
      )}
    </svg>
  );
}

interface FireworkRocketSvgProps {
  variant: 'crimson' | 'indigo' | 'coral';
  className?: string;
}

export function FireworkRocketSvg({ variant, className = 'h-36 w-20' }: FireworkRocketSvgProps) {
  const coneColor =
    variant === 'crimson' ? '#d83a52' : variant === 'indigo' ? '#3a3480' : '#f29f6d';
  const bodyBg =
    variant === 'crimson' ? '#f74c5b' : variant === 'indigo' ? '#564eb2' : '#f4cf86';
  const stripeColor =
    variant === 'crimson' ? '#f7d9d9' : variant === 'indigo' ? '#f2ebff' : '#d96957';

  return (
    <svg viewBox="0 0 80 170" fill="none" className={className} aria-hidden="true">
      {/* Wooden stick */}
      <rect x="37" y="96" width="6" height="62" rx="3" fill="#e6cfa8" />
      <rect x="38.5" y="96" width="2" height="62" fill="#fff3dc" fillOpacity="0.6" />

      {/* Rocket nose cone */}
      <path d="M40 12 L62 46 L18 46 Z" fill={coneColor} />
      <path d="M40 12 L48 46 L32 46 Z" fill="#ffffff" fillOpacity="0.16" />

      {/* Rocket cylinder body */}
      <rect x="22" y="46" width="36" height="54" rx="3" fill={bodyBg} />

      {/* Pattern details per variant */}
      {variant === 'crimson' && (
        <path
          d="M22 56 L58 68 M22 72 L58 84 M22 88 L58 100"
          stroke={stripeColor}
          strokeWidth="4.5"
        />
      )}
      {variant === 'indigo' && (
        <g fill={stripeColor} fillOpacity="0.9">
          <rect x="28" y="54" width="6" height="6" rx="1" />
          <rect x="46" y="54" width="6" height="6" rx="1" />
          <rect x="37" y="65" width="6" height="6" rx="1" />
          <rect x="28" y="76" width="6" height="6" rx="1" />
          <rect x="46" y="76" width="6" height="6" rx="1" />
          <rect x="37" y="87" width="6" height="6" rx="1" />
        </g>
      )}
      {variant === 'coral' && (
        <g fill={stripeColor}>
          <path d="M40 52 L50 62 L40 72 L30 62 Z" />
          <path d="M40 76 L50 86 L40 96 L30 86 Z" />
        </g>
      )}

      {/* Gold bottom collar */}
      <rect x="20" y="96" width="40" height="6" rx="2" fill="#f2c97d" />

      {/* Fuse spark */}
      <path d="M40 102 Q34 114 44 120" stroke="#7c563a" strokeWidth="2" strokeLinecap="round" />
      <circle cx="44" cy="120" r="3.5" fill="#fff0ad" />
    </svg>
  );
}

export function PromiseCandleSvg({ className = 'h-32 w-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 150" fill="none" className={className} aria-hidden="true">
      {/* Glow at flame tip */}
      <circle cx="30" cy="24" r="18" fill="#ffe696" fillOpacity="0.32" />
      <path d="M30 8 C35 18, 38 24, 30 34 C22 24, 25 18, 30 8 Z" fill="#fff8d6" />
      <path d="M30 15 C33 21, 34 25, 30 31 C26 25, 27 21, 30 15 Z" fill="#ffbf47" />
      {/* Top wick */}
      <rect x="28.5" y="34" width="3" height="8" rx="1.5" fill="#6d4c36" />
      {/* Striped gold firework candle body */}
      <rect x="17" y="42" width="26" height="98" rx="5" fill="#f9e6b8" />
      <path
        d="M17 56 L43 68 M17 78 L43 90 M17 100 L43 112 M17 122 L43 134"
        stroke="#e09c3b"
        strokeWidth="6"
      />
      <rect x="17" y="42" width="6" height="98" rx="3" fill="#ffffff" fillOpacity="0.28" />
    </svg>
  );
}

export function ChampagneFluteSvg({
  className = 'h-48 w-20',
  bubblesActive = false,
}: {
  className?: string;
  bubblesActive?: boolean;
}) {
  return (
    <svg viewBox="0 0 80 210" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="champagneFill" x1="40" y1="36" x2="40" y2="118" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fff7cc" />
          <stop offset="45%" stopColor="#ffe58a" />
          <stop offset="100%" stopColor="#f0bd55" />
        </linearGradient>
        <linearGradient id="glassTint" x1="18" y1="12" x2="62" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="50%" stopColor="#dbe7ff" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.32" />
        </linearGradient>
      </defs>

      {/* Glass bowl outline */}
      <path
        d="M18 14 L62 14 L57 94 C55 110, 48 118, 40 118 C32 118, 25 110, 23 94 Z"
        fill="url(#glassTint)"
        stroke="#eef4ff"
        strokeOpacity="0.72"
        strokeWidth="1.6"
      />

      {/* Golden champagne liquid */}
      <path
        d="M21 40 Q40 45 59 40 L55.5 92 C54 106, 47.5 114, 40 114 C32.5 114, 26 106, 24.5 92 Z"
        fill="url(#champagneFill)"
      />
      {/* Liquid surface rim */}
      <ellipse cx="40" cy="40" rx="19" ry="3.2" fill="#fffbe0" />

      {/* Glass specular highlight */}
      <path d="M25 22 L28 92" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="2.4" strokeLinecap="round" />

      {/* Delicate bubbles */}
      <g fill="#ffffff" fillOpacity={bubblesActive ? 0.95 : 0.7}>
        <circle cx="34" cy="86" r="1.8" />
        <circle cx="44" cy="70" r="1.5" />
        <circle cx="38" cy="58" r="2.1" />
        <circle cx="47" cy="96" r="1.4" />
        <circle cx="33" cy="64" r="1.2" />
      </g>

      {/* Stem & base */}
      <rect x="37.8" y="118" width="4.4" height="68" fill="#e6eeff" fillOpacity="0.82" />
      <ellipse cx="40" cy="188" rx="22" ry="5.5" fill="#e6eeff" fillOpacity="0.78" />
      <ellipse cx="40" cy="187" rx="17" ry="3.2" fill="#ffffff" fillOpacity="0.45" />
    </svg>
  );
}
