# BEACONFALL Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A single long-scroll static site for the fictional series BEACONFALL: WebGL beam-and-fog hero, lore parallax, creature bestiary with three layer plays, books, a lamplight excerpt, a tide-drowned coast timeline, a newsletter and a footer.

**Architecture:** Vite + TypeScript multi-module page. `index.html` holds all semantic content (works with JS off). `src/main.ts` decides a quality tier once, starts Lenis + GSAP ScrollTrigger, and mounts one module per section. Pure logic (tiering, tide math, email check, lamp mask) lives in `src/lib/` and is unit-tested with Vitest; visuals are verified with screenshots at 1440/1024/768/390.

**Tech Stack:** Vite 6, TypeScript 5, three, gsap (+ScrollTrigger), lenis, @fontsource/instrument-serif, @fontsource/spectral, vitest.

**Spec:** `docs/superpowers/specs/2026-12-11-beaconfall-design.md`, `PRODUCT.md`, approved comp `.impeccable/mocks/comp-3-beam.png`, measured spec `.impeccable/build/spec.json` (`impeccable comp-spec --print`).

## Global Constraints

- Site language English; every visible string is fictional and says so once in the footer ("BEACONFALL is a work of fiction…"). No press quotes, awards, sales numbers, reviews or testimonials.
- Contact addresses only on `.example` domains: `hello@beaconfall.example`, `rights@beaconfall.example`.
- Palette (from comp spec): ground `#0c1414`, ground-lift `#101e1e`, cloth `#17231f`, brass `#c19c61`, brass-deep `#9c7947`, brass-light `#e7c285`, ivory `#e5e6da`, ivory-dim `#a0a79e`, tide `#8fe0c4` (tide = only what is live now: beam edge, active dossier, line being read, drowned events).
- Type: display `Instrument Serif` 400 uppercase (hero title cap height 203px at 1344 wide → font-size `21.1vw`), reading/UI `Spectral` 300/400/500 + small caps for labels. Fonts self-hosted via @fontsource, `font-display: swap`. No other faces.
- Images only from `public/img/*.webp` (made by `scripts/optimize-images.py`); every `<img>` has width/height, `alt`, and `loading="lazy"` except hero plates (`fetchpriority="high"`).
- Quality tiers: `full` (desktop, WebGL ok, motion ok), `lite` (coarse pointer or ≤ 900px or ≤ 4 cores: no WebGL, CSS fog, lighter parallax), `static` (prefers-reduced-motion: no scroll-scrubbed motion, no flicker, no Lenis, content in final state).
- Max 2 pinned sections (bestiary horizontal, coast tide). No parallax on body copy.
- WCAG 2.2 AA: text contrast ≥ 4.5:1, visible focus (`2px solid #e7c285`, offset 3px), skip link, all controls reachable by keyboard.
- `npm run build` must produce `dist/` with zero TS errors; zero console errors in the browser.

## Review Focus

1. WebGL context fails or is unavailable → hero still shows the approved composition (plates + CSS beam) with no console error. Test: `quality.test.ts` "falls back to lite when WebGL is missing".
2. Reduced motion on → nothing scrubs, flickers or auto-moves; excerpt fully lit. Test: `quality.test.ts` "reduced motion wins over everything"; manual check with emulated media.
3. Touch device (no hover) → excerpt lamp and hero beam still work by scroll/tap position, never hide text permanently. Test: `lamp.test.ts` "coverage without pointer reveals all".
4. Newsletter with whitespace/uppercase/invalid input → trimmed, accepted when valid, inline error otherwise, no network call. Test: `email.test.ts`.
5. Resize / orientation change mid-scroll → ScrollTrigger refresh, no horizontal page scroll at 390px. Manual check: `document.documentElement.scrollWidth <= innerWidth` at each breakpoint.

---

### Task 1: Scaffold, tokens, quality tier, hero first viewport (static layer)

**Files:**
- Create: `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `src/main.ts`, `src/styles/tokens.css`, `src/styles/base.css`, `src/styles/hero.css`, `src/lib/quality.ts`, `tests/quality.test.ts`

**Interfaces:**
- Produces: `type Tier = 'full' | 'lite' | 'static'`; `getQualityTier(env: { reducedMotion: boolean; coarsePointer: boolean; width: number; cores: number; webgl: boolean }): Tier`; `readEnv(): Parameters<typeof getQualityTier>[0]`; `document.documentElement.dataset.tier` set in `main.ts`.
- Hero DOM ids later tasks use: `#hero`, `#hero-canvas` (canvas), `.hero__plate--creature`, `.hero__plate--lighthouse`, `.hero__fog`, `.hero__title`, `.hero__beam` (CSS beam fallback).

