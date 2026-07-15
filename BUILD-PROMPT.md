# BUILD PROMPT + FULL TECHNICAL REPORT — dihain.portfolio

> This document is two things:
> 1. **Part A — The Master Prompt**: a self-contained prompt you can paste into any AI
>    (or hand to a developer) to rebuild a site exactly like this one.
> 2. **Part B — The Full Report**: every implementation detail of THIS site — exact
>    animation values, component recipes, design tokens, and the reasoning behind them —
>    so you can copy any single piece into a future project.

---

# PART A — THE MASTER PROMPT

Copy everything inside the block below when you want to build a site like this again.

```
Build me a premium animated portfolio website with the following exact specification.

## 1. STACK
- Vite 7 + React 19 + TypeScript 5.8 (strict), `npm run build` = `tsc && vite build`
- Tailwind CSS v4 via the `@tailwindcss/vite` plugin — NO tailwind.config.js;
  all theme tokens live in a `@theme` block inside src/index.css
- motion (Framer Motion v12, imported from "motion/react") for all JS animation
- lenis for smooth scrolling (lerp: 0.1)
- react-router-dom v7 for pages
- clsx + tailwind-merge combined in a `cn()` helper (shadcn convention)
- Path alias `@` → `./src` (set in vite.config.ts resolve.alias)
- Fonts loaded from Google Fonts in index.html: Geist (weights 400–900) and
  Geist Mono (400, 500)

## 2. DESIGN SYSTEM (tokens in a @theme block in index.css)
Light, warm, editorial theme with ONE loud accent:
- --color-bg:      #f5f3ee  (warm off-white page background)
- --color-surface: #ffffff  (cards/panels)
- --color-ink:     #161513  (near-black text)
- --color-muted:   #6d6a64  (secondary text)
- --color-accent:  #ff5a1f  (ember orange — the ONLY accent color)
- --color-accent-soft: #ff8a5c (glows)
- --color-ember-1: #c94e1e / --color-ember-2: #9e3910 (hero gradient, 165deg)
- --color-line:    rgb(0 0 0 / 0.09) (hairline borders)
Typography roles (all Geist): --font-display (weight 900, letter-spacing
-0.03em, used for giant names/counters), --font-heading (section headlines),
--font-sans (body), --font-mono = Geist Mono (eyebrows/labels).

TYPOGRAPHIC LANGUAGE (this is the visual signature — follow it strictly):
- Every section opens the same way: a small mono eyebrow label
  (font-mono, text-[11px], tracking-[0.25em], uppercase, muted color) followed by
  a giant two-tone headline (text-6xl md:text-8xl, font-bold, tracking-tight):
  first line solid ink, second line ink at 30% opacity. Example: "MY" / "PROJECTS."
- Sub-pages open with a giant display headline sized with
  clamp(3.4rem, 11.5vw, 11rem), leading-[0.95], plus a "©2026 [Scroll to Explore]"
  mono stamp aligned to its baseline.
- Giant display text everywhere uses CSS clamp() for fluid sizing.
- Sentences in mono labels are ALWAYS uppercased with wide tracking (0.2–0.4em).

HARD DESIGN RULES:
- No decorative flower/asterisk glyphs, no pill-shaped badges.
- No colored panels anywhere except the orange hero (and the dark #101014
  footer bar / contact form panel).
- Body sections sit directly on the warm off-white background.
- Selection color: accent background, bg-colored text.
- Custom thin scrollbar (10px, muted thumb).
- A fixed full-viewport film-grain overlay (inline SVG feTurbulence data URI,
  opacity 0.035, pointer-events-none, z-60) so flat areas have texture.

## 3. GLOBAL CSS UTILITIES (in @layer components)
- .glass — frosted nav panel: white at 72% opacity, 1px black/7% border,
  backdrop-blur(20px)
- .text-outline — hollow display text: transparent fill,
  -webkit-text-stroke 1.5px black/14%
- .hero-ember — linear-gradient(165deg, ember-1, ember-2)
- .hero-grid — blueprint grid: two 1px white/4.5% linear-gradients at
  background-size 72px 72px, masked by a radial-gradient ellipse so it fades
  at the edges
- .portrait-mask — two crossed linear-gradient masks (top/bottom + left/right,
  mask-composite: intersect) that fade a portrait photo's edges into the hero
  so the rectangular photo border disappears
- .marquee-track — infinite marquee: `animation: marquee 36s linear infinite`,
  keyframe just translates X to -50%; pauses on hover; disabled under
  prefers-reduced-motion

## 4. ANIMATION SYSTEM (the motion signature)
One shared easing curve for EVERYTHING: cubic-bezier(0.22, 1, 0.36, 1)
("fast start, soft landing"). Export it once from src/lib/motion.ts as
`EASE: [0.22, 1, 0.36, 1]` and reference it in every transition, and as the
Tailwind arbitrary class ease-[cubic-bezier(0.22,1,0.36,1)] for CSS hovers.

Shared variants in src/lib/motion.ts:
- fadeUp: hidden {opacity 0, y 36} → show {opacity 1, y 0, duration 0.8, EASE}
- staggerParent(stagger=0.09, delay=0): parent variant that staggers children
- scrollToAnchor(anchor): scrolls to an element via Lenis
  (offset -72, duration 1.4) with native smooth-scroll fallback

Reusable animation components:
- <Reveal> — wraps anything; initial {opacity 0, y 36}, whileInView
  {opacity 1, y 0}, viewport {once: true, margin: "-12% 0px"}, duration 0.8,
  EASE, optional delay prop for manual sibling stagger (steps of ~0.08–0.1s).
  Used on nearly every block on the site.
- <Magnetic strength={0.3}> — children follow the cursor while hovered:
  onMouseMove sets motion values to (cursor − element center) × strength,
  smoothed by useSpring(stiffness 200, damping 18); resets to 0 on leave.
  Wraps every button.
- Smooth scrolling: a <SmoothScroll> component instantiates Lenis({lerp: 0.1})
  in a requestAnimationFrame loop, stores the instance on window.__lenis so
  scrollToAnchor and page-top resets can use it, and skips entirely when
  prefers-reduced-motion is set.

REDUCED MOTION — every animation must respect it:
- Wrap the app in <MotionConfig reducedMotion="user">
- Components also check useReducedMotion() and zero-out y offsets/parallax
- Lenis and the CSS marquee turn off; the preloader is skipped instantly

## 5. THE SIGNATURE INTERACTIONS (exact recipes)

### 5.1 Preloader (plays once per visit)
Full-screen fixed panel (z-100, page bg) with a giant 0→100 counter
(font-display, clamp(5rem,20vw,14rem)) where the "%" is accent-colored, a mono
tracking-[0.4em] label beneath, and a 2px progress line along the bottom edge
whose width = count%. Counter runs 1400ms on requestAnimationFrame with
ease-out-cubic (1 − (1−t)³). On finish, wait 250ms, then the whole panel exits
with y: "-100%" over 0.9s EASE (AnimatePresence exit) and the hero intro
starts. Store a module-level `let preloaderPlayed = false` flag so it never
replays when navigating back to home. Lock body scroll while it's up.

### 5.2 Hero (burnt-orange, layered, parallax)
min-h-svh section with the ember gradient. Layers back→front:
1. Blueprint grid (masked), scattered mono "+" crosshair marks at fixed
   percentage positions (white/30), and a radial vignette
   (transparent 55% → black/28% at the edges).
2. GIANT ghost name behind everything: font-display,
   clamp(6rem,21vw,20rem), white at 10% opacity, centered at top,
   whitespace-nowrap.
3. Portrait photo, bottom-center, height 42→58svh by breakpoint, edges faded
   with the portrait-mask utility.
4. Left statement block (eyebrow → uppercase subline → two buttons) that
   staggers in with staggerParent(0.12, 0.15) once the preloader is done
   (gate on a `ready` prop).
5. Giant display name pinned to the bottom-left in front of the portrait,
   clamp(4.2rem,15.5vw,15rem), leading-[0.9], with a small mono "©2026" stamp
   above it.
6. Desktop-only dark "Let's Talk" card bottom-right: #101014/95 rounded-2xl
   with a small portrait thumbnail, mono title, name, role, and an accent
   arrow square; enters at delay 1.1s; hover lifts it -translate-y-1.

SCROLL PARALLAX: useScroll({target: heroRef, offset: ["start start",
"end start"]}) then useTransform on scrollYProgress [0,1]:
- giant name y: 0 → +140 (sinks)
- ghost word y: 0 → −120 (rises)
- portrait y: 0 → +60
- statement block + scroll cue opacity: 1 → 0 over [0, 0.6]
Scroll cue: mono "SCROLL TO EXPLORE" with a ↓ that loops y: [0,6,0] over 1.6s.

### 5.3 Buttons (the signature pill)
Rounded-full pill, uppercase heading font, px-7 py-3.5, wrapped in <Magnetic>.
Two simultaneous hover animations, both 500ms with the shared cubic-bezier:
1. SWEEP: an absolutely-positioned rounded-full layer starts at
   translate-y-[102%] (hidden below) and rises to 0 on group-hover.
2. ROLLING LABEL: the label lives in an overflow-hidden span with TWO copies —
   the visible one rolls up to -translate-y-[115%], an absolute duplicate
   (in the sweep's contrast color) rolls in from translate-y-[115%].
Variants: solid (orange bg, sweeps to #101014), ghost (ink/15 outline, sweeps
ink), light (white bg for the orange hero, sweeps accent), ghostLight
(white/40 outline + white/10 bg + blur, sweeps white, label flips dark).
One Button component takes `anchor` (Lenis in-page scroll), `to` (router
navigation), or `href` (external, new tab).

### 5.4 Nav (transparent → glass)
Fixed header. Over the orange hero: transparent, white text. After
window.scrollY > 40 (passive scroll listener) OR on any non-home page: .glass
frosted bar, dark text, tighter padding — all swapped with 500ms transitions.
Logo = name + accent period. Desktop links are mono uppercase with an
underline that grows from w-0 to w-full on hover (h-px, bg-current, 300ms).
CTA pill uses the same sweep + rolling-label hover. Mobile: hamburger of two
0.5px bars that rotate ±45° into an X; full-screen menu (bg/95 + blur) fades
in with links staggering in at delay 0.08×i, y 24→0; body scroll locked while
open. Anchor targets ("#work") scroll on home or navigate to "/#hash" from
other pages (home reads location.hash and scrolls after 350ms).

### 5.5 Manifesto (scroll-lit statement)
A paragraph that "lights up" word by word as you scroll through it.
useScroll({target, offset: ["start 0.85", "end 0.4"]}); split text on spaces;
word i gets opacity mapped over its own slice
[i/words.length, (i+1)/words.length] from 0.12 → 1. Words wrapped in
*asterisks* in the content file render accent-colored. Heading font,
text-2xl→4xl, leading-snug.

### 5.6 Ticker (infinite marquee)
Full-width strip with hairline top/bottom borders. Content = one mono
uppercase string with accent "·" separators, rendered twice inside a
w-max flex .marquee-track (second copy aria-hidden) so the -50% translate
loops seamlessly. 36s linear infinite, pauses on hover, static under
reduced motion.

### 5.7 Work section (polaroid collage with "developing photo" effect)
Section heading = eyebrow + two-tone headline (see typographic language).
Projects render as POLAROIDS: white frame (p-4, rounded-[3px]), near-square
photo (aspect-square), thick bottom chin with "Title …… /Category" caption.
Card hover: lifts -translate-y-2, shadow deepens from
0_10px_36px/13% to 0_28px_56px/18%, photo zooms scale-105 over 700ms, a
white/85 blurred "+" circle (h-14 w-14) fades+scales in at center.
Collage layout on a 12-col grid: card 1 spans 6 cols from col 1 (rotate -2°),
card 2 spans 5 from col 8, pushed down mt-40 (rotate 2.5°), card 3 spans 5
from col 4, pulled up -mt-10 (rotate -1.5°). Single column on mobile.
"DEVELOPING PHOTO" scroll animation — each polaroid is wrapped in a component
that maps its own scroll progress (offset ["start end", "center 0.55"]):
scale 0.7 → 1, rotate (finalTilt × 3) → finalTilt, opacity 0.35 → 1 over the
first half. Feels like a photo developing and settling into place.
Projects without screenshots render a styled placeholder plate: a 135deg
gradient from the project's two tint colors, a giant ghost word at 25%
opacity, and a "SCREENSHOT COMING SOON" mono chip.

### 5.8 About section
Left column: portrait in a rounded-2xl white plate card with a neutral-100
caption bar, plus three stat cards with COUNT-UP COUNTERS: useInView(once,
margin -10%) triggers animate(motionValue, target, {duration 1.6, ease:
"circOut"}), displayed via useTransform → Math.round. Right column: story
paragraphs (first one large heading-font lede, rest muted body), a 2-col grid
of gray fact cards (bg-neutral-200/60, h-28, label top / bold uppercase value
bottom), an accent-left-border pull-quote, and a ghost button to /about.

### 5.9 Contact section + page
Home contact: a pulsing availability dot (two stacked dots, outer one
animate-ping, motion-reduce:animate-none) + mono line, two-tone headline,
CTAs, and a mono direct-email line with ↗ that nudges on hover.
Contact page: giant "CONTACT ME" display headline; "GET IN TOUCH" block with
a magnetic email button (square arrow chip in accent); two gray info cards;
then a dark #101014 rounded-3xl form panel: mono uppercase labels, inputs
styled white/5 bg + white/10 border, focus:border-accent, and a full-width
accent pill submit that glows on hover
(shadow 0_0_36px rgb(255_90_31/0.4) + brightness-110). With no form endpoint
configured, submit builds a mailto: URL with the message pre-filled and shows
a success line after.

### 5.10 Footer (every page)
Link columns (mono uppercase column titles, hover:accent underline links),
then a GIANT right-aligned wordmark (font-display,
clamp(4rem,13vw,12rem), with a small ® superscript) that reveals with y 48,
then a dark #101014 copyright bar: "© {year} …" (year auto-filled) and a
"BACK TO TOP ↑" button whose arrow lifts on hover.

### 5.11 Page transitions
Every route wrapped in AnimatePresence mode="wait" keyed by pathname.
Pages: initial {opacity 0, y 24} → animate {opacity 1, y 0} → exit
{opacity 0, y -24}, 0.45s. Each page's intro block staggers in on load with
staggerParent(0.1) + fadeUp children. Every page resets scroll to top on
mount via lenis.scrollTo(0, {immediate: true}) with window.scrollTo fallback.

## 6. CONTENT ARCHITECTURE (very important)
ALL copy — every word, link, label, project — lives in ONE file:
src/content/site.ts, as typed exported objects (nav, hero, manifesto,
workSection, projects[], studio, about, contact, contactPage, footer,
preloader, …). Components import and render it; they contain NO copy.
- A `Project` interface holds slug, title, category, meta, description,
  year/role/status, overview paragraphs, features list, optional
  nextMilestone, tags, links {live, github?}, image | null, imageAlt, and a
  [color, color] tint for the placeholder plate.
- Define `type PendingUrl = string | null`. A <PendingLink> component renders
  a real external link (with ↗) when the URL exists, or a visibly disabled
  muted element with a tiny mono "SOON" tag when null — the site can never
  ship a dead link.
- Adding a project = adding one object to the projects array; the detail
  page, cards, counts, and next-project links all derive from it.

## 7. PAGES / ROUTES
"/" home (Preloader → Hero → Manifesto → Ticker → Work → Studio feature →
About → Contact), "/work" full polaroid wall (2-col, alternating ±~1.5–1.8°
tilts and mt-24 offsets), "/project/:slug" detail page (meta dl row with
accent mono labels, 16:9 hero plate, overview + white sidebar cards for
features/tags/links, accent-bordered "Next milestone" card, next-project
footer link), "/about", "/stack" (4 tool-group cards styled like polaroid
caption bars), "/contact", "*" → redirect home.

## 8. ACCESSIBILITY / QUALITY BAR
- Full prefers-reduced-motion support at every layer (see §4)
- All decorative elements aria-hidden; duplicate marquee copy aria-hidden;
  hamburger has aria-label + aria-expanded; placeholder plates keep
  aria-label with the image alt text
- Semantic <header>/<nav>/<main>/<section id>/<footer>/<dl>; images lazy-load
- overflow-x-hidden on body; overflow-x-clip on tilted-card sections
- Fluid type via clamp() everywhere; svh units for mobile hero height
```

