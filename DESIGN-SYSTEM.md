# DESIGN-SYSTEM.md — Visual System
**Palette locked to Option A. This file is the single authority for all visual decisions.**

---

## PALETTE A — "MIDNIGHT GT" (F1 garage at night)
Define these in `tailwind.config.ts` as named tokens. No raw hex in JSX.

| Token | Hex | Use |
|---|---|---|
| `carbon` | `#0A0A0C` | Page background (dark sections, hero, projects, contact) |
| `surface` | `#131318` | Cards on dark, elevated panels |
| `surface-2` | `#1B1B22` | Nested cards, inputs |
| `canvas` | `#0E0E12` | Alt section background for subtle banding |
| `paper` | `#F5F5F4` | Primary text on dark |
| `titanium` | `#8A8A93` | Secondary text, labels, muted detail |
| `racing` | `#E10600` | THE accent — CTAs, one hero word, active nav, racing line, focus rings |
| `racing-hi`| `#FF2A20` | Hover state of accent only |
| `line` | `rgba(255,255,255,0.10)` | Hairline borders on dark |
| `success` | `#22C55E` | Form success only |

**Accent discipline:** racing red appears on maybe 6–8 elements per screen, never more. It's a warning light, not a wall color. Most of the site is carbon + paper + titanium. The red is what the eye jumps to — so it only marks what matters (primary action, active state, the signature racing line).

**Contrast:** verify `racing` on `carbon` and `paper` on `carbon` hit AA. `titanium` is for secondary text only (never body copy at small sizes on dark).

---

## TYPOGRAPHY
Load via `next/font` (self-hosted, no layout shift).

| Role | Font | Notes |
|---|---|---|
| Display | **Anton** (or Archivo Black) | Hero name, section H2s. Tight, condensed, uppercase in hero only. |
| Body | **Inter** 400/500/600 | All paragraphs, nav, buttons. |
| Instrument | **JetBrains Mono** | Stat digits, section labels, telemetry ticker, tech tags, "spec sheet" data. This mono-as-dashboard is core to the car identity. |

**Scale**
- Hero name: `clamp(3.5rem, 13vw, 11rem)`, line-height .92
- H2: `clamp(2.2rem, 5.5vw, 4rem)`
- Lede: 19–20px, weight 500
- Body: 16px
- Labels / mono: 12–13px, uppercase, letter-spacing .08em

---

## LAYOUT & SHAPE
- Max content width **1200px**, gutter 24px.
- Section vertical padding: **120px desktop / 72px mobile.** Use a single spacing scale (Tailwind default) — no magic numbers.
- Radius: hero & big cards **28px**, standard cards **20px**, inputs **14px**, buttons **pill**.
- Borders: **1px `line`** hairlines. No heavy shadows on dark — use border + subtle inner glow instead.
- Grid: projects 2-col desktop → 1-col mobile; skills 3-col → 1-col; stats 3-col → stacked.

---

## SIGNATURE VISUAL ELEMENTS
1. **The racing line** — a 2px `racing` horizontal rule that *draws itself* left-to-right as each section scrolls in (see `ANIMATION.md`). This is the thread tying the whole site together. One per section.
2. **Instrument labels** — section eyebrows styled like dashboard readouts: `// 02 — PROJECTS` in JetBrains Mono, titanium, with the number in racing red.
3. **Spec-sheet skills** — the Skills section optionally styled like a car's technical specification page (label left, value right, hairline rows) rather than generic chips. Pick whichever reads cleaner after building both.

---

## COMPONENT SPECS
- **Button (primary):** pill, `racing` bg, `paper` text, slight lift + `racing-hi` on hover, arrow icon that nudges right on hover.
- **Button (ghost):** transparent, `line` border, `paper` text, border brightens on hover.
- **Card:** `surface` bg, `line` border, 20px radius. On hover (desktop): lift 4px + ≤3° tilt toward cursor + border tints `racing` at 40%.
- **Nav pill:** glassy (`backdrop-blur`), `surface` at 85% opacity, active link filled `racing`.
- **Input:** `surface-2` bg, `line` border, focus border → `racing`, 14px radius.

## DON'T
- No purple, no gradients-as-decoration (the only glow is the ambient hero light and it's red/carbon).
- No drop shadows stacked for "depth." No emoji in UI. No more than one accent color.
