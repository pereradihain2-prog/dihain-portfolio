/**
 * Footer — copyright (year auto-updates), external links, back-to-top.
 */
import { footer } from "@/content/site";
import { PendingLink } from "@/components/ui/PendingLink";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row">
        <p className="font-mono text-xs tracking-wider text-muted">
          {footer.copyrightTemplate.replace("{year}", String(year))}
        </p>

        <div className="flex items-center gap-6">
          {footer.links.map((link) => (
            <PendingLink key={link.label} href={link.href} className="text-xs">
              {link.label}
            </PendingLink>
          ))}
        </div>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="group flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-muted transition-colors hover:text-accent"
        >
          {footer.backToTopLabel.toUpperCase()}
          <span aria-hidden className="transition-transform duration-300 group-hover:-translate-y-1">
            ↑
          </span>
        </button>
      </div>
    </footer>
  );
}