*(End of master prompt.)*

---

# PART B — FULL TECHNICAL REPORT (this exact site)

## B1. Stack & tooling

| Layer | Choice | Version | Why |
|---|---|---|---|
| Bundler | Vite | 7 | instant dev server, `tsc && vite build` |
| UI | React + TypeScript | 19 / 5.8 | strict typing, typed content file |
| Styling | Tailwind CSS | v4 (`@tailwindcss/vite`) | **no config file** — tokens in CSS `@theme` |
| JS animation | `motion` (Framer Motion) | 12 | variants, scroll hooks, springs, AnimatePresence |
| Smooth scroll | `lenis` | 1.3 | lerp 0.1, exposed as `window.__lenis` |
| Routing | `react-router-dom` | 7 | BrowserRouter, 6 routes |
| Class merging | `clsx` + `tailwind-merge` | — | `cn()` in `src/lib/cn.ts` |
| Fonts | Geist 400–900 + Geist Mono 400/500 | Google Fonts `<link>` in `index.html` |

Path alias: `@` → `./src` (vite.config.ts:10).

## B2. File map (what lives where)

```
index.html                 fonts, meta, SEO description, favicon
vite.config.ts             react + tailwindcss plugins, @ alias
src/index.css              @theme tokens + all custom CSS utilities
src/main.tsx               StrictMode + BrowserRouter
src/App.tsx                MotionConfig(reducedMotion="user") + SmoothScroll
                           + noise overlay + Nav + AnimatePresence routes + Footer
src/content/site.ts        SINGLE SOURCE OF TRUTH for every word on the site
src/lib/motion.ts          EASE, fadeUp, staggerParent(), scrollToAnchor()
src/lib/cn.ts              cn() = twMerge(clsx(...))
src/hooks/useMediaQuery.ts matchMedia hook
src/components/
  SmoothScroll.tsx         Lenis runner (skips under reduced motion)
  Preloader.tsx            0→100% counter, exits y:-100%
  Nav.tsx                  transparent→glass, mobile stagger menu
  Hero.tsx                 5-layer parallax hero
  Manifesto.tsx            word-by-word scroll-lit statement
  Ticker.tsx               CSS marquee
  Work.tsx                 polaroid collage + Develop scroll effect
  ProjectCard.tsx          the polaroid card
  Studio.tsx               Northrise feature section
  About.tsx                portrait plate + Counter + fact cards
  Contact.tsx              closing invitation
  Footer.tsx               columns + giant wordmark + dark bar
  ui/Button.tsx            magnetic pill w/ sweep + rolling label (4 variants)
  ui/Reveal.tsx            scroll-into-view fade/rise wrapper
  ui/Magnetic.tsx          cursor-follow spring wrapper
  ui/PendingLink.tsx       real link or "SOON" element
src/pages/
  Home.tsx                 section order + preloader-once logic + hash scroll
  WorkPage.tsx             full polaroid wall
  ProjectPage.tsx          /project/:slug detail
  AboutPage.tsx            full story page
  StackPage.tsx            tool cards
  ContactPage.tsx          headline + info cards + dark form
public/images/             wildfire.jpg, dihain.jpg (portrait)
```

