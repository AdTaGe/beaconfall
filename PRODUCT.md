# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Vite + TypeScript, Three.js, GSAP + ScrollTrigger, Lenis smooth scroll. Static build output, deployable to Vercel/Netlify. (User-specified.)

## Users
Primary: designers, judges and reviewers looking at the site as a craft showcase. They arrive curious, scroll the whole thing, try every interaction and judge it on atmosphere, layering, motion and finish. Secondary: dark sci-fi readers who find the fictional series and want to step into its world.

## Product Purpose
The official site of **BEACONFALL**, a fictional dark sci-fi book series by fictional author Oren Hale. It shows what an immersive, cinematic book-series site can be, and it also serves as a benchmark of Claude design and build skills (process logged in BUILD_LOG.md). Success: a visitor remembers the world after one visit and reads the excerpt to the end.

## Positioning
The site's own mechanism matches the story's: light holds back the Tide. The visitor steers the lamp, reads by lamplight and watches the fog rise. Interaction is the narrative device, not decoration.

## Operating Context
Desktop first-view at 1440 wide with mouse; also reviewed at 1024, 768 and 390. Viewed in modern evergreen browsers; mobile devices get a lighter WebGL path.

## Capabilities and Constraints
- Single long scroll page: hero, lore, bestiary, books, excerpt ("Read by Lamplight"), map/timeline, newsletter, footer.
- **Primary action: read the excerpt.** Books (Hardcover / Deluxe / eBook) and the newsletter are secondary.
- Newsletter has no backend: client-side validation and a confirmation state only.
- No video and no 3D model files. Motion comes from still images: parallax layers, depth-map displacement, shader fog, light beams, scroll camera.
- All imagery generated with Higgsfield (nano_banana_3, seedream_5_5, gpt_image_2_6) under a hard 50-credit budget, logged in assets/CREDITS.md.
- Images ship as WebP/AVIF with lazy loading; LCP must stay good.
- Site language: English.

## Brand Commitments
- Name: BEACONFALL. Books: I *The Last Lamp*, II *Tidewalkers*, III *The Lantern Choir* (forthcoming).
- World: in 2091 a comet-born bioluminescent spore fog, the Tide, rises nightly; survivors live in lighthouse-cities called Beacons. When a lamp dies, the city falls.
- Creatures: Tidemother, Gaunt Choir, Wickmoth, Saltjaw, Hollow Warden, Rustcrown. Each has kind, origin, threat level (Lamp / Ember / Dark) and one line.
- Fully original IP; nothing borrowed from other franchises (e.g. huxleysaga.com is a structural reference only).

## Evidence on Hand
None real. Do not fabricate press quotes, awards, sales numbers, reviews or testimonials. The site states plainly that the series and author are fictional. Contact addresses use `.example` domains.

## Product Principles
1. The light is the interface: every signature interaction comes from the lamp-versus-Tide premise.
2. The excerpt is the destination; everything above it leads there.
3. Creatures share the page with the type: behind it, over it and climbing it.
4. Cinematic but never janky: motion degrades gracefully on mobile and under reduced motion.
5. Honest fiction: clearly fictional, no fake social proof.

## Accessibility & Inclusion
WCAG 2.2 AA: text contrast on dark surfaces, full keyboard access, visible focus, meaningful alt text for creatures and covers, prefers-reduced-motion respected (no scroll-jacking or flicker), and the excerpt stays readable without the lamp effect.
