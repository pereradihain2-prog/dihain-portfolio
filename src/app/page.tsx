import { identity, seo } from "@/content/site";

/**
 * TEMPORARY Phase 0 page — a scaffold check, replaced from Phase 2 on.
 * Proves: fonts load, palette tokens resolve, site.ts wires up.
 */

const swatches = [
  { token: "carbon", className: "bg-carbon" },
  { token: "surface", className: "bg-surface" },
  { token: "surface-2", className: "bg-surface-2" },
  { token: "canvas", className: "bg-canvas" },
  { token: "paper", className: "bg-paper" },
  { token: "titanium", className: "bg-titanium" },
  { token: "racing", className: "bg-racing" },
  { token: "racing-hi", className: "bg-racing-hi" },
  { token: "success", className: "bg-success" },
];

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-24">
      <div className="w-full max-w-content">
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-titanium">
          {"// 00 — "}
          <span className="text-racing">PHASE 0 SCAFFOLD</span>
        </p>

        <div className="mt-4 h-0.5 w-24 bg-racing" aria-hidden="true" />

        <h1 className="mt-8 font-display text-[clamp(3.5rem,13vw,11rem)] uppercase leading-[0.92]">
          {identity.heroName}
        </h1>

        <p className="mt-6 font-mono text-xs uppercase tracking-[0.08em] text-titanium">
          {identity.heroRoleLine}
        </p>

        <p className="mt-8 max-w-xl text-base text-paper">{seo.description}</p>

        <section aria-label="Palette token check" className="mt-12">
          <h2 className="font-mono text-xs uppercase tracking-[0.08em] text-titanium">
            Palette tokens — Midnight GT
          </h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {swatches.map((swatch) => (
              <li key={swatch.token} className="flex items-center gap-2">
                <span
                  className={`block h-10 w-10 rounded-input border border-line ${swatch.className}`}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-titanium">
                  {swatch.token}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-12 border-t border-line pt-6 font-mono text-xs text-titanium">
          Scaffold OK — sections arrive in Phases 2–6. This page is temporary.
        </p>
      </div>
    </main>
  );
}
