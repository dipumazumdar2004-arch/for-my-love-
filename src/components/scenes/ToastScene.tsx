import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ChampagneFluteSvg } from '../CardIllustrations';
import { TOAST_CONTENT } from '../../data/universeContent';

interface ToastSceneProps {
  onClink: () => void;
  onNext: () => void;
}

export function ToastScene({ onClink, onNext }: ToastSceneProps) {
  const [clinked, setClinked] = useState(false);

  const handleClink = () => {
    setClinked(true);
    onClink();
  };

  return (
    <section
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center px-6 py-16 text-center"
      aria-label="My first toast of 2027"
    >
      <div className="mx-auto flex w-full max-w-4xl flex-col-reverse items-center justify-center gap-10 md:flex-row md:gap-16">
        {/* Left copy block (matches 00:29 in video) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="flex max-w-md flex-col items-center text-center md:items-start md:text-left"
        >
          <h2 className="card-text-glow whitespace-pre-line text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
            {TOAST_CONTENT.heading}
          </h2>

          <p className="mt-4 text-sm font-medium text-[#e4ecff]/92 sm:text-base">
            {clinked ? TOAST_CONTENT.clinkedLine : TOAST_CONTENT.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            {!clinked ? (
              <button
                type="button"
                onClick={handleClink}
                className="cta-glow-pill min-h-[48px] rounded-full px-7 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9e39e]"
              >
                {TOAST_CONTENT.clinkHint}
              </button>
            ) : (
              <motion.button
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                type="button"
                onClick={onNext}
                className="cta-glow-pill inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9e39e]"
              >
                <span>{TOAST_CONTENT.nextButtonLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>
            )}
          </div>
        </motion.div>

        {/* Right twin champagne glasses */}
        <motion.button
          type="button"
          onClick={handleClink}
          aria-label="Clink champagne glasses for 2027"
          className="relative flex h-64 w-64 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9e39e] sm:h-72 sm:w-72"
        >
          {/* Floating golden sparkles after clink */}
          {clinked && (
            <div className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2" aria-hidden="true">
              {[ -24, -8, 10, 26 ].map((dx, i) => (
                <span
                  key={dx}
                  className="absolute h-1.5 w-1.5 rounded-full bg-[#fff7cc]"
                  style={{
                    left: dx,
                    animation: `bubbleRise 1.6s ease-out ${i * 0.14}s infinite`,
                  }}
                />
              ))}
            </div>
          )}

          <motion.div
            animate={
              clinked
                ? { rotate: [0, 12, 4, 7], x: [0, 18, 6, 8] }
                : { rotate: -4, x: -6 }
            }
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="origin-bottom"
          >
            <ChampagneFluteSvg className="h-52 w-24 sm:h-60 sm:w-28" bubblesActive={clinked} />
          </motion.div>

          <motion.div
            animate={
              clinked
                ? { rotate: [0, -12, -4, -7], x: [0, -18, -6, -8] }
                : { rotate: 4, x: 6 }
            }
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="origin-bottom"
          >
            <ChampagneFluteSvg className="h-52 w-24 sm:h-60 sm:w-28" bubblesActive={clinked} />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
}
