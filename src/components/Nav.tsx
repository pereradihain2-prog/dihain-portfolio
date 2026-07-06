/**
 * Nav — fixed glass navigation. Transparent at the top of the page,
 * frosts into a glass bar once you scroll. Full-screen staggered
 * menu on mobile.
 */
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { nav } from "@/content/site";
import { EASE, scrollToAnchor } from "@/lib/motion";
import { cn } from "@/lib/cn";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function go(anchor: string) {
    setOpen(false);
    // wait a beat so the menu can close before the page scrolls
    setTimeout(() => scrollToAnchor(anchor), open ? 250 : 0);
  }

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "glass py-3" : "bg-transparent py-5",
        )}
      >
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="font-heading text-lg font-bold tracking-tight text-ink"
          >
            {nav.logo}
            <span className="text-accent">.</span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-8 md:flex">
            {nav.links.map((link) => (
              <a
                key={link.anchor}
                href={link.anchor}
                onClick={(e) => {
                  e.preventDefault();
                  go(link.anchor);
                }}
                className="group relative font-mono text-xs tracking-[0.2em] text-ink/60 transition-colors hover:text-ink"
              >
                {link.label.toUpperCase()}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-current transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <a
              href={nav.cta.anchor}
              onClick={(e) => {
                e.preventDefault();
                go(nav.cta.anchor);
              }}
              className="rounded-full bg-ink px-5 py-2 font-heading text-sm font-semibold text-bg transition-all duration-300 hover:shadow-[0_0_28px_rgb(255_255_255_/_0.3)]"
            >
              {nav.cta.label}
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span
              className={cn(
                "h-0.5 w-6 bg-ink transition-all duration-300",
                open && "translate-y-1 rotate-45",
              )}
            />
            <span
              className={cn(
                "h-0.5 w-6 bg-ink transition-all duration-300",
                open && "-translate-y-1 -rotate-45",
              )}
            />
          </button>
        </nav>
      </header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-center bg-bg/95 px-8 backdrop-blur-xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-col gap-2">
              {[...nav.links, nav.cta].map((link, i) => (
                <motion.a
                  key={link.anchor}
                  href={link.anchor}
                  onClick={(e) => {
                    e.preventDefault();
                    go(link.anchor);
                  }}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * i, duration: 0.5, ease: EASE }}
                  className="py-3 font-heading text-4xl font-bold tracking-tight text-ink transition-colors hover:text-accent"
                >
                  {link.label}
                  <span className="text-accent">.</span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
