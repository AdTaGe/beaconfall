import { validateEmail } from '../lib/email';

// Demo form: validates in place and never sends anything.
export function initNewsletter(): void {
  const form = document.querySelector<HTMLFormElement>('.letter__form');
  const input = form?.querySelector<HTMLInputElement>('input');
  const error = form?.querySelector<HTMLElement>('.letter__error');
  if (!form || !input || !error) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const r = validateEmail(input.value);
    if (!r.ok) {
      error.textContent = r.message;
      input.setAttribute('aria-invalid', 'true');
      input.focus();
      return;
    }
    const done = document.createElement('p');
    done.className = 'letter__done';
    done.tabIndex = -1;
    done.textContent = "You're on the list. We'll write when Book III has a date.";
    form.replaceWith(done);
    done.focus();
  });
  // once corrected, stop announcing it as invalid
  input.addEventListener('input', () => {
    if (input.hasAttribute('aria-invalid') && validateEmail(input.value).ok) {
      input.removeAttribute('aria-invalid');
      error.textContent = '';
    }
  });
}
