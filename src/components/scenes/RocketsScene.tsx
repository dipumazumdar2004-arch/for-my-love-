import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { FireworkRocketSvg } from '../CardIllustrations';
import { ROCKETS_CONTENT } from '../../data/universeContent';
import { allRocketsLaunched, computeRocketFlightVector } from '../../utils/cardLogic';

interface RocketsSceneProps {
  onFireBurst: (nx: number, ny: number, palette: string[]) => void;
  onNext: () => void;
}

const ROCKET_BURST_COLORS: Record<'crimson' | 'indigo' | 'coral', string[]> = {
  crimson: ['#ff9ea9', '#fff2bf', '#ffffff', '#ff6478'],
  indigo: ['#d4c8ff', '#ffffff', '#f9e39e', '#9cb4ff'],
  coral: ['#ffd09e', '#fff5cc', '#f4a8c4', '#ffffff'],
};

export function RocketsScene({ onFireBurst, onNext }: RocketsSceneProps) {
  const [ignitingIds, setIgnitingIds] = useState<string[]>([]);
  const [launchedIds, setLaunchedIds] = useState<string[]>([]);
  const [latestWish, setLatestWish] = useState<{ label: string; subtext: string } | null>(null);

  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const rockets = ROCKETS_CONTENT.rockets;
  const completed = allRocketsLaunched(launchedIds, rockets.length);

  const launchRocket = (rocketId: string, index: number) => {
    if (ignitingIds.includes(rocketId) || launchedIds.includes(rocketId)) return;
    const rocket = rockets[index];

    // Phase 1: vibrate & ignite fuse first
    setIgnitingIds((prev) => [...prev, rocketId]);

    // Phase 2: blast off straight along tilted axis after 560ms rumble
    const launchTimer = window.setTimeout(() => {
      setIgnitingIds((prev) => prev.filter((id) => id !== rocketId));
      setLaunchedIds((prev) => [...prev, rocketId]);
      setLatestWish({ label: rocket.label, subtext: rocket.subtext });

      const targetX = index === 0 ? 0.24 : index === 1 ? 0.5 : 0.76;
      const targetY = index === 1 ? 0.16 : 0.24;
      const burst1 = window.setTimeout(() => {
        onFireBurst(targetX, targetY, ROCKET_BURST_COLORS[rocket.variant]);
      }, 390);
      const burst2 = window.setTimeout(() => {
        onFireBurst(
          targetX + (index === 0 ? -0.04 : index === 2 ? 0.04 : 0.05),
          targetY - 0.04,
          ROCKET_BURST_COLORS[rocket.variant]
        );
      }, 540);
      timersRef.current.push(burst1, burst2);
    }, 560);
    timersRef.current.push(launchTimer);
  };

  return (
    <section
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-between overflow-hidden px-6 pb-16 pt-24 text-center sm:pt-28"
      aria-label="Interactive New Year wish rockets"
    >
      {/* Top wish reveal heading */}
      <div className="relative z-10 min-h-[6.5rem] max-w-xl">
        <AnimatePresence mode="wait">
          {latestWish ? (
            <motion.div
              key={latestWish.label}
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="gold-text-glow text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                {latestWish.label}
              </h2>
              <p className="mt-2 text-sm text-[#e4ecff]/90 sm:text-base">
                {latestWish.subtext}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="rocket-prompt"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              <h2 className="card-text-glow text-2xl font-semibold tracking-tight text-white sm:text-4xl">
                {ROCKETS_CONTENT.heading}
              </h2>
              <p className="mt-2 text-xs text-[#dce6ff]/80 sm:text-sm">
                Light all three to fill the sky with wishes
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Three patterned firework rockets converging at one shared stick knot tied with a golden bow */}
      <div className="relative z-10 my-6 h-56 w-72 sm:h-64 sm:w-80">
        {rockets.map((rocket, index) => {
          const isIgniting = ignitingIds.includes(rocket.id);
          const isLaunched = launchedIds.includes(rocket.id);
          const isBusy = isIgniting || isLaunched;
          const { dx, dy } = computeRocketFlightVector(rocket.tilt, 580);
          const zClass = isIgniting ? 'z-20' : index === 1 ? 'z-10' : 'z-[5]';

          const animateState = isLaunched
            ? { opacity: 0, x: dx, y: dy, rotate: rocket.tilt, scale: 0.62 }
            : isIgniting
            ? {
                opacity: 1,
                x: [0, -2.5, 2.5, -2, 2, -3, 3, -1.5, 1.5, 0],
                y: [0, 1.5, -1.5, 2, -1, 1.5, -2, 1, -1, 0],
                rotate: [
                  rocket.tilt,
                  rocket.tilt - 3.6,
                  rocket.tilt + 3.6,
                  rocket.tilt - 3.0,
                  rocket.tilt + 3.0,
                  rocket.tilt - 4.2,
                  rocket.tilt + 4.2,
                  rocket.tilt - 2.4,
                  rocket.tilt + 2.4,
                  rocket.tilt,
                ],
                scale: [1, 1.03, 1.01, 1.04, 1.02, 1.05, 1.03, 1.05],
              }
            : { opacity: 1, x: 0, y: 0, rotate: rocket.tilt, scale: 1 };

          const transitionState = isLaunched
            ? { duration: 0.6, ease: [0.42, 0, 0.88, 0.25] as const }
            : isIgniting
            ? { duration: 0.56, ease: 'linear' as const }
            : { duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] as const };

          return (
            <motion.button
              key={rocket.id}
              type="button"
              onClick={() => launchRocket(rocket.id, index)}
              disabled={isBusy}
              aria-label={`Launch wish rocket: ${rocket.label}`}
              initial={{ opacity: 0, x: 0, y: 28, rotate: rocket.tilt, scale: 1 }}
              animate={animateState}
              transition={transitionState}
              whileHover={
                !isBusy
                  ? {
                      x: computeRocketFlightVector(rocket.tilt, 12).dx,
                      y: computeRocketFlightVector(rocket.tilt, 12).dy,
                      scale: 1.04,
                    }
                  : undefined
              }
              whileTap={!isBusy ? { scale: 0.95 } : undefined}
              className={`absolute bottom-0 left-1/2 -ml-12 w-24 rounded-xl p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9e39e] sm:-ml-[52px] sm:w-[104px] ${zClass} ${
                isBusy ? 'pointer-events-none' : 'cursor-pointer'
              }`}
              style={{ transformOrigin: '50% 92.9%' }}
            >
              <FireworkRocketSvg variant={rocket.variant} className="h-48 w-full sm:h-56" />

              {/* Bright sizzling fuse spark during vibration before takeoff */}
              {isIgniting && (
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{
                    scale: [0.9, 1.8, 1.2, 2.2, 1.4, 2.6],
                    opacity: [0.85, 1, 0.7, 1, 0.85, 1],
                  }}
                  transition={{ duration: 0.56, ease: 'easeInOut' }}
                  className="pointer-events-none absolute left-[55%] top-[70.6%] h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle, #ffffff 0%, #fff0ad 42%, #ff9d42 75%, transparent 100%)',
                    boxShadow: '0 0 22px rgba(255, 224, 122, 0.95)',
                  }}
                />
              )}
            </motion.button>
          );
        })}

        {/* Delicate golden bow tying all three stick endpoints at the exact shared knot */}
        <svg
          viewBox="0 0 120 36"
          className={`pointer-events-none absolute bottom-[2px] left-1/2 z-20 h-9 w-28 -translate-x-1/2 transition-opacity duration-500 ${
            completed ? 'opacity-0' : 'opacity-95'
          }`}
          aria-hidden="true"
        >
          <path
            d="M60 18 C40 4, 22 6, 26 20 C29 29, 48 24, 60 18 Z"
            fill="#f7dc88"
            stroke="#e3b652"
            strokeWidth="1"
          />
          <path
            d="M60 18 C80 4, 98 6, 94 20 C91 29, 72 24, 60 18 Z"
            fill="#f7dc88"
            stroke="#e3b652"
            strokeWidth="1"
          />
          <path d="M56 20 L48 34 M64 20 L72 34" stroke="#f7dc88" strokeWidth="4" strokeLinecap="round" />
          <circle cx="60" cy="18" r="5" fill="#fff3c4" />
        </svg>
      </div>

      {/* Bottom progress & next button */}
      <div className="relative z-10 flex min-h-[3.5rem] flex-col items-center gap-3">
        <AnimatePresence mode="wait">
          {completed ? (
            <motion.button
              key="next-promises"
              type="button"
              onClick={onNext}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="cta-glow-pill inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9e39e]"
            >
              <span>{ROCKETS_CONTENT.nextButtonLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </motion.button>
          ) : (
            <motion.p
              key="rocket-counter"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.82 }}
              exit={{ opacity: 0 }}
              className="tabular-nums text-xs font-medium tracking-wide text-[#dbe6ff]"
            >
              {launchedIds.length} of {rockets.length} wishes launched
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
