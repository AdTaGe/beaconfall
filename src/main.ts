import '@fontsource/instrument-serif/400.css';
import '@fontsource/spectral/300.css';
import '@fontsource/spectral/400.css';
import '@fontsource/spectral/500.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/hero.css';
import './styles/lore.css';
import './styles/bestiary.css';
import './styles/books.css';
import './styles/excerpt.css';
import './styles/coast.css';
import './styles/closing.css';
import './styles/motion.css';
import { getQualityTier, readEnv, motionOptIn, setMotionOptIn } from './lib/quality';
import { initMotion } from './lib/motion';
import { initLore } from './sections/lore';
import { initBestiary } from './sections/bestiary';
import { initBooks } from './sections/books';
import { initExcerpt } from './sections/excerpt';
import { initCoast } from './sections/coast';
import { initNewsletter } from './sections/newsletter';
import { initFoil } from './sections/foil';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { lampFollow, lampRevealAll } from './lib/lamp';

document.documentElement.classList.add('js');
const tier = getQualityTier(readEnv());
document.documentElement.dataset.tier = tier;

// OS asks for reduced motion: offer the visitor an explicit switch instead of silently freezing the page
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const on = motionOptIn();
  if (on) document.documentElement.dataset.motion = 'on';
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'motion-switch';
  b.setAttribute('aria-pressed', String(on));
  b.textContent = on ? 'Reduce motion' : 'Turn motion on';
  b.addEventListener('click', () => { setMotionOptIn(!on); location.reload(); });
  document.body.append(b);
}

const { lenis } = initMotion(tier);
initLore(tier);
initBestiary(tier, lenis);
initBooks(tier);
initExcerpt(tier);
initCoast(tier);
initNewsletter();
initFoil(tier); // after initCoast: its end is measured after the coast pin

// drift loops (Ken Burns, drifters) run only while their section is on screen
if (tier === 'full') for (const s of document.querySelectorAll('#bestiary, #newsletter')) ScrollTrigger.create({ trigger: s, toggleClass: 'is-onscreen' });
const letter = document.getElementById('newsletter');
const letterLamp = letter?.querySelector<HTMLElement>('.letter__lamp');
if (letter && letterLamp && !lampRevealAll(tier, matchMedia('(hover: hover) and (pointer: fine)').matches)) lampFollow(letter, letterLamp, 320);

const heroCanvas = document.getElementById('hero-canvas') as HTMLCanvasElement | null;
if (tier === 'full' && heroCanvas) {
  // code-split: lite/static never download three
  import('./scenes/hero-scene')
    .then(({ createHeroScene }) => {
      const hero = document.getElementById('hero')!;
      let heroH = hero.offsetHeight;
      const ro = new ResizeObserver(() => (heroH = hero.offsetHeight));
      const scene = createHeroScene(heroCanvas, {
        onFallback: () => (removeEventListener('scroll', onScroll), ro.disconnect()),
      });
      // shortcut: plain scroll listener, swap for Lenis when it lands
      // a collapsed hero (height 0) would hand the scene NaN or Infinity
      function onScroll() { scene.setScroll(heroH > 0 ? scrollY / heroH : 0); }
      ro.observe(hero);
      addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    })
    .catch(() => {}); // WebGL unavailable: the CSS beam and <img> plate stay
}

const toggle = document.querySelector<HTMLButtonElement>('.nav-toggle');
const nav = document.getElementById('site-nav');
if (toggle && nav) {
  const set = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    nav.dataset.open = String(open);
  };
  toggle.addEventListener('click', () => set(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => (e.target as HTMLElement).closest('a') && set(false));
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') (set(false), toggle.focus());
  });
}
