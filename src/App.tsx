import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ChevronLeft, Volume2, VolumeX } from 'lucide-react';
import { SapphireSkyCanvas, type SapphireSkyHandle } from './components/SapphireSkyCanvas';
import { FullLetterModal } from './components/FullLetterModal';
import { IntroScene } from './components/scenes/IntroScene';
import { LanternScene } from './components/scenes/LanternScene';
import { NoteScene } from './components/scenes/NoteScene';
import { RocketsScene } from './components/scenes/RocketsScene';
import { PromisesScene } from './components/scenes/PromisesScene';
import { ToastScene } from './components/scenes/ToastScene';
import { ManifestingScene } from './components/scenes/ManifestingScene';
import { FinaleScene } from './components/scenes/FinaleScene';
import { romanticAudio } from './utils/romanticAudio';
import { shouldAutostartFromSearch } from './utils/universeLogic';
import {
  SCENE_IDS,
  clampSceneIndex,
  getSceneProgressRatio,
  parseInitialScene,
} from './utils/cardLogic';

export default function App() {
  const skyRef = useRef<SapphireSkyHandle | null>(null);
  const [autostart] = useState(() =>
    typeof window !== 'undefined'
      ? shouldAutostartFromSearch(window.location.search)
      : false
  );
  const [sceneIndex, setSceneIndex] = useState(() =>
    typeof window !== 'undefined' ? parseInitialScene(window.location.search) : 0
  );
  const [letterOpen, setLetterOpen] = useState(false);
  const [musicActive, setMusicActive] = useState(false);
  const [musicMuted, setMusicMuted] = useState(false);

  useEffect(() => {
    return () => {
      romanticAudio.dispose();
    };
  }, []);

  const ensureAudioStarted = useCallback(() => {
    if (!musicActive) {
      const ok = romanticAudio.start();
      if (ok) {
        setMusicActive(true);
        setMusicMuted(false);
      }
    }
  }, [musicActive]);

  const goToScene = useCallback(
    (nextIndex: number) => {
      setSceneIndex(clampSceneIndex(nextIndex));
    },
    []
  );

  const handleToggleMusic = useCallback(() => {
    const next = romanticAudio.toggle();
    setMusicActive(next.playing);
    setMusicMuted(next.muted);
  }, []);

  const handleFireBurst = useCallback((nx: number, ny: number, palette?: string[]) => {
    skyRef.current?.burstNormalized(nx, ny, palette, 58);
    romanticAudio.playSoftBurst();
  }, []);

  const activeScene = SCENE_IDS[sceneIndex];
  const progress = getSceneProgressRatio(sceneIndex);
  const isAudible = musicActive && !musicMuted;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative h-[100svh] w-full overflow-hidden text-[#f8f9ff]">
        <SapphireSkyCanvas ref={skyRef} />

        {/* Whisper-thin hairline progress indicator along top edge */}
        <div
          className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[2px] bg-white/10"
          aria-hidden="true"
        >
          <div
            className="h-full origin-left bg-gradient-to-r from-[#d2dcff] via-[#f9e39e] to-[#ffbd59]"
            style={{
              transform: `scaleX(${Math.max(0.08, progress)})`,
              transition: 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
        </div>

        {/* Ultra-minimal floating corner controls (no cluttered navbar, matching video) */}
        <div className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between px-4 py-3.5 sm:px-6 sm:py-5">
          <div className="pointer-events-auto">
            {sceneIndex > 0 && (
              <button
                type="button"
                onClick={() => goToScene(sceneIndex - 1)}
                aria-label="Go to previous moment"
                className="cta-glass-pill flex h-10 w-10 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9e39e]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={handleToggleMusic}
            aria-pressed={isAudible}
            aria-label={isAudible ? 'Mute romantic music' : 'Play romantic music'}
            className="cta-glass-pill pointer-events-auto inline-flex h-10 items-center gap-2 rounded-full px-3.5 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9e39e]"
          >
            {isAudible ? (
              <Volume2 className="h-4 w-4 text-[#f9e39e]" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4 text-white/80" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{isAudible ? 'Music On' : 'Music Off'}</span>
          </button>
        </div>

        {/* Full-screen interactive card scene stage */}
        <main className="relative z-10 h-full w-full overflow-y-auto overflow-x-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeScene}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="min-h-full w-full"
            >
              {activeScene === 'intro' && (
                <IntroScene
                  skipTyping={autostart}
                  onNext={() => {
                    ensureAudioStarted();
                    romanticAudio.playChime(587.33);
                    goToScene(1);
                  }}
                />
              )}

              {activeScene === 'lantern' && (
                <LanternScene
                  onRelease={() => {
                    ensureAudioStarted();
                    romanticAudio.playChime(659.25);
                    skyRef.current?.burstNormalized(0.5, 0.35, ['#fff5cf', '#ffcf70', '#ffffff'], 34);
                    goToScene(2);
                  }}
                />
              )}

              {activeScene === 'note' && (
                <NoteScene
                  onNext={() => {
                    ensureAudioStarted();
                    romanticAudio.playChime(523.25);
                    goToScene(3);
                  }}
                  onOpenFullLetter={() => setLetterOpen(true)}
                />
              )}

              {activeScene === 'rockets' && (
                <RocketsScene
                  onFireBurst={handleFireBurst}
                  onNext={() => goToScene(4)}
                />
              )}

              {activeScene === 'promises' && (
                <PromisesScene
                  onSpark={() => {
                    ensureAudioStarted();
                    romanticAudio.playChime(783.99);
                    skyRef.current?.burstNormalized(0.5, 0.62, ['#fff6d2', '#f9d976', '#ffffff'], 28);
                  }}
                  onNext={() => goToScene(5)}
                />
              )}

              {activeScene === 'toast' && (
                <ToastScene
                  onClink={() => {
                    ensureAudioStarted();
                    romanticAudio.playGlassClink();
                    skyRef.current?.burstNormalized(0.62, 0.36, ['#fff9d6', '#f9e39e', '#ffffff'], 36);
                  }}
                  onNext={() => goToScene(6)}
                />
              )}

              {activeScene === 'manifesting' && (
                <ManifestingScene
                  onDrop={() => {
                    ensureAudioStarted();
                    romanticAudio.playChime(698.46);
                  }}
                  onNext={() => goToScene(7)}
                />
              )}

              {activeScene === 'finale' && (
                <FinaleScene
                  onFireBurst={(nx, ny) => handleFireBurst(nx, ny)}
                  onReplay={() => goToScene(0)}
                  onOpenFullLetter={() => setLetterOpen(true)}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <FullLetterModal open={letterOpen} onClose={() => setLetterOpen(false)} />
      </div>
    </MotionConfig>
  );
}