- [ ] **Step 1: Write failing tests** `tests/quality.test.ts`: reduced motion → `static` even on a big desktop; `{coarsePointer:true}` → `lite`; width 800 → `lite`; cores 4 → `lite`; webgl false → `lite`; desktop (1440, 8 cores, fine pointer, webgl) → `full`.
- [ ] **Step 2:** `npx vitest run` → FAIL (module missing).
- [ ] **Step 3:** Scaffold Vite TS project (deps above), implement `getQualityTier` and `readEnv`. Build the hero first viewport from `.impeccable/build/scaffold/layout.css` boxes at 1344×756 with the comp's exact words: wordmark "BEACONFALL / A SERIES BY OREN HALE", nav "The Tide · Bestiary · The Books · Read · The Coast" (anchors `#tide #bestiary #books #read #coast`), brass rule, title "BEACONFALL" cropped both edges, tagline "When the lamp dies, the city falls.", CTA "Read chapter one" → `#read`, link "Book I — The Last Lamp" → `#books`. Plates placed first: creature right of centre behind the title, lighthouse lower-left, fog bottom, CSS beam cone from lamp to upper right.
- [ ] **Step 4:** `npx vitest run` → PASS; `npm run build` → success; capture `.impeccable/review/hero-repro.png` and run `impeccable build-phase advance` until the hero gate passes.
- [ ] **Step 5:** Commit `feat: scaffold, tokens, quality tiers, hero first viewport`.

### Task 2: Hero WebGL scene (signature A: steer the beam)

**Files:** Create `src/scenes/hero-scene.ts`, `src/scenes/shaders/fog.frag.glsl`, `src/scenes/shaders/creature.frag.glsl`; Modify `src/main.ts`.

**Interfaces:**
- Consumes: `Tier`, `#hero-canvas`, `/img/tidemother.webp`, `/img/tidemother-depth.webp`.
- Produces: `createHeroScene(canvas: HTMLCanvasElement, opts: { tier: Tier }): { setScroll(p: number): void; dispose(): void }`.

- [ ] **Step 1:** Only on `full`: full-screen orthographic quad scene. Creature plane uses depth map for 2.5D parallax (UV offset = depth × pointer × 0.025) and breathing (scale 1 ± 0.012, 7 s period). Fog: fbm noise shader, tide-green tint, lit inside a beam cone whose angle follows pointer (lerp 0.06/frame) from the lamp origin (comp: x 17%, y 80%); fog thins inside the cone; ~300 drifting dust particles lit only inside the cone. Eye glint flicker every 6–11 s (random).
- [ ] **Step 2:** `setScroll(p)` dims and lowers the camera as the hero leaves; pause RAF when hero is off-screen (IntersectionObserver); DPR capped at 1.5; handle `webglcontextlost` by disposing and showing the CSS fallback.
- [ ] **Step 3:** Verify in browser: pointer moves beam, no console errors, 60fps on desktop (performance panel or `requestAnimationFrame` delta log removed after).
- [ ] **Step 4:** Commit `feat: WebGL beam, fog and depth-displaced Tidemother`.

### Task 3: Lore parallax + Bestiary (layer plays 1–3)

**Files:** Create `src/content/creatures.ts`, `src/sections/lore.ts`, `src/sections/bestiary.ts`, `src/styles/lore.css`, `src/styles/bestiary.css`; Modify `index.html`, `src/main.ts`.

**Interfaces:**
- Produces: `interface Creature { id: string; name: string; kind: string; origin: string; threat: 'Lamp' | 'Ember' | 'Dark'; line: string; img: string; imgSmall: string; alt: string }`; `creatures: Creature[]` (6, order: Tidemother, Gaunt Choir, Wickmoth, Saltjaw, Hollow Warden, Rustcrown); `initLore(tier: Tier): void`; `initBestiary(tier: Tier): void`.

