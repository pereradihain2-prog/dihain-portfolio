# PORTFOLIO-SPEC.md — Dihain's Personal Portfolio Website
**Version 1.0 · For Claude Code · Read this entire file before writing any code.**

---

## 0. PRIME DIRECTIVES (Claude Code: follow these at all times)

1. **Never invent facts about Dihain.** All personal info, project claims, numbers, and links come ONLY from Section 2 (Approved Content). If something is marked `PENDING`, use a clearly visible placeholder and list it in a `TODO-CONTENT.md` file. Do not fill gaps with plausible-sounding facts.
2. **Build in phases (Section 9). Complete one phase, stop, summarize what was built, wait for approval before the next.** Do not build the whole site in one run.
3. **Quality bar:** this site is for Canadian university applications (Waterloo, UofT, UBC) and scholarships (Schulich, Loran). Readers include non-technical adults. Everything must feel premium, credible, and intentional. If a choice is between "impressive" and "professional," choose professional.
4. **No purple anywhere.** The palette is defined in Section 4 only.
5. Every interactive element must work with one click/tap — especially social links (LinkedIn, GitHub, email). No dead links: anything without a real URL yet gets a disabled state, never `href="#"`.

---

## 1. PROJECT OVERVIEW

- **Owner:** Dihain, 17, Grade 12 student, Sherwood Park, Alberta. Founder of Northrise Digital (web agency with real clients). Builder of the Alberta Wildfire Tracker (Flask/React, 20 years of Government of Alberta fire data).
- **Purpose:** university & scholarship applications + credibility for agency clients.
- **Personality:** ambitious student founder. Loves cars — the site's motion design is inspired by automotive/motorsport engineering (see Section 5). Serious about AI and building real products.
- **Primary conversions (in priority order):**
  1. Click LinkedIn / GitHub profile
  2. View a project (live demo or GitHub)
  3. Download resume PDF
  4. Submit contact form
- **Tone of copy:** confident, concrete, zero fluff. Show numbers and shipped work, not adjectives.

---

## 2. APPROVED CONTENT — SINGLE SOURCE OF TRUTH

> **Claude Code:** store all of this in ONE file: `src/content/site.ts` (typed). Every component reads from it. Dihain edits one file to update the whole site.

### 2.1 Identity
| Field | Value | Status |
|---|---|---|
| First name | Dihain | ✅ Approved |
| Last name | `PENDING` | ⚠️ Dihain must provide |
| Title line | e.g. "Developer & Founder" | ⚠️ PENDING approval |
| Location | Sherwood Park, Alberta, Canada | ✅ Approved |
| Age framing | "17-year-old" (yes/no to showing age?) | ⚠️ PENDING decision |

### 2.2 Links (one-click, open in new tab, `rel="noopener"`)
| Link | URL | Status |
|---|---|---|
| LinkedIn | `PENDING — Dihain provides exact URL` | ⚠️ |
| GitHub | `PENDING` | ⚠️ |
| Email | `PENDING (professional Gmail or hello@northrisedigital.ca)` | ⚠️ |
| Agency | https://northrisedigital.ca | ✅ |
| Instagram (optional) | `PENDING — include only if professional` | ⚠️ |
| Resume PDF | `PENDING — place file at /public/resume.pdf` | ⚠️ |

### 2.3 Photos (Dihain provides files → `/public/images/`)
| Asset | Spec | Status |
|---|---|---|
| Hero portrait | High-res, clean background preferred (will be cut out / duotone-treated) | ⚠️ PENDING |
| About photo | Casual-professional (building, gym, cricket — his call) | ⚠️ PENDING |
| Project screenshots | 1600px wide min, one per project | ⚠️ PENDING |
| OG/social share image | Generated in Phase 8 | — |

### 2.4 Projects (order = display order; #1 is featured)
1. **Alberta Wildfire Tracker** — Flask/React platform, 20 yrs Gov. of Alberta fire data (2006–2025), Leaflet.js interactive map, year slider, live stats, color-coded markers. Planned: charts + ML fire-risk prediction. Links: `PENDING` (GitHub + live).
2. **Northrise Digital** — 6-page agency site, custom JS chatbot, scroll animations, portfolio. Link: northrisedigital.ca ✅
3. **Real Men Barbershop** — full client delivery: design → build → DNS (Squarespace Domains → Vercel) → launch. Link: `PENDING`.
4. **Sigiri Ceylon Foods** — restaurant site, two-part menu system, spec-sheet-driven build. Link: `PENDING`.

> Descriptions above are draft copy. **Dihain approves final wording before Phase 5.** Claude Code: put draft copy in `site.ts` marked `// DRAFT — approve before launch`.

### 2.5 Stats (hero/stats bar — must be true)
- Client websites shipped: **3** (confirm count with Dihain)
- Years of wildfire data visualized: **20**
- Age when agency founded: **16**
- Any other stat: `PENDING Dihain`

