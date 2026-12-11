import '@fontsource/instrument-serif/400.css';
import '@fontsource/spectral/300.css';
import '@fontsource/spectral/400.css';
import '@fontsource/spectral/500.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/hero.css';
import { getQualityTier, readEnv } from './lib/quality';

document.documentElement.dataset.tier = getQualityTier(readEnv());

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
