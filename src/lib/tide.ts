// How far the Tide has risen over `count` timeline events; `next` is the one about to drown (-1 once all are under).
export function tideState(progress: number, count: number): { level: number; drowned: number; next: number } {
  const level = Math.min(1, Math.max(0, progress));
  const drowned = Math.floor(level * count);
  return { level, drowned, next: drowned < count ? drowned : -1 };
}
