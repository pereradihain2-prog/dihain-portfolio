/**
 * Studio — the Northrise Digital feature. Same light template
 * language as Work and About: mono eyebrow, giant two-tone
 * headline, body, mono chips row, and the arrow-square CTA.
 */
import { studio } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/Magnetic";

export function Studio() {
  const [lineTop, lineBottom] = studio.headline.split("\n");

  return (
    <section className="mx-auto max-w-6xl px-6 py-28 md:py-36">
      <Reveal>
        <p className="font-mono text-[11px] tracking-[0.25em] text-muted">
          {studio.badge.toUpperCase()}
        </p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="mt-6 font-heading text-6xl font-bold tracking-tight md:text-8xl">
          <span className="block text-ink">{lineTop}</span>
          <span className="block text-ink/30">{lineBottom}</span>
        </h2>
      </Reveal>

      <Reveal delay={0.18}>
        <p className="mt-8 max-w-xl text-base leading-relaxed text-muted md:text-lg">
          {studio.body}
        </p>
      </Reveal>

      {/* mono chips row */}
      <Reveal delay={0.26}>
        <p className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] tracking-[0.2em] text-muted">
          {studio.chips.map((chip, i) => (
            <span key={chip} className="flex items-center gap-4">
              {i > 0 && <span aria-hidden className="text-accent">·</span>}
              {chip.toUpperCase()}
            </span>
          ))}
        </p>
      </Reveal>

      <Reveal delay={0.34}>
        <Magnetic className="mt-10">
          <a
            href={studio.cta.href}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-8 border border-line bg-white py-3 pl-5 pr-3 font-heading text-sm font-semibold tracking-wide text-ink transition-all duration-300 hover:border-accent/50 hover:shadow-[0_8px_28px_rgb(0_0_0_/_0.08)]"
          >
            {studio.cta.label.toUpperCase()}
            <span className="flex h-9 w-9 items-center justify-center bg-accent text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </a>
        </Magnetic>
      </Reveal>
    </section>
  );
}
