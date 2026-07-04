# ANIMATION.md — Motion Language ("Automotive Engineering")
**The car theme lives in HOW things move, not in car pictures. Every motion uses acceleration-style easing. Restraint is the whole point — elegant, not busy.**

---

## GLOBAL RULES
- **Signature easing:** `cubic-bezier(0.22, 1, 0.36, 1)` — fast launch, smooth settle (like a car accelerating then holding a gear). Use this everywhere unless noted.
- **Animate only `transform` and `opacity`.** Never animate layout properties.
- **Reduced motion is law:** every animation checks `useReducedMotion()`. When true → content appears with a simple 200ms fade, no movement, no sequences, ticker paused, Lottie static. The site must be fully usable and complete with motion off.
- **Once, not looping:** scroll reveals and counters fire once. No infinite bouncing. The only looping motion is the telemetry ticker (subtle) and it pauses on hover.
- **Budget:** nothing janky. 60fps. If an effect drops frames on a mid-range phone, simplify it.

---

## THE SET PIECES

### 1. Ignition sequence (hero, once per session)
On first load: three small horizontal lights (F1 start-light style) blink on above the name, hold ~0.4s, then all cut out — and on "lights out" the name slams up from 24px below with a slight overshoot and settles. Sub-line and CTAs stagger in after. Total ≤ 1.6s. Store a flag in `sessionStorage` so it doesn't replay on in-page navigation. Reduced motion → name just fades in, no lights.

### 2. Racing line (per section, the signature)
As each section enters the viewport, a 2px `racing` line draws itself from left to right across the section header (width 0 → full, ~0.6s). It's the visual "thread" of the site. Triggered by an IntersectionObserver / Framer `whileInView`, once.

### 3. Speedometer counters (stats)
Numbers sweep from 0 to target over ~1.2s on scroll-in, eased so they decelerate at the end (like a needle settling). Render digits in JetBrains Mono. Optional: a thin 90° arc gauge behind each number that fills in sync. Fire once.

### 4. Telemetry ticker (under hero)
A slow horizontal marquee in mono: `SHERWOOD PARK, AB · EST. 2025 · 3 SITES SHIPPED · CURRENTLY BUILDING — ALBERTA WILDFIRE ML · ` looping. ~40s per loop, pauses on hover. Reduced motion → static line, no scroll.

### 5. Scroll choreography (everywhere)
Sections fade up 24px on enter. Children (cards, list items) stagger 60ms apart using shared Framer variants from `src/lib/motion.ts`. Keep distances small — this is a luxury sedan, not a bounce house.

### 6. Card suspension hover (projects, desktop only)
On hover, card lifts 4px and tilts ≤3° toward the cursor (weight-transfer feel), border tints red. Springy but tight settle. Disabled on touch devices.

### 7. Lottie micro-animations — MAX 3 (this is the "cartoon" layer, kept small)
- **Waving hand** near the About intro — plays once on scroll-in.
- **Tiny car drive-by** in the footer — drives across once when the footer enters view (a nod to the car love, understated).
- **Success spark/checkmark** on contact form submit.
Style: minimal line-art in `racing`/`paper`. Not full cartoon characters. If any feels childish next to the rest, cut it — the site's seriousness comes first.

---

## IMPLEMENTATION NOTES
- Central `src/lib/motion.ts` exports reusable variants: `fadeUp`, `stagger`, `drawLine`, `countUp`. Components import these — no inline one-off animations scattered around.
- Wrap the app in a Lenis smooth-scroll provider (`lerp ~0.1`). Ensure anchor nav links still jump correctly with Lenis.
- Lazy-load Lottie JSON so it never blocks LCP.
- Test the full page with `prefers-reduced-motion: reduce` forced on before calling any phase done.