## B3. Design tokens (src/index.css `@theme`)

```css
--color-bg:      #f5f3ee   /* warm off-white page  */
--color-surface: #ffffff   /* cards                */
--color-ink:     #161513   /* near-black text      */
--color-muted:   #6d6a64   /* secondary text       */
--color-accent:  #ff5a1f   /* ember orange         */
--color-accent-soft: #ff8a5c
--color-ember-1: #c94e1e   /* hero gradient top    */
--color-ember-2: #9e3910   /* hero gradient bottom */
--color-line:    rgb(0 0 0 / 0.09)
```

Dark surfaces (footer bar, talk card, contact form, button sweep) use hardcoded
`#101014`. Fonts: one family (Geist) plays display/heading/body roles; the
`.font-display` utility layers on `font-weight: 900; letter-spacing: -0.03em`.

**Owner's design rules (do not violate):** no ✳ flower or pill badges anywhere;
no colored panels besides the hero; every section = mono eyebrow + two-tone
headline on the light background; the stack lives on `/stack`, not the home page.

## B4. The animation system — every value

**The one easing curve:** `cubic-bezier(0.22, 1, 0.36, 1)` — used in every
motion transition (via `EASE` from `src/lib/motion.ts:8`) and every CSS hover
(via `ease-[cubic-bezier(0.22,1,0.36,1)]`). This single curve is most of why
the site feels coherent.

