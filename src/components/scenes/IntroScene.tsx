import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { INTRO_SCENE_CONTENT } from '../../data/universeContent';

interface IntroSceneProps {
  skipTyping: boolean;
  onNext: () => void;
}

export function IntroScene({ skipTyping, onNext }: IntroSceneProps) {
  const fullSub = INTRO_SCENE_CONTENT.subtitle;
  const [typedLen, setTypedLen] = useState(skipTyping ? fullSub.length : 0);

  useEffect(() => {
    if (skipTyping) {
      setTypedLen(fullSub.length);
      return;
    }
    const startDelay = window.setTimeout(() => {
      const interval = window.setInterval(() => {
        setTypedLen((prev) => {
          if (prev >= fullSub.length) {
            window.clearInterval(interval);
            return prev;
          }
          return prev + 1;
        });
      }, 34);
      return () => window.clearInterval(interval);
    }, 520);
    return () => window.clearTimeout(startDelay);
  }, [skipTyping, fullSub.length]);

  const typingDone = typedLen >= fullSub.length;

  return (
    <section
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center px-6 py-16 text-center"
      aria-label="New Year greeting for Baby"
    >
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 0.85, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-[11px] font-semibold tracking-[0.26em] text-[#d6e2ff] sm:text-xs"
      >
        {INTRO_SCENE_CONTENT.kicker}
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="card-text-glow mt-3 text-4xl font-semibold leading-[1.06] tracking-tight text-white sm:text-6xl md:text-7xl"
      >
        {INTRO_SCENE_CONTENT.heading}
        <span className="mt-1 block font-display text-5xl font-medium italic tracking-normal text-[#fff7df] sm:text-7xl md:text-8xl">
          {INTRO_SCENE_CONTENT.nameScript}
        </span>
      </motion.h1>

      <p
        className="mt-7 min-h-[3.2rem] max-w-md text-sm font-medium leading-relaxed text-[#e6edff]/92 sm:text-base"
        aria-live="polite"
      >
        <span>{fullSub.slice(0, typedLen)}</span>
        {!typingDone && (
          <span
            className="animate-caret ml-0.5 inline-block h-[1em] w-[1.5px] translate-y-[0.14em] bg-[#f9e39e]"
            aria-hidden="true"
          />
        )}
      </p>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: typingDone || skipTyping ? 1 : 0.72, y: 0 }}
        transition={{ delay: 0.25, duration: 0.6 }}
        className="mt-9"
      >
        <button
          type="button"
          onClick={onNext}
          className="cta-glow-pill min-h-[48px] rounded-full px-8 py-3 text-sm font-semibold tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9e39e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1c3485]"
        >
          {INTRO_SCENE_CONTENT.buttonLabel}
        </button>
      </motion.div>
    </section>
  );
}
