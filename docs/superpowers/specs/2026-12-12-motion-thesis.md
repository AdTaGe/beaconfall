# BEACONFALL motion thesis (impeccable animate + overdrive)

The user delegated the overdrive choice ("tüm kararları kendin ver"), so the directions below were weighed and picked without asking.

## Overdrive directions considered

1. **Foil thread (picked).** A single brass hairline starts at the hero lamp and draws itself down the page as you scroll. It runs along the left margin past the lore, the Bestiary, the books and the excerpt, then turns into the coast timeline's brass rule. It is one SVG path with stroke-dashoffset driven by ScrollTrigger. This is the "one continuous foil thread" raise that the declined challengers left to the direction. Cost: small (one path, transform-free). Support: everywhere. Fallback: the line is drawn in full, static.
2. **Lamp-out handoff.** When the hero leaves, the WebGL beam gutters in three pulses and the lore heading's foil catches the light. Rejected as the focal moment because it is a second burst right after the hero. It is kept only in a quiet form (see the foil catch below).
3. **WebGPU tide fluid on the coast.** Rejected. It would compete with the WebGL hero ("never layer competing extraordinary moments"), it needs a WebGL2 fallback anyway, and its GPU cost lands on the page's second pin.

## Thesis

- **Focal moment:** the hero beam (signature A, already built) hands off to the foil thread. The light leaves the lamp, becomes a thread you follow through the book, and ends as the timeline the Tide drowns.
- **Continuity:** the thread's progress equals page progress. At each section it passes a small brass node that lights (opacity) as the thread reaches it.
- **Material:** brass foil. Each section's h2 catches the light once, the first time it enters view: an `@property`-animated gradient position sweeps a highlight across the foil type in 900 ms with cubic-bezier(0.16, 1, 0.3, 1). It never repeats.
- **Feedback:** edition radio changes cross-fade the order label in 150 ms. The newsletter success state fades in at 250 ms. The CTA hover lifts its inner frame, not the button.
- **Budget:** one SVG path with scrub, a one-shot CSS animation per heading, and no new rAF loops. All of it stops under reduced motion.
- **Reduced motion:** the thread is drawn in full, static; the nodes are lit; the headings show the foil at rest with no sweep. State changes stay as instant opacity changes.
