import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Heart } from 'lucide-react';
import { HeartLantern } from '../CardIllustrations';
import { MemoryImage } from '../MemoryImage';
import { MANIFESTING_CONTENT, POLAROID_MEMORIES } from '../../data/universeContent';
import { nextPolaroidDrop } from '../../utils/cardLogic';

interface ManifestingSceneProps {
  onDrop: () => void;
  onNext: () => void;
}

export function ManifestingScene({ onDrop, onNext }: ManifestingSceneProps) {
  const total = POLAROID_MEMORIES.length;
  const [droppedCount, setDroppedCount] = useState(1);

  // Gently advance the first memory drop after entrance so it immediately feels alive
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDroppedCount((prev) => (prev === 1 ? 1 : prev));
    }, 900);
    return () => window.clearTimeout(timer);
  }, []);

  const allShown = droppedCount >= total;
  const visibleMemories = POLAROID_MEMORIES.slice(0, droppedCount);

  const handleRevealNext = () => {
    if (allShown) {
      onNext();
      return;
    }
    setDroppedCount((prev) => nextPolaroidDrop(prev, total));
    onDrop();
  };

  return (
    <section
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center px-5 pb-10 pt-16 text-center sm:pt-20"
      aria-label="More of these in 2027"
    >
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 0.85, y: 0 }}
        className="text-[11px] font-semibold tracking-[0.24em] text-[#d8e3ff]"
      >
        {MANIFESTING_CONTENT.kicker}
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.7 }}
        className="card-text-glow mt-1.5 text-2xl font-semibold tracking-tight text-white sm:text-4xl"
      >
        {MANIFESTING_CONTENT.heading}
      </motion.h2>

      {/* Signature Lantern dropping Polaroids (00:32-00:44 in video) */}
      <div className="relative mt-2 flex w-full max-w-md flex-col items-center sm:mt-3">
        <button
          type="button"
          onClick={handleRevealNext}
          aria-label={allShown ? 'Continue to finale' : 'Drop next memory Polaroid'}
          className="group relative z-20 flex cursor-pointer flex-col items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9e39e]"
        >
          <div className="animate-gentle-hover">
            <HeartLantern className="h-20 w-16 sm:h-22 sm:w-18" />
          </div>
          {/* Tiny hanging white heart ribbon connecting lantern to Polaroids */}
          <div className="flex flex-col items-center -mt-1" aria-hidden="true">
            <div className="h-3.5 w-[1.5px] bg-white/70" />
            <Heart className="h-3 w-3 fill-white text-white" />
            <div className="h-3 w-[1.5px] bg-white/70" />
          </div>
        </button>

        {/* Stacked Polaroid photo drop container sized for portrait photographs */}
        <div className="relative mt-1 h-[340px] w-[252px] sm:h-[382px] sm:w-[286px]">
          <AnimatePresence>
            {visibleMemories.map((mem, idx) => {
              const isTop = idx === visibleMemories.length - 1;
              const stackOffset = (visibleMemories.length - 1 - idx) * 4;
              return (
                <motion.button
                  key={mem.id}
                  type="button"
                  onClick={handleRevealNext}
                  initial={{ opacity: 0, y: -64, scale: 0.72, rotate: mem.rotation * 1.5 }}
                  animate={{
                    opacity: isTop ? 1 : Math.max(0.45, 0.92 - (visibleMemories.length - 1 - idx) * 0.14),
                    y: stackOffset,
                    scale: isTop ? 1 : Math.max(0.88, 0.98 - (visibleMemories.length - 1 - idx) * 0.025),
                    rotate: mem.rotation,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 185,
                    damping: 19,
                  }}
                  aria-label={`Memory ${idx + 1}: ${mem.title}`}
                  className="polaroid-card absolute inset-0 flex cursor-pointer flex-col rounded-[5px] p-2.5 pb-3.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9e39e]"
                  style={{ zIndex: idx + 1 }}
                >
                  <div className="relative min-h-0 w-full flex-1 overflow-hidden rounded-[2px] bg-[#16275a]">
                    <MemoryImage
                      src={mem.image}
                      alt={mem.title}
                      scale={mem.imageScale}
                      objectPosition={mem.objectPosition}
                      fallbackTitle={mem.title}
                      loading="eager"
                    />
                  </div>
                  <div className="mt-2 shrink-0 px-0.5 text-center">
                    <p className="font-hand text-[19px] leading-tight text-[#25325d] sm:text-[21px]">
                      {mem.caption}
                    </p>
                    <p className="mt-1 text-balance text-[10px] font-medium italic leading-snug text-[#535f87] sm:text-[10.5px]">
                      {mem.quote}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Progress & CTA */}
      <div className="mt-5 flex flex-col items-center gap-2.5">
        <p className="tabular-nums text-xs font-medium text-[#dbe6ff]/85">
          {droppedCount} of {total} memories
        </p>

        {allShown ? (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            type="button"
            onClick={onNext}
            className="cta-glow-pill inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9e39e]"
          >
            <span>{MANIFESTING_CONTENT.nextButtonLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        ) : (
          <button
            type="button"
            onClick={handleRevealNext}
            className="cta-glass-pill min-h-[44px] rounded-full px-6 py-2 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9e39e]"
          >
            {MANIFESTING_CONTENT.hint}
          </button>
        )}
      </div>
    </section>
  );
}
