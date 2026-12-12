import gsap from 'gsap';
import type { Tier } from '../lib/quality';
import { tideState } from '../lib/tide';

// Timeline and labels are static in index.html; on full tier ≥769px and ≥720px tall this pins the coast and lets scroll raise the Tide.
export function initCoast(tier: Tier): void {
  const sec = document.getElementById('coast');
  if (!sec || tier !== 'full') return; // lite/static: map and timeline as written, static partial tide in CSS
  const events = [...sec.querySelectorAll<HTMLElement>('.coast__event')];
  const beacon = (e: HTMLElement) => sec.querySelector(`.coast__beacons [data-beacon="${e.dataset.beacon}"]`);

  const set = (progress: number) => {
    const { level, drowned, next } = tideState(progress, events.length);
    sec.style.setProperty('--tide-level', String(level));
    events.forEach((e, i) => {
      e.classList.toggle('is-drowned', i < drowned); // dimmed under the fog, never hidden
      e.classList.toggle('is-next', i === next);
      beacon(e)?.classList.toggle('is-drowned', i < drowned);
    });
  };

  // short or zoomed screens can't fit seven rows in one stage: they keep the stacked layout
  gsap.matchMedia().add('(min-width: 769px) and (min-height: 720px)', () => {
    sec.classList.add('is-tide'); // layout first, so the pin measures the pinned stage
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sec, pin: true, start: 'top top', end: '+=180%', scrub: true, toggleClass: 'is-live',
        onUpdate: (st) => set(st.progress), onRefresh: (st) => set(st.progress),
      },
    });
    // Rustcrown walks into the fog and is gone at full tide (map scale and drift follow --tide-level in CSS)
    tl.fromTo(sec.querySelector('.coast__crown'),
      { xPercent: 0, opacity: 1, filter: 'brightness(0.6) saturate(0.8) blur(0px)' },
      { xPercent: -130, opacity: 0, filter: 'brightness(0.6) saturate(0.8) blur(12px)', ease: 'none' });
    set(0);
    return () => {
      sec.classList.remove('is-tide', 'is-live');
      sec.style.removeProperty('--tide-level');
      sec.querySelectorAll('.is-drowned, .is-next').forEach((el) => el.classList.remove('is-drowned', 'is-next'));
    };
  });
}
