import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Tier } from '../lib/quality';
import { polyline, type Pt } from '../lib/thread';

const NS = 'http://www.w3.org/2000/svg';
const SECTIONS = ['#tide', '#bestiary', '#books', '#read'];

// The foil thread: one brass hairline from the hero lamp down the left margin, a node per section, ending in the coast
// timeline's rule. Its draw is page progress (full, lite); static draws it whole. Created by JS, so JS-off has no thread.
export function initFoil(tier: Tier): void {
  initThread(tier);
  if (tier !== 'static' && 'registerProperty' in CSS) initCatch(); // no @property: headings stay solid brass
}

function initThread(tier: Tier): void {
  const lamp = document.querySelector('.hero__plate--lighthouse');
  const coast = document.getElementById('coast');
  const gauge = coast?.querySelector('.coast__gauge');
  if (!lamp || !coast || !gauge) return;

  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'thread');
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = `<defs><linearGradient id="thread-g" gradientUnits="userSpaceOnUse" x1="0" x2="0"><stop offset="0" stop-color="#c19c61"/><stop offset="1" stop-color="#9c7947"/></linearGradient></defs><path class="thread__line" stroke="url(#thread-g)" vector-effect="non-scaling-stroke"/>`;
  const grad = svg.querySelector('linearGradient')!;
  const path = svg.querySelector('path')!;
  document.body.append(svg);

  const narrow = matchMedia('(max-width: 768px)'); // margin too narrow: CSS hides the layer
  let total = 0, marks: number[] = [], nodes: SVGRectElement[] = [], endScroll = 1;
  const pageY = (el: Element) => el.getBoundingClientRect().top + scrollY;

  const build = () => {
    if (narrow.matches) return;
    const L = lamp.getBoundingClientRect();
    const start: Pt = { x: L.left + L.width * 0.43, y: L.top + scrollY + L.height * 0.17 }; // the lamp glass, measured on the plate
    const m = Math.round(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--pad-x')) * innerWidth / 200) || 34; // margin centre
    const sec = coast.parentElement?.classList.contains('pin-spacer') ? coast.parentElement : coast; // natural top, pinned or not
    const ruleTop = parseFloat(getComputedStyle(gauge, '::before').top) || 0;
    const G = gauge.getBoundingClientRect();
    const end: Pt = { x: G.left, y: pageY(sec) + (G.top - coast.getBoundingClientRect().top) + ruleTop };

    const ys = SECTIONS.map((s) => {
      const h = document.querySelector(`${s} h2`)!;
      return pageY(h) + parseFloat(getComputedStyle(h).fontSize) * 0.48; // beside the heading's first line
    });
    const pts: Pt[] = [start, { x: m, y: start.y + (start.x - m) }, ...ys.map((y) => ({ x: m, y })), { x: m, y: end.y - (end.x - m) }, end];
    const p = polyline(pts);
    total = p.total;
    marks = ys.map((_, i) => p.at[i + 2] / total);
    path.setAttribute('d', p.d);
    path.style.strokeDasharray = `${total} ${total}`;
    grad.setAttribute('y1', String(start.y));
    grad.setAttribute('y2', String(end.y));
    svg.setAttribute('width', String(Math.ceil(end.x + 8)));
    svg.setAttribute('height', String(Math.ceil(end.y + 8)));

    nodes.forEach((n) => n.remove());
    nodes = ys.map((y) => {
      const n = svg.appendChild(document.createElementNS(NS, 'rect'));
      n.setAttribute('class', 'thread__node');
      Object.entries({ x: -3.5, y: -3.5, width: 7, height: 7, transform: `translate(${m} ${y}) rotate(45)` }).forEach(([k, v]) => n.setAttribute(k, String(v)));
      return n;
    });
    // done when the rule's top reaches mid-screen, or at the coast pin's start if the rule already sits higher there
    endScroll = Math.max(pageY(sec), end.y - innerHeight / 2);
  };

  const draw = (progress: number) => {
    path.style.strokeDashoffset = String(total * (1 - progress));
    nodes.forEach((n, i) => n.classList.toggle('is-lit', progress >= marks[i]));
  };

  if (tier === 'static') {
    const whole = () => (build(), draw(1));
    ScrollTrigger.addEventListener('refresh', whole);
    whole();
    return;
  }
  // measured inside end(), during refresh, after the coast pin has re-measured itself
  ScrollTrigger.create({ start: 0, end: () => (build(), endScroll), onUpdate: (s) => draw(s.progress), onRefresh: (s) => draw(s.progress) });
}

// Foil catch: each section heading's highlight sweeps once, the first time it enters view. CSS does the sweep.
function initCatch(): void {
  for (const h of document.querySelectorAll<HTMLElement>('main section h2')) {
    h.classList.add('foil');
    ScrollTrigger.create({ trigger: h, start: 'top 80%', once: true, onEnter: () => h.classList.add('is-caught') });
  }
}
