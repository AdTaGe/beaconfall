import gsap from 'gsap';
import type { Tier } from '../lib/quality';

// Depth layers: farther moves less. Text is never parallaxed.
const LAYERS: [string, number][] = [
  ['.lore__sky', -4],
  ['.lore__city', -10],
  ['.lore__fog', -14],
  ['.lore__rocks', -18],
];

export function initLore(tier: Tier): void {
  const sec = document.getElementById('tide');
  if (!sec || tier === 'static') return; // static: composed final state, no drift
  const k = tier === 'lite' ? 0.5 : 1;
  const scrollTrigger = { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true };
  for (const [sel, y] of LAYERS) gsap.to(sec.querySelector(sel), { yPercent: y * k, ease: 'none', scrollTrigger });

  // Saltjaw hauls itself ~40px up over the ledge; mid-crossing its claws sit on the edge, as composed.
  const climber = sec.querySelector('.lore__climber');
  gsap.fromTo(climber, { y: 20 }, { y: -20, ease: 'none', scrollTrigger: { trigger: climber, start: 'top bottom', end: 'bottom top', scrub: true } });
}
