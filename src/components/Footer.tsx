/**
 * Footer — the big template-style footer on every page:
 * link columns on the left, giant "Dihain®" wordmark below,
 * and a dark copyright bar at the bottom.
 */
import { Link } from "react-router-dom";
import { footer } from "@/content/site";
import { PendingLink } from "@/components/ui/PendingLink";
import { Reveal } from "@/components/ui/Reveal";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto w-full max-w-6xl px-6 pt-16">
        {/* link columns */}
        <div className="grid gap-10 sm:grid-cols-2 md:max-w-md">
          {footer.columns.map((column) => (
            <div key={column.title}>
              <p className="font-mono text-[10px] tracking-[0.25em] text-muted">
                {column.title.toUpperCase()}
              </p>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) =>
                  "to" in link ? (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-sm text-ink underline-offset-4 transition-colors hover:text-accent hover:underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ) : (
                    <li key={link.label}>
                      <PendingLink href={link.href}>{link.label}</PendingLink>
                    </li>
                  ),
                )}
              </ul>
            </div>
          ))}
        </div>

        {/* giant wordmark */}
        <Reveal y={48}>
          <p
            aria-hidden
            className="mt-12 select-none text-right font-display text-[clamp(4rem,13vw,12rem)] leading-none text-ink"
          >
            {footer.wordmark}
            <sup className="align-super text-[0.25em]">®</sup>
          </p>
        </Reveal>
      </div>

      {/* dark copyright bar */}
      <div className="mt-10 bg-[#101014]">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-6 py-5 md:flex-row">
          <p className="font-mono text-[11px] tracking-wider text-white/50">
            {footer.copyrightTemplate.replace("{year}", String(year))}
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-white/50 transition-colors hover:text-accent"
          >
            {footer.backToTopLabel.toUpperCase()}
            <span aria-hidden className="transition-transform duration-300 group-hover:-translate-y-1">
              ↑
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
