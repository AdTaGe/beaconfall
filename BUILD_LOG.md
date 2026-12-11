# BUILD_LOG: BEACONFALL

A record of which skill ran at which stage, what it produced, where it got stuck, and what it cost. Dates are 2026-12-11.

## 1. superpowers:brainstorming

- **Produced:** a one-page creative brief (universe, 6 creatures with layer roles, single-page site map, 3 signature interactions, credit budget sketch). The user approved it in one round. Design doc: `docs/superpowers/specs/2026-12-11-beaconfall-design.md`.
- **Friction:** none. The skill wants open questions first; the user had asked for a proposal instead, and the skill's "they already said what they want" branch covered that.

## 2. impeccable (init → new-work, comp-led)

- **init:** one question round (visitor, primary action, accessibility). Answers: showcase/jury visitor, primary action = read the excerpt, WCAG 2.2 AA. Wrote `PRODUCT.md`, recorded `buildPath: comp`.
- **new-work:** a second question round (what leads the first viewport, what would feel wrong). `concept-seed` rolled direction #7 from my own grounded list, "Night-cloth edition" (deluxe bookcloth + brass foil), and dealt 6 catalog challengers. Darkroom safelight was rated competitive; five were declined, and each donated one discipline to the assigned direction (see `.impeccable/decision-payload.json`).
- **Decision page:** served in the in-app browser with comp slots. **Stuck:** a power cut hit while the first comp was generating; the user came back and delegated every decision. Choice recorded as delegated: the assigned direction; the alternate and canon comps were never generated, which saved 1 credit.
- **Comp round:** two more comps at 1K. Approved option 3, "beam-only darkness" (`.impeccable/mocks/comp-3-beam.png`), because the beam is the signature interaction. Option 2's climbing Saltjaw became the Saltjaw design source.
- **Spec phase:** 13 regions. **Friction:** the gate refused unnamed ink cells (beam, shade), then refused a beam region with code kind until `codeDrawn: true` was set. `font-match` ranked Instrument Serif for the title; the tagline face (Alyamama) was replaced by Spectral as a font concession.
- **Plates phase:** 4 plates (Tidemother, lighthouse, fog, ground tile mirrored from the comp). The plan and asset review page was approved in-browser on the user's behalf (delegated).

## 3. ui-ux-pro-max (search only)

- Searches: typography "literary serif book reading", gsap "scroll parallax pin layered", color "dark cinematic gold green".
- **Used:** the GSAP Parallax Standard preset rules (vary layer speed, ≤ 3–4 layers, ≤ 2 pins, never parallax body copy, refresh after images load).
- **Rejected:** the font pairings (Cormorant Garamond / Crimson Pro), because impeccable's world rules list them as training-data defaults. Color results were generic game/cinema palettes; the comp's sampled palette won.

## 4. Higgsfield image generation

See `assets/CREDITS.md` for every row. Models: nano_banana_3 (scenes, cutouts, depth map, fixes), seedream_5_5 (consistent poses), gpt_image_2_6 (hero plate, covers with type).

- `/monsters` was read first. Its method was used (body/head/legs build, real materials, practical-effects photography, mood setting) but not its engine, since the engine picks its own models.
- **Stuck:** seedream added things the prompt excluded. It invented stone letters ("FALTIUR") under the Gaunt Choir hands and drew a wall panel behind the Hollow Warden. Both were fixed with nano_banana_3 edits (0.75 each). It also drew a thin ledge line through the Saltjaw climb pose, which was removed in code (`scripts/optimize-images.py`).
- Transparency came natively from all three models; no background-removal tool was used.

## 5. humanizer

- Ran on `docs/content/copy.md` before implementation, so the text enters the code once. That is earlier than the requested order; I logged it as a ruling. Tells fixed: em dashes throughout, two split "not X, Y" contrasts in creature lines, one staged closer in the excerpt, a triad plus fragment closer in the newsletter body.

## 6. superpowers:writing-plans → subagent-driven-development

- Plan: `docs/superpowers/plans/2026-12-11-beaconfall-site.md` (6 tasks). The ledger and rulings live in `.superpowers/sdd/…/progress.md` (git-ignored).