- [ ] **Step 1:** Lore `#tide` "The night the Tide came": three layers (`lore-sky`, `lore-city`, `lore-rocks`) + fog, speeds −4/−10/−18 yPercent, text in three short dated beats (2091 / first night / the Beacons). Saltjaw climb cutout clings over the lore section's bottom edge (layer play 3), drifting up 40px with scroll.
- [ ] **Step 2:** Bestiary `#bestiary`: heading "Bestiary" with Gaunt Choir hands overlapping the top of the letters (play 2, z above text). Pinned horizontal track on `full`, each dossier owns the viewport; the creature sits behind its huge name on Tidemother/Rustcrown (play 1) and in front on others; Wickmoth's wings overlap its dossier text. `lite/static`: vertical stack, no pin. Threat meter: three lamps, lit count = Lamp 1 / Ember 2 / Dark 3, labelled in text.
- [ ] **Step 3:** Verify screenshots at 1440 and 390; keyboard can tab through dossiers.
- [ ] **Step 4:** Commit `feat: lore parallax and bestiary with layered creatures`.

### Task 4: Books + Read by Lamplight (signature B)

**Files:** Create `src/content/books.ts`, `src/content/excerpt.ts`, `src/lib/lamp.ts`, `tests/lamp.test.ts`, `src/sections/books.ts`, `src/sections/excerpt.ts`, `src/styles/books.css`, `src/styles/excerpt.css`.

**Interfaces:**
- Produces: `lampMask(x: number, y: number, radius: number): string` (CSS `radial-gradient` string for `mask-image`); `lampRevealAll(tier: Tier, hasPointer: boolean): boolean`.

- [ ] **Step 1: Failing tests** `tests/lamp.test.ts`: `lampMask(10,20,240)` contains `circle 240px at 10px 20px`; `lampRevealAll('static', true) === true`; `lampRevealAll('full', false) === true` ("coverage without pointer reveals all"); `lampRevealAll('full', true) === false`.
- [ ] **Step 2:** Implement; tests pass.
- [ ] **Step 3:** Books `#books`: three covers, each with edition radio group (Hardcover / Deluxe — sprayed edges, ribbon, endpaper map / eBook), button "Order the {edition}" linking to `https://shop.beaconfall.example/{book}/{edition}`; Book III labelled "Forthcoming", button "Notify me" → `#newsletter`. No prices.
- [ ] **Step 4:** Excerpt `#read`: Chapter One opening (~450 words, written in `excerpt.ts`), dark page; on `full` with pointer the text is dim (opacity .12) and a lamp pool reveals it at full contrast around the cursor; Hollow Warden cling cutout on the section's right edge. Otherwise fully lit. A visible toggle "Light the whole page" for accessibility.
- [ ] **Step 5:** Commit `feat: books with editions and lamplight excerpt`.

### Task 5: Coast & timeline (signature C), newsletter, footer

**Files:** Create `src/content/timeline.ts`, `src/lib/tide.ts`, `tests/tide.test.ts`, `src/lib/email.ts`, `tests/email.test.ts`, `src/sections/coast.ts`, `src/sections/newsletter.ts`, `src/styles/coast.css`, `src/styles/closing.css`.

**Interfaces:**
- Produces: `tideState(progress: number, count: number): { level: number; drowned: number; next: number }` (level = clamp(progress,0,1); drowned = floor(level×count); next = drowned < count ? drowned : -1); `validateEmail(raw: string): { ok: true; value: string } | { ok: false; message: string }`.

- [ ] **Step 1: Failing tests:** `tideState(0,7)` → `{level:0,drowned:0,next:0}`; `tideState(0.5,7).drowned === 3`; `tideState(1.2,7)` → `{level:1,drowned:7,next:-1}`; `tideState(-1,7).level === 0`. `validateEmail('  Ada@Beacon.EXAMPLE ')` → ok, value `ada@beacon.example`; `''` → message "Enter your email address."; `'ada@'` → message "That address looks incomplete."
- [ ] **Step 2:** Implement; tests pass.
- [ ] **Step 3:** Coast `#coast`: chart image with seven HTML-labelled Beacons; timeline of seven dated events (2091–2117). Pinned on `full`: scroll raises a fog layer (CSS mask + fog image) whose top edge follows `level`; events below it get `.is-drowned`; the `next` one flickers before it drowns. Rustcrown prowls along the bottom edge.
- [ ] **Step 4:** Newsletter `#newsletter` "Keep the lamp lit": labelled email input, inline error (`aria-live="polite"`), success state "You're on the list. We'll write when Book III has a date." No network request. Footer: fiction notice, `.example` contacts, back to top.
- [ ] **Step 5:** Commit `feat: tide timeline, newsletter and footer`.

### Task 6: Responsive and reduced-motion pass

- [ ] Verify 1440/1024/768/390 + `prefers-reduced-motion` screenshots; no horizontal scroll; focus visible; fix issues; commit `fix: responsive and reduced-motion`.
