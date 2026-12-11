import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import type { Tier } from './quality';

export function initMotion(tier: Tier): { lenis: Lenis | null } {
  gsap.registerPlugin(ScrollTrigger);
  let lenis: Lenis | null = null;

  if (tier !== 'static') {
    const l = (lenis = new Lenis());
    l.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => l.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);

    // Lenis owns the scroll, so same-page links scroll through it; focus moves too, so the skip link still skips.
    document.addEventListener('click', (e) => {
      const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href^="#"]');
      const target = a && a.hash.length > 1 ? document.getElementById(a.hash.slice(1)) : null;
      if (!target || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      l.scrollTo(target);
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      history.pushState(null, '', a!.hash);
    });
  }

  const refresh = () => ScrollTrigger.refresh();
  document.fonts.ready.then(refresh);
  if (document.readyState === 'complete') refresh();
  else addEventListener('load', refresh, { once: true });

  return { lenis };
}
