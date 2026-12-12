# Visual round 2: brief

The user looked at the finished site. They liked the hero, the coast and the newsletter's idea. The rest reads as too plain, too empty, and repetitive. They want a visual feast, with continuous atmosphere and no dead space. Spend the effort on visuals, not new systems. Reuse what exists: `initMotion(tier)`, gsap/ScrollTrigger/Lenis, `lampMask`/`lampRevealAll` in `src/lib/lamp.ts`, the tiers on `html[data-tier]`, and the reduced-motion paths.

The new images are already in `public/img/` (WebP, big plus half size):

| File | Size (big) | Use |
|---|---|---|
| env-tidemother(-1200).webp | 2400x1357 | Bestiary env 1. Its scene replaces the repeated Tidemother face cutout. |
| env-gaunt(-1200).webp | 2400x1357 | Bestiary env 2. Choir loft at top, survivors bottom-right. |
| env-wickmoth(-1200).webp | 2400x1357 | Bestiary env 3. Lantern market, lamplighter right. |
| env-saltjaw(-1200).webp | 2400x1357 | Bestiary env 4. Harpooner on a wreck at the right, facing left. |
| env-warden(-1200).webp | 2400x1357 | Bestiary env 5. Lighthouse stairwell; the Warden at the right, a child with a candle at the left. |
| env-rustcrown(-1200).webp | 2400x1357 | Bestiary env 6. Ship-breaking yard, convoy on a gangway at the right. |
| letter-keeper(-1200).webp | 2400x1357 | Newsletter. Keeper at the left points at an empty dark ivy arch at the centre-left (arch about x 10–60%, y 10–90%). |
| read-library(-1200).webp | 2400x1357 | Read section: a library revealed only under the lamp. |
| glow-pages(-600).webp | 1200x2133 | Drifting pages on pure black. Use `mix-blend-mode: screen`. |
| glow-lanterns(-600).webp | 1200x2133 | Hanging lantern column on black. Screen blend. |
| glow-drifters(-1200).webp | 2400x1350 | New creatures, "Tide drifters" (glowing jellyfish), on black. Screen blend. |

## Changes

1. **Bestiary: one continuous, changing world.**
   - Behind the pinned horizontal track, add a full-bleed environment layer: one env image per dossier, stacked.
   - As the track moves, the active dossier's environment cross-fades in, with a slow Ken Burns drift and a slight horizontal parallax against the track. The background never goes empty.
   - Darken with a left-side gradient scrim so the dossier text stays ≥4.5:1.
   - The environments carry a faint mouse parallax on tier full: the image shifts a few px opposite the pointer, and the cutout creatures shift the other way.
   - Tidemother dossier: drop the repeated face image and let env-tidemother be its picture (you may enlarge it on the right).
   - Wickmoth: the moth cutout currently sits over the text and makes it unreadable. Move it so it overlaps the heading only lightly (claws or wing over a letter edge is fine). Body text must stay clean.
   - Saltjaw faces empty space. With env-saltjaw the harpooner on the wreck now sits in front of it. Position Saltjaw so it faces him.
   - Tide drifters: 2–3 crops or instances of glow-drifters float slowly across the bestiary (screen blend, low opacity, behind the text), as extra creatures.
   - On mobile and the unpinned layout, each dossier gets its env as its own background with the same scrim.
2. **Read by lamplight.**
   - Remove the Hollow Warden cling from the read section. The user disliked its pose and placement. It may reappear clinging to the Hollow Warden dossier edge, or be dropped; your call.
   - The section is long, so make its sides live. glow-pages drifts slowly down the left gutter and glow-lanterns the right (screen blend, scroll-linked parallax at different speeds, plus slow CSS drift). Drifters may join.
   - Under the lamp, read-library shows faintly behind the text. It sits under a dark overlay, and the lamp pool reveals it at about 25% so the text stays readable.
   - Static tier: everything at rest, the library hidden, the sides still shown dimly.
3. **More lamplight.** Add the same lamp-reveal (pointer-following radial mask) in two more places:
   - the Bestiary environments: hovering brightens the environment around the cursor
   - the newsletter illustration
   Use the existing lamp helper. Fine pointer, tier full only.
4. **Coast.**
   - The Rustcrown prowler should fade into the fog and be gone as the tide completes. Its opacity and blur follow the tide progress, reaching 0 at full tide.
   - The map also moves with the fog: a slow scale and pan scrubbed by the same progress, about 1.00→1.08 with a slight drift. Labels must move with the map: transform their shared parent.
5. **Newsletter "Keep the lamp lit": a visual feast.**
   - letter-keeper fills the section as a full-bleed background, with the form placed inside the dark arch. The keeper on the left points at it.
   - Glowing mint ivy blossoms can pulse gently (CSS opacity on an overlay, or none if it doesn't look good).
   - Add a few drifting fireflies or drifters.
   - Keep the form contrast ≥4.5:1 by giving the form a dark translucent panel inside the arch.
   - On mobile, crop so the keeper's pointing hand and the arch stay; the form goes below or inside.
6. **Lore.** Leave it as it is.

## Rules

- Max 2 pins, as now.
- No new rAF loops beyond the lamp helper that already exists.
- Animations pause offscreen.
- Reduced motion / static tier: no drift, no parallax, everything visible and at rest.
- Lazy-load everything below the hero (`loading="lazy"`, width/height set, `alt=""` for decorative images, real alt for content images).
- Zero console errors, `npm run build` clean, vitest green, no horizontal scroll at 1440/1024/768/390.
- Do not touch hero composition.