| Animation | Where | Exact values |
|---|---|---|
| fadeUp variant | motion.ts | opacity 0→1, y 36→0, 0.8s EASE |
| staggerParent | motion.ts | staggerChildren 0.09 default, hero uses (0.12, 0.15), pages use (0.1) |
| Reveal | ui/Reveal.tsx | whileInView, viewport `{once: true, margin: "-12% 0px"}`, 0.8s, delay prop stepped ~0.08–0.1s between siblings |
| Magnetic | ui/Magnetic.tsx | offset = (cursor − center) × 0.3, spring stiffness 200 / damping 18 |
| Lenis | SmoothScroll.tsx | `{lerp: 0.1}`, rAF loop, `window.__lenis` |
| Anchor scroll | motion.ts | `lenis.scrollTo(el, {offset: -72, duration: 1.4})` |
| Preloader count | Preloader.tsx | 1400ms rAF, ease-out cubic `1-(1-t)^3`, +250ms hold, exit y:"-100%" 0.9s EASE |
| Hero parallax | Hero.tsx | scrollYProgress over ["start start","end start"]; name y 0→140, ghost y 0→−120, portrait y 0→60, content opacity 1→0 over [0,0.6] |
| Hero intro | Hero.tsx | portrait delay 0.35 dur 1.0; giant name delay 0.6 dur 1.0 (fade only); talk card delay 1.1 dur 0.8 (y 40→0); scroll cue delay 1.5 |
| Scroll-cue arrow | Hero.tsx | y [0,6,0], 1.6s, easeInOut, repeat Infinity |
| Button sweep | ui/Button.tsx | translate-y 102%→0, 500ms |
| Button label roll | ui/Button.tsx | out to −115%, duplicate in from +115%, 500ms |
| Nav glass swap | Nav.tsx | trigger scrollY > 40, all color/padding transitions 500ms |
| Nav link underline | Nav.tsx | h-px w-0→w-full, 300ms |
| Mobile menu | Nav.tsx | overlay fade 0.3s; links delay 0.08×i, y 24→0, 0.5s EASE |
| Manifesto words | Manifesto.tsx | scroll offset ["start 0.85","end 0.4"]; word i opacity 0.12→1 over [i/n,(i+1)/n] |
| Ticker | index.css | translateX −50%, 36s linear infinite, hover pause |
| Develop (polaroids) | Work.tsx | offset ["start end","center 0.55"]; scale 0.7→1, rotate tilt×3→tilt, opacity 0.35→1 over [0,0.5] |
| Card hover | ProjectCard.tsx | lift −8px, shadow 10px/13%→28px/18% (500ms), image scale 1.05 (700ms), "+" chip fade+scale 0.75→1 (300ms) |
| Counters | About.tsx | useInView(once, −10%), `animate(mv, value, {duration 1.6, ease: "circOut"})`, rounded via useTransform |
| Availability dot | Contact.tsx | Tailwind animate-ping + static dot, `motion-reduce:animate-none` |
| Page transitions | all pages | in: opacity 0 y 24 → out: opacity 0 y −24, 0.45s, AnimatePresence mode="wait" keyed by pathname |

