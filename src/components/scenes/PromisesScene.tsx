import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PromiseCandleSvg } from '../CardIllustrations';
import { PROMISES_CONTENT } from '../../data/universeContent';
import { nextPromiseIndex } from '../../utils/cardLogic';

interface PromisesSceneProps {
  onSpark: () => void;
  onNext: () => void;
}

export function PromisesScene({ onSpark, onNext }: PromisesSceneProps) {
  const promises = PROMISES_CONTENT.promises;
  const [index, setIndex] = useState(0);
  const hasFinished = index >= promises.length - 1;

  const advance = () => {
    if (hasFinished) {
      onNext();
      return;
    }
    setIndex((prev) => nextPromiseIndex(prev, promises.length));
    onSpark();
  };

  return (
    <section
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center px-6 py-16 text-center"
      aria-label="What I promise you in 2027"
    >
      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="card-text-glow whitespace-pre-line text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl"
      >
        {PROMISES_CONTENT.heading}
      </motion.h2>

      {/* Promise ivory card above striped gold firework candle */}
      <div className="mt-10 flex flex-col items-center sm:mt-12">
        <button
          type="button"
          onClick={advance}
          aria-label={`Reveal next promise (${index + 1} of ${promises.length})`}
          className="group relative flex min-h-[104px] w-full min-w-[270px] max-w-[340px] cursor-pointer items-center justify-center overflow-hidden rounded-xl bg-gradient-to-b from-white to-[#f6f1e6] px-7 py-6 shadow-[0_18px_46px_rgba(8,16,52,0.38),0_0_32px_rgba(249,227,158,0.28)] transition-transform duration-200 hover:-translate-y-1 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9e39e] sm:min-w-[340px]"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={promises[index]}
              initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-2xl font-medium italic text-[#1e316e] sm:text-3xl"
            >
              {promises[index]}
            </motion.span>
          </AnimatePresence>
        </button>

        {/* Striped golden firework candle below */}
        <motion.button
          type="button"
          onClick={advance}
          aria-label="Spark next promise"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          className="mt-5 cursor-pointer rounded-full p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9e39e]"
        >
          <PromiseCandleSvg className="h-32 w-14 sm:h-36 sm:w-16" />
        </motion.button>
      </div>

      {/* Subtle counter dots & next button */}
      <div className="mt-6 flex flex-col items-center gap-4">
        <div className="flex items-center gap-2" aria-label={`Promise ${index + 1} of ${promises.length}`}>
          {promises.map((p, i) => (
            <button
              key={p}
              type="button"
              onClick={() => {
                setIndex(i);
                onSpark();
              }}
              aria-label={`Show promise ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === index
                  ? 'w-6 bg-[#f9e39e]'
                  : i < index
                  ? 'w-2 bg-white/75'
                  : 'w-2 bg-white/30'
              }`}
            />
          ))}
        </div>

        {hasFinished ? (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            type="button"
            onClick={onNext}
            className="cta-glow-pill inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9e39e]"
          >
            <span>{PROMISES_CONTENT.nextButtonLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        ) : (
          <p className="text-xs font-medium tracking-wide text-[#dbe6ff]/85">
            {PROMISES_CONTENT.hint}
          </p>
        )}
      </div>
    </section>
  );
}
