export function validateEmail(raw: string): { ok: true; value: string } | { ok: false; message: string } {
  const value = raw.trim().toLowerCase();
  if (!value) return { ok: false, message: 'Enter your email address.' };
  // shortcut: shape check only (local@domain.tld); there is no server to verify against
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return { ok: false, message: 'That address looks incomplete.' };
  return { ok: true, value };
}
