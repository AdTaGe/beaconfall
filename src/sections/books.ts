import type { Tier } from '../lib/quality';

const NAMES: Record<string, string> = { hardcover: 'hardcover', deluxe: 'deluxe', ebook: 'eBook' };
const FADE = { duration: 150, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' };

// The order plate is a real link to the hardcover in HTML; the edition radios retarget it.
export function initBooks(tier: Tier): void {
  for (const a of document.querySelectorAll<HTMLAnchorElement>('#books a[data-order]')) {
    const book = a.closest('.book')!;
    const label = a.querySelector<HTMLElement>('.btn__label')!;
    const live = book.appendChild(Object.assign(document.createElement('p'), { className: 'vh' }));
    live.setAttribute('aria-live', 'polite'); // tells screen readers the order link now points elsewhere
    const set = (ed: string) => {
      a.href = `https://shop.beaconfall.example/${a.dataset.order}/${ed}`;
      label.textContent = `Order the ${NAMES[ed]}`;
    };
    book.addEventListener('change', (e) => {
      const old = label.textContent;
      set((e.target as HTMLInputElement).value);
      live.textContent = `Order link: ${label.textContent}`;
      if (tier === 'static' || old === label.textContent) return; // static: instant
      // cross-fade: the old label fades out on top while the new one fades in
      const ghost = a.appendChild(Object.assign(document.createElement('span'), { className: 'btn__ghost', textContent: old }));
      ghost.setAttribute('aria-hidden', 'true');
      ghost.animate({ opacity: [1, 0] }, FADE).finished.finally(() => ghost.remove());
      label.animate({ opacity: [0, 1] }, FADE);
    });
    set(book.querySelector<HTMLInputElement>('input:checked')?.value ?? 'hardcover'); // browsers restore form state on back
  }
}
