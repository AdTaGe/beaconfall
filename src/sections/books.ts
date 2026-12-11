const NAMES: Record<string, string> = { hardcover: 'hardcover', deluxe: 'deluxe', ebook: 'eBook' };

// The order plate is a real link to the hardcover in HTML; the edition radios retarget it.
export function initBooks(): void {
  for (const a of document.querySelectorAll<HTMLAnchorElement>('#books a[data-order]')) {
    const book = a.closest('.book')!;
    const status = book.appendChild(Object.assign(document.createElement('p'), { className: 'vh' }));
    status.setAttribute('aria-live', 'polite'); // tells screen readers the order link now points elsewhere
    const set = (ed: string) => {
      a.href = `https://shop.beaconfall.example/${a.dataset.order}/${ed}`;
      a.textContent = `Order the ${NAMES[ed]}`;
    };
    book.addEventListener('change', (e) => {
      set((e.target as HTMLInputElement).value);
      status.textContent = `Order link: ${a.textContent}`;
    });
    set(book.querySelector<HTMLInputElement>('input:checked')?.value ?? 'hardcover'); // browsers restore form state on back
  }
}
