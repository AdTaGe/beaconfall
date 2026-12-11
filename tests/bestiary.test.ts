import { describe, it, expect } from 'vitest';
import html from '../index.html?raw';

// The dossiers are static markup in index.html; check what a no-JS reader gets.
const articles = [...html.matchAll(/<article class="dossier[\s\S]*?<\/article>/g)].map((m) => m[0]);

describe('bestiary dossiers', () => {
  it('lists the six creatures in copy order', () => {
    const names = articles.map((a) => a.match(/<h3[^>]*>([^<]+)<\/h3>/)![1]);
    expect(names).toEqual(['The Tidemother', 'Gaunt Choir', 'Wickmoth', 'Saltjaw', 'Hollow Warden', 'Rustcrown']);
  });
  it('lights one lamp per threat step, with the text label present', () => {
    for (const a of articles) {
      const label = a.match(/<\/span>(Lamp|Ember|Dark)<\/dd>/)![1] as 'Lamp' | 'Ember' | 'Dark';
      const lit = (a.match(/class="lamp is-lit"/g) ?? []).length;
      expect(lit).toBe({ Lamp: 1, Ember: 2, Dark: 3 }[label]);
    }
  });
  it('labels each article by its name and gives every image its attributes', () => {
    for (const a of articles) {
      const id = a.match(/aria-labelledby="([^"]+)"/)![1];
      expect(a).toContain(`id="${id}"`);
      expect(a).toMatch(/<img [^>]*width="\d+" height="\d+" alt="[^"]+" loading="lazy"/);
    }
  });
});
