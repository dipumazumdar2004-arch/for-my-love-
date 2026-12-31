import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, X } from 'lucide-react';
import { FULL_LETTER_CONTENT } from '../data/universeContent';

interface FullLetterModalProps {
  open: boolean;
  onClose: () => void;
}

export function FullLetterModal({ open, onClose }: FullLetterModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="letter-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#091233]/80 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Full letter from Dhunu to Kolijaaa"
        >
          <motion.article
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="paper-letter relative max-h-[86svh] w-full max-w-xl overflow-y-auto rounded-2xl p-6 text-left sm:p-9"
          >
            <div
              className="pointer-events-none absolute inset-3 rounded-xl border border-[#b08962]/20"
              aria-hidden="true"
            />
            <div className="relative mb-5 flex items-center justify-between border-b border-[#b08962]/25 pb-3">
              <div className="flex items-center gap-2 text-[#7a5850]">
                <Heart className="h-4 w-4 fill-[#b43f60] text-[#b43f60]" aria-hidden="true" />
                <span className="font-display text-sm italic">For Kolijaaa · 2027</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close letter"
                className="flex h-10 w-10 items-center justify-center rounded-full text-[#5c3944] transition-colors hover:bg-[#5c3944]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b43f60]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative space-y-4 font-hand text-[22px] leading-[1.45] text-[#352331] sm:text-[25px]">
              <p className="font-semibold text-[#6e243c]">
                {FULL_LETTER_CONTENT.salutation}
              </p>
              {FULL_LETTER_CONTENT.paragraphs.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
              <div className="pt-3 text-right text-[#6e243c]">
                <p>{FULL_LETTER_CONTENT.closing}</p>
                <p className="text-3xl font-semibold">{FULL_LETTER_CONTENT.signature}</p>
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
