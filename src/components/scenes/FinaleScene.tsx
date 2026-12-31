import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { FINALE_SCENE_CONTENT } from '../../data/universeContent';

interface FinaleSceneProps {
  onFireBurst: (nx: number, ny: number) => void;
  onReplay: () => void;
  onOpenFullLetter: () => void;
}

export function FinaleScene({ onFireBurst, onReplay, onOpenFullLetter }: FinaleSceneProps) {
  const [stage, setStage] = useState<0 | 1 | 2>(0);

  useEffect(() => {
    const t1 = window.setTimeout(() => setStage(1), 2400);
    const t2 = window.setTimeout(() => {
      setStage(2);
      onFireBurst(0.28, 0.25);
      onFireBurst(0.72, 0.22);
      window.setTimeout(() => onFireBurst(0.5, 0.16), 340);
    }, 4100);

    const ambientBursts = window.setInterval(() => {
      onFireBurst(0.18 + Math.random() * 0.64, 0.14 + Math.random() * 0.28);
    }, 2600);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearInterval(ambientBursts);
    };
  }, [onFireBurst]);

  const handleSkyClick = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button')) return;
    onFireBurst(e.clientX / window.innerWidth, e.clientY / window.innerHeight);
  };

  return (
    <section
      onClick={handleSkyClick}
      className="relative flex min-h-[100svh] w-full cursor-pointer flex-col items-center justify-center px-6 py-16 text-center"
      aria-label="Happy New Year 2027 finale"
    >
      <div className="relative mx-auto flex max-w-2xl flex-col items-center">
        {stage === 0 && (
          <motion.div
            key="finale-lead"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="space-y-1.5"
          >
            {FINALE_SCENE_CONTENT.leadLines.map((line, i) => (
              <motion.p
                key={line}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.34, duration: 0.65 }}
                className="card-text-glow text-2xl font-semibold text-white sm:text-4xl"
              >
                {line}
              </motion.p>
            ))}
          </motion.div>
        )}

        {stage === 1 && (
          <motion.p
            key="finale-bridge"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="gold-text-glow font-display text-3xl italic text-[#fff8e0] sm:text-5xl"
          >
            {FINALE_SCENE_CONTENT.bridgeLine}
          </motion.p>
        )}

        {stage === 2 && (
          <motion.div
            key="finale-grand"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <p className="text-sm font-medium tracking-wide text-[#e2ebff]/85 sm:text-base">
              {FINALE_SCENE_CONTENT.bridgeLine}
            </p>

            <h2 className="card-text-glow mt-4 text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl">
              {FINALE_SCENE_CONTENT.mainLine1}
              <span className="gold-text-glow mt-1 block text-[#f9e39e]">
                {FINALE_SCENE_CONTENT.mainLine2}
              </span>
            </h2>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#ecf1ff]/95 sm:text-base">
              {FINALE_SCENE_CONTENT.subLine}
            </p>

            <p className="mt-3 font-display text-2xl italic text-[#fff3cb] sm:text-3xl">
              {FINALE_SCENE_CONTENT.greeting}
            </p>

            <p className="mt-3 font-display text-xl italic text-[#f9e39e]/95 sm:text-2xl">
              {FINALE_SCENE_CONTENT.signature}
            </p>

            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onReplay}
                className="cta-glow-pill inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9e39e]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>{FINALE_SCENE_CONTENT.replayLabel}</span>
              </button>

              <button
                type="button"
                onClick={onOpenFullLetter}
                className="cta-glass-pill min-h-[48px] rounded-full px-6 py-3 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9e39e]"
              >
                {FINALE_SCENE_CONTENT.letterLabel}
              </button>
            </div>

            <p className="mt-5 text-[11px] tracking-wide text-[#dce6ff]/72">
              {FINALE_SCENE_CONTENT.tapHint}
            </p>
          </motion.div>
        )}
      </div>

      {/* Skip straight to finale if still on lead lines */}
      {stage < 2 && (
        <button
          type="button"
          onClick={() => {
            setStage(2);
            onFireBurst(0.32, 0.24);
            onFireBurst(0.68, 0.24);
          }}
          className="absolute bottom-8 text-xs font-medium text-white/60 transition-colors hover:text-white"
        >
          Skip ahead
        </button>
      )}
    </section>
  );
}
