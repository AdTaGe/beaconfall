import '@fontsource/instrument-serif/400.css';
import '@fontsource/spectral/300.css';
import '@fontsource/spectral/400.css';
import '@fontsource/spectral/500.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/hero.css';
import { getQualityTier, readEnv } from './lib/quality';

const tier = getQualityTier(readEnv());
document.documentElement.dataset.tier = tier;

const heroCanvas = document.getElementById('hero-canvas') as HTMLCanvasElement | null;
if (tier === 'full' && heroCanvas) {
  // code-split: lite/static never download three
  import('./scenes/hero-scene')
    .then(({ createHeroScene }) => {
      const scene = createHeroScene(heroCanvas, { tier });
      const hero = heroCanvas.parentElement!;
      // shortcut: plain scroll listener, swap for Lenis when it lands
      const onScroll = () => scene.setScroll(scrollY / hero.offsetHeight);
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
  addEventListener('keydown', (e) => e.key === 'Escape' && (set(false), toggle.focus()));
}
