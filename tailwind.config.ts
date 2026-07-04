import type { Config } from "tailwindcss";

/**
 * Palette A — "Midnight GT" (DESIGN-SYSTEM.md is the single authority).
 * Every color on the site is one of these named tokens — no raw hex in JSX.
 *
 * // EDIT: to change the accent color site-wide, change `racing` (and its
 * // hover shade `racing-hi`) below. Nothing else needs to change.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        carbon: "#0A0A0C", // page background (hero, projects, contact)
        surface: "#131318", // cards on dark, elevated panels
        "surface-2": "#1B1B22", // nested cards, inputs
        canvas: "#0E0E12", // alt section background for subtle banding
        paper: "#F5F5F4", // primary text on dark
        titanium: "#8A8A93", // secondary text, labels, muted detail
        racing: "#E10600", // THE accent — CTAs, one hero word, active nav, racing line, focus rings
        "racing-hi": "#FF2A20", // hover state of accent only
        line: "rgba(255,255,255,0.10)", // hairline borders on dark
        success: "#22C55E", // form success only
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"], // Anton — hero name, section H2s
        sans: ["var(--font-sans)", "sans-serif"], // Inter — body, nav, buttons
        mono: ["var(--font-mono)", "monospace"], // JetBrains Mono — stats, labels, ticker, tags
      },
      transitionTimingFunction: {
        // Signature easing — fast launch, smooth settle (ANIMATION.md)
        engine: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      borderRadius: {
        card: "20px", // standard cards
        "card-lg": "28px", // hero & big cards
        input: "14px", // inputs
      },
      maxWidth: {
        content: "1200px", // max content width (DESIGN-SYSTEM.md)
      },
      spacing: {
        // Section vertical padding tokens: 120px desktop / 72px mobile
        section: "7.5rem",
        "section-sm": "4.5rem",
      },
      keyframes: {
        // Telemetry ticker marquee — content is duplicated, so -50% = one loop
        ticker: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        ticker: "ticker 40s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
