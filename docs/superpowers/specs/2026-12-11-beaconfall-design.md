# BEACONFALL — official site for a fictional sci-fi book series (design)

Approved by the user on 2026-12-11.

## Intent
A premium, cinematic, dark sci-fi site for an original (fictional) book series. Doubles as a benchmark of Claude skills, so the process is logged in BUILD_LOG.md.

## Universe
2091: an orbital mining station breaches a comet core. A bioluminescent spore fog — **the Tide** — rises from the coasts every night and changes whatever stays inside it. Survivors live in lighthouse-cities (**Beacons**); light is the only thing that holds the Tide back. When a lamp goes out, the city falls that night: *Beaconfall*. Fictional author: Oren Hale. The site states plainly that this is a fictional universe.

Books: I *The Last Lamp*, II *Tidewalkers*, III *The Lantern Choir* (forthcoming). Editions: Hardcover, Deluxe (sprayed edges), eBook. Links go to `.example` domains. No press, awards, sales figures or reviews.

## Creatures and layer roles
| Name | Kind | Layer role |
|---|---|---|
| Tidemother | colossal core of the fog | behind the hero title |
| Gaunt Choir | tall, many-throated voice mimic | claws over the bestiary heading |
| Wickmoth | giant moth, wing dust snuffs lamps | wings over text |
| Saltjaw | amphibious sea-wall climber | climbs a section edge, drifts on scroll |
| Hollow Warden | old diving suit fused with fog | clings to the excerpt section edge |
| Rustcrown | scavenger wearing scrap | map/timeline edge |
Each has a dossier: kind, origin, threat level (Lamp / Ember / Dark), one line of dialogue.

## Sitemap (single long page)
1. Hero — WebGL fog + lighthouse beam; Tidemother breathes behind the title.
2. Lore "The Night the Tide Came" — scroll camera descends from the beacon into the fog; parallax layers + depth displacement.
3. Bestiary — pinned horizontal gallery, 6 dossiers.
4. The Books — 3 covers + edition choices.
5. Read by Lamplight — chapter excerpt.
6. The Beacon Coast — map + timeline.
7. Newsletter "Keep the lamp lit" + footer.

## Signature interactions
- A. Steer the beam: mouse rotates the lighthouse beam in the hero; where it lands the fog thins and the creature's depth-mapped surface shows.
- B. Read by lamplight: excerpt sits in darkness; the cursor lights a radial pool. Mobile / reduced motion: lit progressively by scroll.
- C. Rising Tide: shader fog rises over the map/timeline with scroll, "drowning" events in order; edge creatures shift with the fog line.

## Constraints
- Vite + TypeScript, Three.js, GSAP + ScrollTrigger, Lenis; static output.
- Responsive 1440/1024/768/390; prefers-reduced-motion; light WebGL on mobile (CSS fog + static layers).
- WebP/AVIF, lazy-load, good LCP. No video, no 3D models.
- Images only via Higgsfield nano_banana_3 / seedream_5_5 / gpt_image_2_6; hard budget 50 credits, every generation estimated first and logged in assets/CREDITS.md.

## Approaches
- Single long scroll page (chosen): the story flows uninterrupted; one WebGL context; simplest static deploy.
- Multi-page (home + bestiary + books): better for SEO depth, but breaks the cinematic scroll and multiplies WebGL setup. Rejected.
- Pure CSS/2.5D without Three.js: lighter, but cannot deliver the volumetric beam/fog the brief promises. Rejected; used only as the mobile/reduced-motion fallback.

## Budget sketch (~36 of 50 credits)
Comps at 1K ~3, hero + logo 4, parallax layers + depth maps ~6, 6 creature cutouts 4.5, 3 seedream poses 4.5, 3 covers 6, lore scenes + map ~4, spare ~4. Approved comp images are reused as finals where possible.

## Left to the builder
Exact palette/type (impeccable DESIGN.md decides), copy (humanizer pass), motion tuning.
