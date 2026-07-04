"use client";

import { useEffect, useState } from "react";
import { nav, identity } from "@/content/site";
import MobileMenu from "@/components/MobileMenu";
import { cn } from "@/lib/cn";

/**
 * Floating glassy nav pill with active-section highlighting.
 * Mobile: collapses to monogram + Contact + hamburger sheet.
 */
export default function Nav() {
  const [active, setActive] = useState("#home");
  const [menuOpen, setMenuOpen] = useState(false);

  // Scroll spy: whichever section crosses the middle band of the
  // viewport becomes the active nav link.
  useEffect(() => {
    const anchors = [...nav.links.map((l) => l.anchor), nav.cta.anchor];
    const sections = anchors
      .map((a) => document.querySelector<HTMLElement>(a))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed left-1/2 top-4 z-50 -translate-x-1/2">
      <nav
        aria-label="Main"
        className="flex items-center gap-1 rounded-full border border-line bg-surface/85 p-1.5 backdrop-blur-md"
      >
        <a
          href="#home"
          aria-label={`${identity.fullName} — home`}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full px-3 font-display text-lg tracking-wide text-paper"
        >
          DP
        </a>

        <ul className="hidden items-center md:flex">
          {nav.links.map((link) => (
            <li key={link.anchor}>
              <a
                href={link.anchor}
                aria-current={active === link.anchor ? "true" : undefined}
                className={cn(
                  "inline-flex min-h-[44px] items-center rounded-full px-4 text-sm font-medium transition-colors duration-300 ease-engine",
                  active === link.anchor
                    ? "bg-racing text-paper"
                    : "text-titanium hover:text-paper"
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={nav.cta.anchor}
          className="ml-1 inline-flex min-h-[44px] items-center rounded-full bg-racing px-5 text-sm font-semibold text-paper transition-colors duration-300 ease-engine hover:bg-racing-hi"
        >
          {nav.cta.label}
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label="Open menu"
          className="inline-flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-1.5 rounded-full md:hidden"
        >
          <span aria-hidden="true" className="h-0.5 w-5 rounded bg-paper" />
          <span aria-hidden="true" className="h-0.5 w-5 rounded bg-paper" />
        </button>
      </nav>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
