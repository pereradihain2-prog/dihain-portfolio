# CLAUDE.md — Master Instructions
**Project:** Dihain Perera — Personal Portfolio (university + scholarship applications)
**Claude Code: read this file first, then read the three skill files, then `SITE-COPY.md`, THEN start.**

---

## READ IN THIS ORDER
1. `CLAUDE.md` (this file) — how to operate + code standards
2. `PORTFOLIO-SPEC.md` — full site spec (structure, sections, tech)
3. `COPYWRITING.md` — voice, tone, honesty rules
4. `DESIGN-SYSTEM.md` — palette A, type, spacing, components
5. `ANIMATION.md` — automotive motion language
6. `SITE-COPY.md` — the exact approved text for every section

If any two files conflict, `SITE-COPY.md` wins for text, `DESIGN-SYSTEM.md` wins for visuals, this file wins for process.

---

## PRIME DIRECTIVES

1. **Never invent facts about Dihain.** Names, numbers, skills, links, school details, and project claims come ONLY from `SITE-COPY.md`. Anything marked `⚠️ PENDING` becomes a visible, styled placeholder AND an entry in `TODO-CONTENT.md`. Do not guess a GitHub username, email, or URL.
2. **Honesty over hype.** Dihain is a self-taught 17-year-old who builds with AI assistance. Never phrase skills as "expert," "mastery," or "advanced." Follow `COPYWRITING.md` exactly. Everything on the site must be something he can defend in an interview.
3. **Build in phases. Stop after each phase, summarize, wait for the go-ahead.** (Phase table below.) This prevents timeouts and lets Dihain approve as he goes.
4. **Palette is locked to Option A (Midnight GT). No purple. No other colors** beyond the tokens in `DESIGN-SYSTEM.md`.
5. **No dead links, ever.** A link without a real URL renders disabled/greyed with a tooltip "coming soon," never `href="#"`.

---

## DECISIONS ALREADY MADE (do not re-ask)
- Full name: **Dihain Perera**
- Palette: **A — Midnight GT** (carbon black + racing red)
- LinkedIn: **https://www.linkedin.com/in/dihainperera/**
- Show "17-year-old" on site: **YES** (it's the differentiator)
- Name target universities on the public site: **NO** (keeps it professional; the same site serves all applications + agency clients)
- Framework: **Next.js 14 App Router + TypeScript + Tailwind + Framer Motion + Lenis + Lottie**

## STILL PENDING FROM DIHAIN (put in `TODO-CONTENT.md`)
GitHub URL · professional email · hero portrait + about photo + 4 project screenshots · resume PDF · Real Men Barbershop live URL · Sigiri live URL · Wildfire Tracker GitHub + live URLs · school name & program details.

---

## CODE STANDARDS

- **One source of truth for content:** `src/content/site.ts` (typed). Every component imports from it. No hardcoded copy inside components.
- **Component rules:** one component per file, PascalCase, props typed with interfaces, no `any`. Keep components < 150 lines; extract sub-components.
- **Styling:** Tailwind utility classes + a `tailwind.config.ts` that defines the palette tokens as named colors (`carbon`, `surface`, `racing`, etc.) so no raw hex appears in JSX.
- **Animation:** all Framer Motion variants live in `src/lib/motion.ts` and are reused. Every animated component respects `useReducedMotion()`.
- **Accessibility floor:** semantic tags, one `<h1>`, alt text on every image, visible focus rings, 44px touch targets, AA contrast. This is not optional and is checked in Phase 7.
- **Performance:** `next/image` for all images, `next/font` for fonts, animate only `transform`/`opacity`. Target Lighthouse ≥ 90 all categories.
- **Comments:** mark every spot Dihain edits with `// EDIT:` and every unfinished data point with `// ⚠️ PENDING`.
- **Commits:** one commit per phase, message = phase name.

---

## PHASE PLAN (stop + summarize after each)

| Phase | Build | Done when |
|---|---|---|
| 0 | Scaffold (Next+TS+Tailwind+Framer+Lenis+Lottie), `site.ts` populated from `SITE-COPY.md`, `TODO-CONTENT.md` generated, palette tokens in Tailwind config | `npm run dev` works, tokens match Design System |
| 1 | UI primitives: `Button`, `SectionLabel`, `Reveal`, `RacingLine`, `Container` | Match Design System + Animation specs |
| 2 | Nav + Hero (ignition load sequence + telemetry ticker + social row) | Works mobile + desktop + reduced-motion |
| 3 | Stats (speedometer counters) + About (with waving-hand Lottie) | Counters animate once on scroll-in |
| 4 | Projects (featured Wildfire card + client grid, suspension hover) | Adding a project object to `site.ts` = new card, no other edits |
| 5 | Skills + Education/Resume | Chips + spec-table styling per Design System |
| 6 | Contact (Formspree + validation + Lottie success) + Footer (car drive-by) | Form submits + success state shows |
| 7 | Responsive + a11y + reduced-motion audit | All Code-Standards a11y checks pass |
| 8 | SEO/meta/OG image + Lighthouse tuning + Vercel deploy | Lighthouse ≥ 90 across the board |

**After Phase 8**, output a `LAUNCH-CHECKLIST.md` listing everything Dihain still needs to swap in before going public.
