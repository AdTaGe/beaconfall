import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type Lenis from 'lenis';
import type { Tier } from '../lib/quality';
import { creatures, litLamps, type Creature } from '../content/creatures';

// natural width, height and small-variant width of each cutout in public/img
const DIMS: Record<string, [number, number, number]> = {
  tidemother: [1600, 1600, 900],
  'gaunt-choir': [1100, 2268, 600],
  wickmoth: [1800, 848, 900],
  saltjaw: [1100, 1436, 600],
  'hollow-warden': [1100, 1845, 600],
  rustcrown: [1400, 1073, 700],
};
// rendered width on desktop, so the browser can pick the small file where it is enough
const SIZES: Record<string, string> = {
  tidemother: '62vw',
  'gaunt-choir': '24vw',
  wickmoth: '64vw',
  saltjaw: '40vw',
  'hollow-warden': '30vw',
  rustcrown: '60vw',
};

const LAMP = `<svg viewBox="0 0 16 24" width="14" height="21" aria-hidden="true"><path class="lamp__frame" d="M8 1.5v2M5 3.5h6l2 3.5H3zM3.5 19.5h9v2.5h-9z"/><rect class="lamp__glass" x="4.5" y="7" width="7" height="12.5" rx="1"/></svg>`;

const two = (n: number) => String(n).padStart(2, '0');

function dossier(c: Creature, i: number): string {
  const [w, h, sw] = DIMS[c.id];
  const lit = litLamps(c.threat);
  const lamps = [0, 1, 2].map((n) => `<span class="lamp${n < lit ? ' is-lit' : ''}">${LAMP}</span>`).join('');
  return `<article class="dossier dossier--${c.id}" id="d-${c.id}" tabindex="0" aria-labelledby="d-${c.id}-name">
  <div class="dossier__rule" aria-hidden="true"></div>
  <p class="dossier__no" aria-hidden="true"><span>${two(i + 1)}</span> / ${two(creatures.length)}</p>
  <img class="dossier__img" src="/img/${c.img}.webp" srcset="/img/${c.imgSmall}.webp ${sw}w, /img/${c.img}.webp ${w}w" sizes="(max-width: 768px) 92vw, ${SIZES[c.id]}" width="${w}" height="${h}" alt="${c.alt}" loading="lazy">
  <h3 class="dossier__name" id="d-${c.id}-name">${c.name}</h3>
  <div class="dossier__body">
    <dl>
      <div><dt>Kind</dt><dd>${c.kind}</dd></div>
      <div><dt>Origin</dt><dd>${c.origin}</dd></div>
      <div><dt>Threat</dt><dd><span class="lamps">${lamps}</span>${c.threat}</dd></div>
    </dl>
    <blockquote>“${c.line}”</blockquote>
  </div>
</article>`;
}

export function initBestiary(tier: Tier, lenis: Lenis | null = null): void {
  const sec = document.getElementById('bestiary');
  const pin = sec?.querySelector<HTMLElement>('.bestiary__pin');
  const track = sec?.querySelector<HTMLElement>('.bestiary__track');
  if (!sec || !pin || !track) return;
  track.innerHTML = creatures.map(dossier).join('');
  const items = [...track.querySelectorAll<HTMLElement>('.dossier')];

  if (tier !== 'full') {
    // stacked: the dossier crossing the middle of the screen is the live one
    for (const d of items) ScrollTrigger.create({ trigger: d, start: 'top center', end: 'bottom center', toggleClass: 'is-live' });
    return;
  }

  const dist = () => track.scrollWidth - pin.clientWidth;
  const tl = gsap.timeline({
    scrollTrigger: { trigger: pin, pin: true, start: 'top top', end: () => '+=' + dist(), scrub: true, invalidateOnRefresh: true },
  });
  tl.to(track, { x: () => -dist(), ease: 'none' });

  for (const d of items) {
    const across = { trigger: d, containerAnimation: tl, start: 'left right', end: 'right left', scrub: true };
    // creature and name slide at different rates, so the layers part as the dossier crosses
    gsap.fromTo(d.querySelector('.dossier__img'), { xPercent: 8 }, { xPercent: -8, ease: 'none', scrollTrigger: across });
    gsap.fromTo(d.querySelector('.dossier__name'), { xPercent: -4 }, { xPercent: 4, ease: 'none', scrollTrigger: { ...across } });
    ScrollTrigger.create({ trigger: d, containerAnimation: tl, start: 'left center', end: 'right center', toggleClass: 'is-live' });
  }

  // keyboard: tabbing into an off-screen dossier scrolls the pinned track to it
  sec.addEventListener('focusin', (e) => {
    const d = (e.target as Element).closest<HTMLElement>('.dossier');
    const st = tl.scrollTrigger;
    if (!d || !st) return;
    const y = st.start + Math.min(1, d.offsetLeft / dist()) * (st.end - st.start);
    if (lenis) lenis.scrollTo(y, { immediate: true });
    else scrollTo(0, y);
  });
}
