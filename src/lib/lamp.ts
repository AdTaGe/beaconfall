import type { Tier } from './quality';

// Full contrast in the pool, falling off to the page's dim level (--lamp-dim, transitioned in CSS) at the rim.
export const lampMask = (x: number, y: number, radius: number): string =>
  `radial-gradient(circle ${radius}px at ${x}px ${y}px, #000 38%, rgb(0 0 0 / var(--lamp-dim, 0.12)) 100%)`;

// The lamp only runs where it can be steered: full tier with a fine pointer. Everything else reads fully lit.
export const lampRevealAll = (tier: Tier, hasPointer: boolean): boolean => tier !== 'full' || !hasPointer;