### 2.6 Education
- Grade 12, Sherwood Park, AB — **school name, average/GPA, courses, clubs: PENDING**
- Target path: Computer Science in Canada (mentioning target universities on the site: **PENDING Dihain's decision** — recommend NO, keep it broad)

---

## 3. TECH STACK

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 14+ (App Router)** | Component reuse, image optimization, Vercel-native, resume value |
| Language | TypeScript | Clean, self-documenting content types |
| Styling | Tailwind CSS | Fast iteration, consistent tokens |
| Animation | **Framer Motion** (primary) + **Lenis** (smooth scroll) | Industry standard, elegant scroll choreography |
| Micro-illustrations | **Lottie** (`lottie-react`) — max 3 instances | Playful accents without cartoon overload |
| Forms | Formspree (Dihain already has an account) | Zero backend |
| Deployment | Vercel | Existing workflow |
| Fonts | Google Fonts via `next/font` (self-hosted, no layout shift) | Performance |

**Structure:**
```
src/
  app/            → page.tsx (single-page), layout.tsx, sitemap, robots
  components/     → Nav, Hero, Stats, About, Projects, ProjectCard,
                    Skills, Education, Contact, Footer, ui/ (Button, SectionLabel, Reveal)
  content/site.ts → ALL text, links, projects, stats (single source of truth)
  lib/            → animation variants, hooks (useReducedMotion, useCounter)
public/
  images/  resume.pdf  lottie/
```

---

## 4. DESIGN SYSTEM

### 4.1 Palette — ⚠️ DIHAIN PICKS ONE BEFORE PHASE 1
**Option A — "Midnight GT"** (recommended)
- Base `#0A0A0C` carbon black · Surface `#131318` · Text `#F5F5F4`
- Accent `#E10600` racing red (used sparingly: CTAs, one hero word, active states)
- Detail `#8A8A93` titanium gray · Success `#22C55E`
- Vibe: F1 garage at night. Serious, fast, premium.

**Option B — "Papaya Circuit"**
- Base `#F7F6F3` warm white · Ink `#101014`
- Accent `#FF6B00` papaya orange · Dark cards `#101014`
- Vibe: modern motorsport livery on a light canvas. Energetic, friendly.

**Option C — "Nardo"**
- Base `#EDEEF0` nardo gray · Ink `#0E0E11`
- Accent `#0A84FF` electric blue · Carbon dark cards
- Vibe: German performance sedan. Understated, technical.

### 4.2 Typography
- **Display:** `Archivo Black` or `Anton` — massive condensed headlines (hero name, section titles). Uppercase for hero only.
- **Body:** `Inter` 400/500/600.
- **Data/labels:** `JetBrains Mono` — stats digits, section labels, "telemetry" details. This mono-as-instrument-panel is part of the car identity.
- Scale: hero name `clamp(3.5rem, 13vw, 11rem)` · H2 `clamp(2.2rem, 5vw, 4rem)` · body 16px · labels 12–13px uppercase tracked.

### 4.3 Spacing & shape
- Section padding: 120px desktop / 72px mobile. Max width 1200px.
- Radius: cards 20px, buttons pill, hero card 28px.
- Borders: 1px hairlines (`white/10` on dark, `black/10` on light).

---

## 5. MOTION SPEC — "AUTOMOTIVE ENGINEERING" LANGUAGE

> The car theme lives in HOW things move, not in car images. Every animation uses acceleration-style easing: `cubic-bezier(0.22, 1, 0.36, 1)` (fast launch, smooth settle).

1. **Ignition load sequence (hero, once per visit):** brief F1-style start — 3 small lights blink on above the name → lights out → name slams in with a fast rise + slight overshoot. Total < 1.6s. Skippable, session-stored so it never repeats mid-visit.
2. **Speedometer counters (stats):** digits sweep up like a tach needle in JetBrains Mono, with a thin arc gauge that fills behind each number.
3. **Racing line:** a 2px accent-color line that draws itself horizontally across the viewport as each section enters (the "signature element"). One per section, subtle.
4. **Telemetry ticker:** thin marquee strip under the hero — `SHERWOOD PARK, AB · EST. 2025 · 3 SITES SHIPPED · CURRENTLY BUILDING: WILDFIRE ML` in mono. Pauses on hover.
5. **Card suspension hover:** project cards tilt ≤3° toward cursor + lift 4px, like a chassis loading into a corner. Desktop only.
6. **Scroll choreography:** sections fade-up 24px, staggered children 60ms apart via Framer Motion variants. Lenis smooth scroll, `lerp: 0.1`.
7. **Lottie micro-animations (max 3, this is the "cartoon" layer):**
   - Small waving-hand near the about intro
   - A tiny animated car that drives across the footer once when it enters view
   - A checkmark/spark on contact form success
   Style: minimal line-art matching the accent color. **NOT** full cartoon characters.
8. **Reduced motion:** every animation checks `prefers-reduced-motion` and falls back to simple fades. Non-negotiable.

**Performance budget:** Lighthouse ≥ 90 all categories · LCP < 2.5s · no layout shift from fonts/images · animations transform/opacity only (no layout thrash).

---

## 6. PAGE STRUCTURE & SECTION SPEC (single page, anchored)

1. **Nav** — floating pill, glassy. Links: Home, About, Projects, Skills, Education + accent "Contact" button. Active section highlighting. Mobile: collapses to logo + Contact + hamburger sheet.
2. **Hero** — dark card on canvas (keep this from v1, it works). Massive name, one accent-colored word in the sub-headline, portrait photo integrated on the right (duotone/cutout treatment), two CTAs (View Work / accent, Contact / ghost), social icon row (LinkedIn, GitHub, Email — one click each). Ignition sequence on load. Telemetry ticker below.
3. **Stats bar** — 3 speedometer counters with gauge arcs.
4. **About** — editorial headline ("Building real things, not just school projects."), two-column: big lede + story, "Where I'm headed" ambition card, about photo. Waving-hand Lottie accent.
5. **Projects** — dark full-bleed section. Featured Wildfire Tracker as a wide cinematic card (screenshot, live-stats styling), then 3 client cards in a grid. Each card: screenshot, title, one-liner, tech tags, Live ↗ / GitHub ↗ buttons. Suspension hover.
6. **Skills** — three columns (AI & Data / Web Development / Tools & Workflow), chips, mono labels. Optional: a thin "spec sheet" table aesthetic, like a car's technical specs page.
7. **Education / Resume** — two cards (school, founder role) + prominent "Download resume" button.
8. **Contact** — dark card, big headline "Let's build something great.", Formspree form (name/email/message, inline validation, Lottie success state), direct links column (email, LinkedIn, GitHub, agency).
9. **Footer** — copyright, back-to-top, tiny Lottie car drive-by.

---

## 7. RESPONSIVE & ACCESSIBILITY REQUIREMENTS

- Breakpoints: 480 / 768 / 1080. Test hero name wrapping at all three.
- Touch targets ≥ 44px. Visible keyboard focus rings (accent color).
- Semantic HTML: one `h1`, sections labelled, alt text on all images, form labels (visually hidden ok).
- Color contrast AA minimum everywhere (check accent-on-dark).
- Works with JS animations disabled (content readable, nothing hidden behind animation state).

---

## 8. SEO & META

- Title: `Dihain [Last Name] — Developer & Founder | Alberta` (finalize after 2.1)
- Meta description ~150 chars mentioning AI projects, Northrise Digital, Alberta.
- OpenGraph + Twitter cards with generated OG image (name + accent racing line on dark).
- `sitemap.xml`, `robots.txt`, favicon set.
- Deploy: connect repo → Vercel → custom domain later (e.g., `dihain.ca` or subdomain of northrisedigital.ca — Dihain decides).

---

## 9. BUILD PHASES (Claude Code: STOP after each, summarize, wait for approval)

| Phase | Deliverable | Acceptance check |
|---|---|---|
| 0 | Next.js + TS + Tailwind + Framer Motion + Lenis scaffold, `site.ts` with all content/placeholders, `TODO-CONTENT.md` generated | Runs locally, tokens configured |
| 1 | Design tokens + ui primitives (Button, SectionLabel, Reveal wrapper) | Matches Section 4 exactly |
| 2 | Nav + Hero (with ignition sequence + ticker) | Mobile + desktop, reduced-motion fallback |
| 3 | Stats (speedometer counters) + About | Counters fire once on scroll-in |
| 4 | Projects section + ProjectCard | Adding an object to `site.ts` adds a card with zero other changes |
| 5 | Skills + Education | — |
| 6 | Contact form (Formspree) + Footer + Lottie accents | Form validates, success state works |
| 7 | Responsive pass + accessibility audit + reduced-motion audit | All Section 7 checks pass |
| 8 | SEO/meta/OG image + Lighthouse tuning + deploy to Vercel | Lighthouse ≥ 90 across the board |

---

## 10. WHAT DIHAIN MUST PROVIDE BEFORE LAUNCH (checklist)

- [ ] Last name + title line approval (2.1)
- [ ] Palette choice: A / B / C (4.1)
- [ ] LinkedIn URL · GitHub URL · email (2.2)
- [ ] Hero portrait + about photo + 4 project screenshots (2.3)
- [ ] Resume PDF (2.2)
- [ ] Final approval of all draft copy in `site.ts` (2.4)
- [ ] Real Men Barbershop + Sigiri live URLs, Wildfire Tracker GitHub/live links (2.4)
- [ ] School details for Education section (2.6)
- [ ] Decision: show age "17" on site? Show target universities? (2.1, 2.6)