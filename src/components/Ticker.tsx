import { hero } from "@/content/site";

/**
 * Telemetry ticker — slow mono marquee under the hero (~40s/loop),
 * pauses on hover. Pure CSS animation; reduced motion → static line.
 * Content is duplicated for the seamless loop; the copy is
 * aria-hidden so screen readers hear it once.
 */
export default function Ticker() {
  return (
    <div className="overflow-hidden border-y border-line bg-canvas py-3">
      {/* Screen readers get the text once, statically */}
      <p className="sr-only">{hero.ticker}</p>
      <div
        aria-hidden="true"
        className="flex w-max animate-ticker whitespace-nowrap hover:[animation-play-state:paused] motion-reduce:animate-none"
      >
        {[false, true].map((isCopy) => (
          <span
            key={String(isCopy)}
            className="pr-4 font-mono text-[13px] uppercase tracking-[0.08em] text-titanium"
          >
            {hero.ticker}
          </span>
        ))}
      </div>
    </div>
  );
}
