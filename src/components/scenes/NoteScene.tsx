import { motion } from 'framer-motion';
import { ArrowRight, Heart } from 'lucide-react';
import { HeartLantern } from '../CardIllustrations';
import { NOTE_SCENE_CONTENT } from '../../data/universeContent';

interface NoteSceneProps {
  onNext: () => void;
  onOpenFullLetter: () => void;
}

export function NoteScene({ onNext, onOpenFullLetter }: NoteSceneProps) {
  return (
    <section
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center px-6 py-16 text-center"
      aria-label="A personal note for Kolijaaa"
    >
      {/* Glowing golden lantern floating softly above the note, mirroring 00:14 in video */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.85 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mb-3"
      >
        <div className="animate-gentle-hover">
          <HeartLantern showHeart={false} className="h-24 w-20 sm:h-28 sm:w-24" />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto w-full max-w-xl"
      >
        {/* Subtle floating outline heart accent to the right, just like the video frame */}
        <Heart
          className="pointer-events-none absolute -right-1 top-2 hidden h-14 w-14 text-white/25 sm:block"
          strokeWidth={1.1}
          aria-hidden="true"
        />

        <h2 className="card-text-glow text-left text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          {NOTE_SCENE_CONTENT.heading}
        </h2>

        <div className="mt-5 space-y-4 text-left text-[15px] leading-[1.7] text-[#edf2ff]/95 sm:text-[17px]">
          {NOTE_SCENE_CONTENT.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <p className="mt-5 text-right font-display text-2xl italic text-[#f9e39e] sm:text-3xl">
          {NOTE_SCENE_CONTENT.signature}
        </p>

        <p className="mt-6 text-center text-xs font-medium tracking-wide text-[#dce6ff]/80 sm:text-sm">
          {NOTE_SCENE_CONTENT.psLine}
        </p>

        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onNext}
            className="cta-glow-pill inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9e39e]"
          >
            <span>{NOTE_SCENE_CONTENT.buttonLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenFullLetter}
            className="min-h-[44px] rounded-full px-4 py-2 text-xs font-medium text-[#e6eeff]/90 underline underline-offset-4 transition-colors hover:text-[#f9e39e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9e39e]"
          >
            {NOTE_SCENE_CONTENT.fullLetterLink}
          </button>
        </div>
      </motion.div>
    </section>
  );
}
