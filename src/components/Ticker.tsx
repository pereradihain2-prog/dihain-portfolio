/**
 * Ticker — the infinite "currently building" marquee strip.
 * Pure CSS animation (pauses on hover, static for reduced motion).
 */
import { ticker } from "@/content/site";

export function Ticker() {
  const content = (
    <span className="flex shrink-0 items-center font-mono text-xs tracking-[0.3em] text-muted">
      {ticker.split("·").map((part, i) => (
        <span key={i} className="flex items-center whitespace-pre">
          {part.trim() && <span className="px-6">{part.trim()}</span>}
          <span className="text-accent">·</span>
        </span>
      ))}
    </span>
  );

  return (
    <div className="overflow-hidden border-y border-line py-5">
      <div className="marquee-track flex w-max">
        {content}
        <span aria-hidden>{content}</span>
      </div>
    </div>
  );
}