**Reduced-motion strategy (4 layers):**
1. `<MotionConfig reducedMotion="user">` in App.tsx kills movement globally.
2. Components double-check `useReducedMotion()` and zero parallax/y offsets.
3. Lenis doesn't start; preloader calls `onDone()` immediately.
4. CSS: marquee disabled in a media query; ping dot uses `motion-reduce:animate-none`.

## B5. Component recipes worth stealing

**The polaroid** (ProjectCard.tsx): white frame `p-4 rounded-[3px]`,
`aspect-square` photo, caption chin `pt-5 pb-2` with heading-font title left and
`/Category` mono right. Whole card is the link. Missing screenshot → gradient
plate from `project.tint` + ghost word + "SCREENSHOT COMING SOON" chip.

**The scattered collage** (Work.tsx): 12-col grid, cards at col 1 (span 6),
col 8 (span 5, `mt-40`), col 4 (span 5, `-mt-10`) with rotations −2° / 2.5° /
−1.5°, each wrapped in the Develop scroll component. `overflow-x-clip` on the
section stops tilted corners causing horizontal scroll.

**The button** (ui/Button.tsx): one component, three link modes
(`anchor`/`to`/`href`), four variants — the sweep color and incoming-label
color are the only things that change per variant. Everything is wrapped in
`<Magnetic>`.

