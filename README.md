# Dihain — Portfolio

A single-page animated portfolio built with **Vite + React + TypeScript + Tailwind CSS v4 + Motion (Framer Motion) + Lenis**.

## Run it

```bash
npm install     # first time only
npm run dev     # → http://localhost:5173
npm run build   # production build → dist/
```

## Where to edit things

| What you want to change | Where |
|---|---|
| **Any text, link, or project** | `src/content/site.ts` — every word on the site lives here |
| **Colors & fonts** | `src/index.css` — the `@theme` block at the top (change `--color-accent` to re-skin the whole site) |
| **Section order** | `src/App.tsx` — reorder the components in `<main>` |
| **Animation feel** | `src/lib/motion.ts` — the shared ease + reveal variants |

### Adding a project

Open `src/content/site.ts`, find the `projects` array, and add one object. The card renders automatically — on the horizontal shelf (desktop) and the vertical stack (mobile).

### Pending links (the "SOON" tags)

Any link set to `null` in `site.ts` renders as a visibly disabled element instead of a dead link. When you have the real URL, just replace the `null`. Currently pending:

- GitHub profile URL (hero/contact/footer)
- Live URLs for Wildfire Tracker, Real Men Barbershop, Sigiri Ceylon Foods
- Project screenshots → drop files in `public/images/` and set each project's `image` field, e.g. `"/images/wildfire.png"`

## How the site is put together

```
src/
├── content/site.ts        ← ALL copy, links, projects (edit this one)
├── index.css              ← theme tokens + global styles
├── lib/motion.ts          ← shared animation variants + smooth-scroll helper
├── App.tsx                ← section order
└── components/
    ├── Preloader.tsx      ← the 0→100% intro counter
    ├── Nav.tsx            ← glass nav + mobile menu
    ├── Hero.tsx           ← parallax hero (giant name, chips, glow)
    ├── Manifesto.tsx      ← scroll-lit intro statement
    ├── Ticker.tsx         ← "currently building" marquee
    ├── Work.tsx           ← sticky horizontal project shelf (vertical on mobile)
    ├── ProjectCard.tsx    ← one project card
    ├── Studio.tsx         ← Northrise Digital banner
    ├── About.tsx          ← story + facts + animated counters
    ├── Toolkit.tsx        ← skills grid
    ├── Contact.tsx        ← closing CTA
    ├── Footer.tsx
    └── ui/                ← Reveal, Magnetic, Button, SectionHeading, PendingLink
```

All animations respect `prefers-reduced-motion` — smooth scroll, parallax, and the preloader switch off automatically for users who ask for less motion.
