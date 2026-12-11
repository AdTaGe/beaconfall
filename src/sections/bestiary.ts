import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type Lenis from 'lenis';
import type { Tier } from '../lib/quality';

// Dossier markup is static in index.html; this only adds the pin, parallax, live state and focus handling.
export function initBestiary(tier: Tier, lenis: Lenis | null = null): void {
  const sec = document.getElementById('bestiary');
  const pin = sec?.querySelector<HTMLElement>('.bestiary__pin');
  const track = sec?.querySelector<HTMLElement>('.bestiary__track');
  if (!sec || !pin || !track) return;
  const items = [...track.querySelectorAll<HTMLElement>('.dossier')];
  const unlive = () => items.forEach((d) => d.classList.remove('is-live'));

  // stacked: the dossier crossing the middle of the screen is the live one
  const stacked = () => {
    for (const d of items) ScrollTrigger.create({ trigger: d, start: 'top center', end: 'bottom center', toggleClass: 'is-live' });
    return unlive;
  };
  if (tier !== 'full') return void stacked();

  // same breakpoint as the stacked mobile CSS, so narrowing a full-tier window falls back and widening restores the pin
  const mm = gsap.matchMedia();
  mm.add('(max-width: 768px)', stacked);
  mm.add('(min-width: 769px)', () => {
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
    const onFocus = (e: FocusEvent) => {
      const d = (e.target as Element).closest<HTMLElement>('.dossier');
      const st = tl.scrollTrigger;
      if (!d || !st) return;
      const y = st.start + Math.min(1, d.offsetLeft / dist()) * (st.end - st.start);
      if (lenis) lenis.scrollTo(y, { immediate: true });
      else scrollTo(0, y);
    };
    sec.addEventListener('focusin', onFocus);
    return () => (sec.removeEventListener('focusin', onFocus), unlive());
  });
}
