import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SCENE_IDS,
  allRocketsLaunched,
  clampSceneIndex,
  computeRocketFlightVector,
  getSceneProgressRatio,
  nextPolaroidDrop,
  nextPromiseIndex,
  parseInitialScene,
} from './cardLogic';

test('scene clamping and URL parsing handle valid and edge values', () => {
  assert.equal(clampSceneIndex(-2), 0);
  assert.equal(clampSceneIndex(0), 0);
  assert.equal(clampSceneIndex(3), 3);
  assert.equal(clampSceneIndex(99), SCENE_IDS.length - 1);

  assert.equal(parseInitialScene('?scene=lantern'), 1);
  assert.equal(parseInitialScene('?scene=manifesting'), 6);
  assert.equal(parseInitialScene('?scene=4'), 4);
  assert.equal(parseInitialScene('?scene=unknown'), 0);
  assert.equal(parseInitialScene(''), 0);
});

test('rocket launch completion checks unique launched IDs', () => {
  assert.equal(allRocketsLaunched([], 3), false);
  assert.equal(allRocketsLaunched(['a', 'a'], 3), false);
  assert.equal(allRocketsLaunched(['a', 'b'], 3), false);
  assert.equal(allRocketsLaunched(['a', 'b', 'c'], 3), true);
  assert.equal(allRocketsLaunched([], 0), true);
});

test('promise reveal and polaroid drop step safely to maximum', () => {
  assert.equal(nextPromiseIndex(0, 6), 1);
  assert.equal(nextPromiseIndex(4, 6), 5);
  assert.equal(nextPromiseIndex(5, 6), 5);

  assert.equal(nextPolaroidDrop(0, 6), 1);
  assert.equal(nextPolaroidDrop(5, 6), 6);
  assert.equal(nextPolaroidDrop(6, 6), 6);
});

test('scene progress ratio scales cleanly from 0 to 1', () => {
  assert.equal(getSceneProgressRatio(0), 0);
  assert.equal(getSceneProgressRatio(SCENE_IDS.length - 1), 1);
  const mid = getSceneProgressRatio(3);
  assert.ok(mid > 0 && mid < 1);
});

test('rocket flight vector moves strictly along its tilted nose axis', () => {
  const straight = computeRocketFlightVector(0, 500);
  assert.ok(Math.abs(straight.dx) < 1e-6);
  assert.ok(Math.abs(straight.dy + 500) < 1e-6);

  const left = computeRocketFlightVector(-30, 500);
  assert.ok(left.dx < -249 && left.dx > -251);
  assert.ok(left.dy < -432 && left.dy > -434);

  const right = computeRocketFlightVector(30, 500);
  assert.ok(right.dx > 249 && right.dx < 251);
  assert.ok(right.dy < -432 && right.dy > -434);
});
