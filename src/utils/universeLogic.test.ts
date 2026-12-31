import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceWishIndex,
  calculateScrollProgress,
  clampGalleryIndex,
  computeTypewriterState,
  createFireworkBurst,
  getTypewriterTotalMs,
  shouldAutostartFromSearch,
  stepGalleryIndex,
} from './universeLogic';

test('gallery index wraps smoothly in both directions', () => {
  assert.equal(clampGalleryIndex(0, 6), 0);
  assert.equal(clampGalleryIndex(-1, 6), 5);
  assert.equal(clampGalleryIndex(6, 6), 0);
  assert.equal(stepGalleryIndex(5, 1, 6), 0);
  assert.equal(stepGalleryIndex(0, -1, 6), 5);
  assert.equal(stepGalleryIndex(2, 1, 6), 3);
  assert.equal(clampGalleryIndex(3, 0), 0);
});

test('typewriter progression reveals lines sequentially and completes deterministically', () => {
  const lines = ['Hi', 'Love'];
  const s0 = computeTypewriterState(lines, 0, 50, 100);
  assert.deepEqual(s0.visibleLines, ['']);
  assert.equal(s0.isComplete, false);

  const s1 = computeTypewriterState(lines, 75, 50, 100);
  assert.deepEqual(s1.visibleLines, ['H']);
  assert.equal(s1.activeLineIndex, 0);

  const sPause = computeTypewriterState(lines, 140, 50, 100);
  assert.deepEqual(sPause.visibleLines, ['Hi']);
  assert.equal(sPause.isComplete, false);

  const total = getTypewriterTotalMs(lines, 50, 100);
  assert.equal(total, 400);
  const sDone = computeTypewriterState(lines, total, 50, 100);
  assert.deepEqual(sDone.visibleLines, ['Hi', 'Love']);
  assert.equal(sDone.isComplete, true);
});

test('scroll progress clamps safely between 0 and 1', () => {
  assert.equal(calculateScrollProgress(-50, 2000, 1000), 0);
  assert.equal(calculateScrollProgress(500, 2000, 1000), 0.5);
  assert.equal(calculateScrollProgress(1500, 2000, 1000), 1);
  assert.equal(calculateScrollProgress(100, 800, 1000), 0);
});

test('firework burst generator produces expected particle count and colors', () => {
  const palette = ['#f2c97d', '#f4a8c4'];
  let seed = 0.25;
  const rng = () => {
    seed = (seed + 0.37) % 1;
    return seed;
  };
  const burst = createFireworkBurst(24, palette, rng);
  assert.equal(burst.length, 24);
  for (const p of burst) {
    assert.ok(palette.includes(p.color));
    assert.ok(p.radius >= 1.2 && p.radius <= 3.3);
    assert.equal(p.alpha, 1);
  }
  assert.deepEqual(createFireworkBurst(0, palette, rng), []);
});

test('autostart query parameter detection and wish advancement work correctly', () => {
  assert.equal(shouldAutostartFromSearch('?autostart=1'), true);
  assert.equal(shouldAutostartFromSearch('?foo=bar&autostart=1'), true);
  assert.equal(shouldAutostartFromSearch('?autostart=0'), false);
  assert.equal(shouldAutostartFromSearch(''), false);

  assert.equal(advanceWishIndex(0, 6), 1);
  assert.equal(advanceWishIndex(5, 6), 6);
  assert.equal(advanceWishIndex(6, 6), 6);
});