**PendingLink** (ui/PendingLink.tsx): takes `PendingUrl`; null renders a
cursor-not-allowed muted span with a bordered mono "SOON" tag. Guarantees no
dead links while content is incomplete.

**Preloader-once** (Home.tsx:20): module-scope `let preloaderPlayed = false` —
persists across route changes within the SPA session, resets on hard reload.
Hero receives `ready={loaded}` and holds its intro until then.

**Nav anchor routing** (Nav.tsx `go()`): targets starting with `#` scroll on
home via Lenis, or navigate to `/#hash` from other pages; Home reads the hash
and scrolls after a 350ms settle delay. Everything else is a normal navigate.

**Contact form without a backend** (ContactPage.tsx `onSubmit`): builds a
`mailto:` URL with subject `Portfolio contact — {name}` and the message +
signature in the body. `contactPage.form.endpoint` is reserved for a Formspree
URL later.

## B6. Content architecture

`src/content/site.ts` is the single source of truth — components render only
what's there. Key shapes: `nav`, `hero` (incl. talkCard), `manifesto` (words in
`*asterisks*` render accent), `workSection`, `workPage`, `projectPage` (labels),
`projects: Project[]`, `studio`, `about` (paragraphs/facts/stats/pullQuote),
`aboutPage`, `toolkit` (stack groups), `ticker` (one string, `·` separators,
trailing `·` required for the loop), `contact`, `contactPage` (incl. form
config), `footer`, `preloader`. The `Project` interface is documented inline in
that file (site.ts:21–57). Adding a project = one object; `/work`, the home
collage, counts, and next-project navigation all derive automatically.

