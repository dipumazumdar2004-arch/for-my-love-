/**
 * Pure, deterministic helpers for navigation, typewriter pacing,
 * scroll progress, and firework bursts.
 */

export interface TypewriterState {
  visibleLines: string[];
  activeLineIndex: number;
  isComplete: boolean;
}

export interface FireworkParticleSpec {
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  decay: number;
  twinkle: boolean;
}

export function clampGalleryIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  const mod = index % total;
  return mod < 0 ? mod + total : mod;
}

export function stepGalleryIndex(current: number, delta: number, total: number): number {
  return clampGalleryIndex(current + delta, total);
}

export function computeTypewriterState(
  lines: readonly string[],
  elapsedMs: number,
  charMs = 46,
  linePauseMs = 620
): TypewriterState {
  if (lines.length === 0) {
    return { visibleLines: [], activeLineIndex: -1, isComplete: true };
  }

  let remaining = Math.max(0, elapsedMs);
  const visibleLines: string[] = [];
  let activeLineIndex = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const lineDuration = line.length * charMs;

    if (remaining < lineDuration) {
      const chars = Math.floor(remaining / charMs);
      visibleLines.push(line.slice(0, chars));
      activeLineIndex = i;
      return {
        visibleLines,
        activeLineIndex,
        isComplete: false,
      };
    }

    visibleLines.push(line);
    remaining -= lineDuration;

    if (i < lines.length - 1) {
      if (remaining < linePauseMs) {
        return {
          visibleLines,
          activeLineIndex: i,
          isComplete: false,
        };
      }
      remaining -= linePauseMs;
    }
  }

  return {
    visibleLines,
    activeLineIndex: lines.length - 1,
    isComplete: true,
  };
}

export function getTypewriterTotalMs(
  lines: readonly string[],
  charMs = 46,
  linePauseMs = 620
): number {
  if (lines.length === 0) return 0;
  const textTime = lines.reduce((sum, line) => sum + line.length * charMs, 0);
  const pauseTime = Math.max(0, lines.length - 1) * linePauseMs;
  return textTime + pauseTime;
}

export function calculateScrollProgress(scrollTop: number, scrollHeight: number, clientHeight: number): number {
  const scrollable = scrollHeight - clientHeight;
  if (scrollable <= 0) return 0;
  const ratio = scrollTop / scrollable;
  return Math.max(0, Math.min(1, ratio));
}

export function createFireworkBurst(
  count: number,
  palette: readonly string[],
  rng: () => number = Math.random
): FireworkParticleSpec[] {
  const safeCount = Math.max(0, Math.floor(count));
  if (safeCount === 0 || palette.length === 0) return [];

  const particles: FireworkParticleSpec[] = [];
  for (let i = 0; i < safeCount; i++) {
    const baseAngle = (Math.PI * 2 * i) / safeCount;
    const jitter = (rng() - 0.5) * 0.28;
    const angle = baseAngle + jitter;
    const speed = 1.4 + rng() * 3.6;
    const color = palette[Math.floor(rng() * palette.length) % palette.length];
    particles.push({
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: 1.2 + rng() * 2.1,
      color,
      alpha: 1,
      decay: 0.008 + rng() * 0.011,
      twinkle: rng() > 0.55,
    });
  }
  return particles;
}

export function shouldAutostartFromSearch(search: string): boolean {
  if (!search) return false;
  const params = new URLSearchParams(search.startsWith('?') ? search : `?${search}`);
  return params.get('autostart') === '1';
}

export function advanceWishIndex(current: number, total: number): number {
  if (total <= 0) return 0;
  return Math.min(current + 1, total);
}
