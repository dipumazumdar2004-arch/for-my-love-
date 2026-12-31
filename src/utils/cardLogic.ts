/**
 * Pure state helpers for the 8-scene interactive New Year 2027 card flow.
 */

export const SCENE_IDS = [
  'intro',
  'lantern',
  'note',
  'rockets',
  'promises',
  'toast',
  'manifesting',
  'finale',
] as const;

export type SceneId = (typeof SCENE_IDS)[number];

export function clampSceneIndex(index: number): number {
  return Math.max(0, Math.min(SCENE_IDS.length - 1, Math.floor(index)));
}

export function parseInitialScene(search: string): number {
  if (!search) return 0;
  const params = new URLSearchParams(search.startsWith('?') ? search : `?${search}`);
  const sceneParam = params.get('scene');
  if (!sceneParam) return 0;

  const byId = SCENE_IDS.indexOf(sceneParam as SceneId);
  if (byId >= 0) return byId;

  const num = Number(sceneParam);
  if (Number.isFinite(num) && num >= 0 && num < SCENE_IDS.length) {
    return Math.floor(num);
  }
  return 0;
}

export function allRocketsLaunched(launchedIds: readonly string[], totalRockets: number): boolean {
  if (totalRockets <= 0) return true;
  return new Set(launchedIds).size >= totalRockets;
}

export function nextPromiseIndex(current: number, total: number): number {
  if (total <= 0) return 0;
  return Math.min(current + 1, total - 1);
}

export function nextPolaroidDrop(currentCount: number, total: number): number {
  if (total <= 0) return 0;
  return Math.min(currentCount + 1, total);
}

export function getSceneProgressRatio(sceneIndex: number): number {
  if (SCENE_IDS.length <= 1) return 1;
  return clampSceneIndex(sceneIndex) / (SCENE_IDS.length - 1);
}

export function computeRocketFlightVector(
  tiltDeg: number,
  distance: number
): { dx: number; dy: number } {
  const rad = (tiltDeg * Math.PI) / 180;
  return {
    dx: Math.sin(rad) * distance,
    dy: -Math.cos(rad) * distance,
  };
}
