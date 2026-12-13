export type Tier = 'full' | 'lite' | 'static';
type Env = { reducedMotion: boolean; coarsePointer: boolean; width: number; cores: number; webgl: boolean };

export function getQualityTier(e: Env): Tier {
  if (e.reducedMotion) return 'static';
  if (e.coarsePointer || e.width <= 900 || e.cores <= 4 || !e.webgl) return 'lite';
  return 'full';
}

export function readEnv(): Parameters<typeof getQualityTier>[0] {
  let webgl = false;
  try {
    const gl = document.createElement('canvas').getContext('webgl2'); // three needs WebGL2; without it, it logs before throwing
    webgl = !!gl;
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    /* no webgl */
  }
  return {
    reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches && !motionOptIn(),
    coarsePointer: matchMedia('(pointer: coarse)').matches,
    width: innerWidth,
    cores: navigator.hardwareConcurrency || 4,
    webgl,
  };
}

const MOTION_KEY = 'beaconfall-motion';
/** Visitor chose "Turn motion on" despite the OS reduce-motion setting. */
export function motionOptIn(): boolean {
  try { return localStorage.getItem(MOTION_KEY) === 'on'; } catch { return false; }
}
export function setMotionOptIn(on: boolean): void {
  try { on ? localStorage.setItem(MOTION_KEY, 'on') : localStorage.removeItem(MOTION_KEY); } catch { /* storage blocked: choice lasts this page only */ }
}
