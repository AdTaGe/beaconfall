# BEACONFALL

An official-style website for **BEACONFALL**, a fictional dark sci-fi book series by the invented author Oren Hale. In 2091 a bioluminescent spore fog called the Tide comes ashore, and the survivors live in lighthouse-cities called Beacons.

Everything here is fiction: the series, the author, the creatures and the places. All imagery was generated for this site, and there are no real press quotes, awards, sales figures or reviews. Contact addresses use the `.example` domain.

## Run

```bash
npm install
npm run dev                      # development server
npm run build && npm run preview # production build on http://localhost:4173
npm test                         # unit tests (vitest)
```

## Stack

Vite and TypeScript, Three.js for the WebGL beam, fog and particles in the hero, GSAP and ScrollTrigger, Lenis. The output is a static site.

## Page sections

- **Hero:** a beam you steer with the mouse.
- **The Tide (lore):** the world's backstory.
- **Bestiary:** six creature dossiers in a pinned horizontal track with changing environments.
- **The Books:** three books, with edition choices.
- **Read by lamplight:** a chapter excerpt revealed by a lamp-light cursor.
- **The Beacon Coast:** a map and timeline that the rising Tide drowns as you scroll.
- **Newsletter:** a demo form; nothing is sent anywhere.
- **Footer.**

The page has three quality tiers. With reduced motion everything is shown at rest. Phones and low-power devices get a lighter version without the WebGL scene. Desktop gets the full experience.

The build process, the skills used and Lighthouse scores are in [BUILD_LOG.md](BUILD_LOG.md). Image credits per model are in [assets/CREDITS.md](assets/CREDITS.md).