## B7. Quality details that make it feel finished

- Film-grain `.noise` overlay (SVG feTurbulence data URI at 3.5% opacity) over everything.
- Thin custom scrollbar; accent `::selection`.
- `svh` units for hero height and portrait sizing (mobile-URL-bar safe).
- All giant text uses `clamp()` — hero name `clamp(4.2rem,15.5vw,15rem)`, ghost `clamp(6rem,21vw,20rem)`, page titles `clamp(3.4rem,11.5vw,11rem)`, footer wordmark `clamp(4rem,13vw,12rem)`.
- Footer year auto-fills from `new Date()` into `copyrightTemplate`.
- Every decorative element is `aria-hidden`; images `loading="lazy"`; semantic landmarks throughout.
- Body `overflow-x-hidden` + section `overflow-x-clip` where cards are tilted.

## B8. Rebuild order (what to build first)

1. Scaffold Vite + React + TS, Tailwind v4 plugin, fonts, `@theme` tokens, `cn()`.
2. `motion.ts` (EASE + variants) → `Reveal` → `Magnetic` → `Button` → `PendingLink`.
3. `SmoothScroll` (Lenis) + `App.tsx` shell (MotionConfig, noise, routes, AnimatePresence).
4. `site.ts` content file with types.
5. Nav + Footer (they frame every page).
6. Hero (layers, then intro timing, then parallax) + Preloader + the `ready` gate.
7. Manifesto → Ticker → Work/ProjectCard/Develop → Studio → About/Counter → Contact.
8. Sub-pages (they reuse everything).
9. Reduced-motion + a11y + overflow audit last, against every section.
