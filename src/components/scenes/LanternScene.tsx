import { useState } from 'react';
import { motion } from 'framer-motion';
import { HeartLantern } from '../CardIllustrations';
import { LANTERN_SCENE_CONTENT } from '../../data/universeContent';

interface LanternSceneProps {
  onRelease: () => void;
}

const AMBIENT_LANTERNS = [
  { left: '6%', delay: 0.2, dur: 11.5, drift: 22, scale: 0.24, opacity: 0.62 },
  { left: '14%', delay: 2.1, dur: 13.0, drift: -16, scale: 0.19, opacity: 0.52 },
  { left: '22%', delay: 0.8, dur: 12.2, drift: 18, scale: 0.28, opacity: 0.68 },
  { left: '31%', delay: 3.4, dur: 14.0, drift: -14, scale: 0.21, opacity: 0.55 },
  { left: '42%', delay: 1.5, dur: 12.6, drift: 14, scale: 0.17, opacity: 0.45 },
  { left: '58%', delay: 0.4, dur: 13.4, drift: -20, scale: 0.22, opacity: 0.58 },
  { left: '67%', delay: 2.8, dur: 11.8, drift: 24, scale: 0.27, opacity: 0.65 },
  { left: '76%', delay: 1.1, dur: 14.2, drift: -12, scale: 0.2, opacity: 0.5 },
  { left: '84%', delay: 3.9, dur: 12.4, drift: -18, scale: 0.25, opacity: 0.62 },
  { left: '92%', delay: 0.9, dur: 13.6, drift: -22, scale: 0.18, opacity: 0.48 },
];

export function LanternScene({ onRelease }: LanternSceneProps) {
  const [releasing, setReleasing] = useState(false);

  const handleRelease = () => {
    if (releasing) return;
    setReleasing(true);
    window.setTimeout(() => {
      onRelease();
    }, 620);
  };

  return (
    <section
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-6 py-16 text-center"
      aria-label="Release the heart sky lantern"
    >
      {/* Ambient floating lanterns across the blue sky (lightweight GPU-composited boxes) */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        {AMBIENT_LANTERNS.map((l, idx) => (
          <div
            key={idx}
            className="absolute -bottom-16"
            style={
              {
                left: l.left,
                '--drift-x': `${l.drift}px`,
                '--max-opacity': l.opacity,
                animation: `ambientLanternRise ${l.dur}s linear ${l.delay}s infinite`,
              } as React.CSSProperties
            }
          >
            <div
              className="rounded-b-md rounded-t-sm"
              style={{
                width: Math.round(115 * l.scale),
                height: Math.round(145 * l.scale),
                background:
                  'linear-gradient(180deg, #ffcb6b 0%, #ffeab0 46%, #fff8dc 80%, #ffbd57 100%)',
                boxShadow: '0 0 18px rgba(255, 190, 82, 0.55)',
              }}
            />
          </div>
        ))}
      </div>

      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="card-text-glow relative z-10 text-2xl font-semibold tracking-tight text-white sm:text-4xl"
      >
        {LANTERN_SCENE_CONTENT.heading}
      </motion.h2>

      <div className="relative z-10 my-10 flex items-center justify-center sm:my-12">
        {/* Soft golden atmospheric aura */}
        <div
          className="animate-soft-glow pointer-events-none absolute h-64 w-64 rounded-full blur-3xl sm:h-80 sm:w-80"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 198, 92, 0.42) 0%, rgba(255, 152, 72, 0.16) 45%, transparent 72%)',
          }}
          aria-hidden="true"
        />

        <motion.button
          type="button"
          onClick={handleRelease}
          aria-label="Tap the heart lantern to open your note"
          initial={{ opacity: 0, scale: 0.88, y: 18 }}
          animate={
            releasing
              ? { opacity: 0, scale: 1.06, y: -180 }
              : { opacity: 1, scale: 1, y: 0 }
          }
          transition={{ duration: releasing ? 0.65 : 0.85, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="animate-gentle-hover relative cursor-pointer rounded-full p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9e39e]"
        >
          <HeartLantern
            className="h-52 w-40 sm:h-64 sm:w-48"
            glowStrength={releasing ? 'high' : 'normal'}
          />
        </motion.button>
      </div>

      <motion.button
        type="button"
        onClick={handleRelease}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.9 }}
        transition={{ delay: 0.45, duration: 0.6 }}
        className="relative z-10 min-h-[44px] rounded-full px-5 py-2 text-xs font-medium tracking-wide text-[#e8eeff] underline-offset-4 transition-colors hover:text-[#f9e39e] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9e39e]"
      >
        {LANTERN_SCENE_CONTENT.hint}
      </motion.button>
    </section>
  );
}
