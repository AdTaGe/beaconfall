import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Tier } from '../lib/quality';
import { lampMask, lampRevealAll } from '../lib/lamp';

const KEY = 'beaconfall:page-lit';
const RADIUS = 240;
const NAV_KEYS = new Set(['Tab', 'ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'Home', 'End']);

export function initExcerpt(tier: Tier): void {
  const sec = document.getElementById('read');
  const body = sec?.querySelector<HTMLElement>('.read__body');
  const text = sec?.querySelector<HTMLElement>('.read__text');
  const helper = sec?.querySelector<HTMLElement>('.read__helper');
  const toggle = helper?.querySelector('button');
  if (!sec || !body || !text || !helper || !toggle) return;
  if (tier === 'full') {
    ScrollTrigger.create({ trigger: sec, toggleClass: 'is-onscreen' }); // the side drift loops run only in view
    // the gutters' glowing pages and lanterns rise at different speeds as the page scrolls
    const scrollTrigger = { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true };
    gsap.fromTo(sec.querySelector('.read__drift--pages'), { yPercent: 0 }, { yPercent: -22, ease: 'none', scrollTrigger });
    gsap.fromTo(sec.querySelector('.read__drift--lanterns'), { yPercent: 0 }, { yPercent: -32, ease: 'none', scrollTrigger: { ...scrollTrigger } });
  }
  // no steerable lamp (lite, static/reduced motion, touch): the page stays lit as authored
  if (lampRevealAll(tier, matchMedia('(hover: hover) and (pointer: fine)').matches)) return;

  helper.hidden = false;
  sec.classList.add('is-lamp');

  // storage throws in some privacy modes; then the toggle just doesn't persist
  const store = (f: () => unknown) => { try { return f(); } catch { return null; } };
  let pinned = store(() => sessionStorage.getItem(KEY)) === '1';
  let keyboard = false; // keyboard readers never steer the lamp, so they get the lit page
  const sync = () => {
    sec.classList.toggle('is-lit', pinned || keyboard);
    toggle.setAttribute('aria-pressed', String(pinned));
  };
  toggle.addEventListener('click', () => {
    pinned = !pinned;
    store(() => (pinned ? sessionStorage.setItem(KEY, '1') : sessionStorage.removeItem(KEY)));
    sync();
  });
  // only keys pressed while the page is on screen: arrowing through other sections leaves the lamp alone
  const onScreen = () => { const r = sec.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; };
  addEventListener('keydown', (e) => NAV_KEYS.has(e.key) && !keyboard && onScreen() && ((keyboard = true), sync()));
  sec.addEventListener('focusin', (e) => (e.target as Element).matches(':focus-visible') && ((keyboard = true), sync()));

  // lamp position in .read__body coordinates; it rests on the opening line until the reader picks it up
  let x = 180, y = 24, tx = x, ty = y, cx = 0, cy = 0;
  let inside = false, raf = 0, last = 0;
  const paint = () => {
    text.style.maskImage = lampMask(Math.round(x), Math.round(y), RADIUS);
    body.style.setProperty('--lx', `${Math.round(x)}px`);
    body.style.setProperty('--ly', `${Math.round(y)}px`);
  };
  const frame = (t: number) => {
    const k = 1 - Math.pow(0.82, last ? Math.min(t - last, 64) / 16.67 : 1); // ~0.18 per 60fps frame: the lamp has weight
    last = t;
    x += (tx - x) * k;
    y += (ty - y) * k;
    paint();
    if (Math.abs(tx - x) + Math.abs(ty - y) > 0.5) raf = requestAnimationFrame(frame);
    else (raf = 0), (last = 0);
  };
  const aim = () => {
    const r = body.getBoundingClientRect();
    tx = cx - r.left;
    ty = cy - r.top;
    raf ||= requestAnimationFrame(frame);
  };
  sec.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    (cx = e.clientX), (cy = e.clientY), (inside = true);
    if (keyboard) (keyboard = false), sync();
    aim();
  });
  sec.addEventListener('pointerleave', () => (inside = false)); // the lamp rests where it was
  addEventListener('scroll', () => inside && aim(), { passive: true }); // wheel: the page moves under a still lamp

  sync();
  paint();
}
