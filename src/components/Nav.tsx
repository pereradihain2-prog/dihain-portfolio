/**
 * Nav — fixed navigation. Over the orange hero it's transparent
 * with white text; once you scroll (or on project pages) it frosts
 * into a light glass bar with dark text. Full-screen staggered
 * menu on mobile. Anchor links work from any page.
 */
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { nav } from "@/content/site";
import { EASE, scrollToAnchor } from "@/lib/motion";
import { cn } from "@/lib/cn";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const isHome = pathname === "/";
  /** true while floating over the orange hero → white text */
  const overHero = isHome && !scrolled;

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

  /** target "#section" scrolls on the home page · "/page" navigates */
  function go(target: string) {
    setOpen(false);
    if (!target.startsWith("#")) {
      navigate(target);
      return;
    }
    if (!isHome) {
      // jump home first; Home reads the hash and scrolls there
      navigate(`/${target}`);
      return;
    }
    setTimeout(() => scrollToAnchor(target), open ? 250 : 0);
  }

  function goHome() {
    setOpen(false);
    if (!isHome) navigate("/");
    else window.scrollTo({ top: 0, behavior: "smooth" });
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
            href="/"
            onClick={(e) => {
              e.preventDefault();
              goHome();
            }}
            className={cn(
              "font-heading text-lg font-bold tracking-tight transition-colors duration-500",
              overHero ? "text-white" : "text-ink",
            )}
          >
            {nav.logo}
            <span className="text-accent">.</span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-8 md:flex">
            {nav.links.map((link) => (
              <a
                key={link.target}
                href={link.target}
                onClick={(e) => {
                  e.preventDefault();
                  go(link.target);
                }}
                className={cn(
                  "group relative font-mono text-xs tracking-[0.2em] transition-colors duration-500",
                  overHero
                    ? "text-white/75 hover:text-white"
                    : "text-ink/60 hover:text-ink",
                )}
              >
                {link.label.toUpperCase()}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-current transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <a
              href={nav.cta.target}
              onClick={(e) => {
                e.preventDefault();
                go(nav.cta.target);
              }}
              className={cn(
                "group relative inline-flex items-center overflow-hidden rounded-full px-5 py-2 font-heading text-sm font-semibold transition-colors duration-500",
                overHero ? "bg-white text-neutral-900" : "bg-ink text-white",
              )}
            >
              {/* orange sweep rising on hover */}
              <span
                aria-hidden
                className="absolute inset-0 translate-y-[102%] rounded-full bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
              />
              {/* rolling label */}
              <span className="relative overflow-hidden">
                <span className="block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[115%]">
                  {nav.cta.label}
                </span>
                <span
                  aria-hidden
                  className="absolute inset-0 block translate-y-[115%] text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
                >
                  {nav.cta.label}
                </span>
              </span>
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
                "h-0.5 w-6 transition-all duration-300",
                overHero && !open ? "bg-white" : "bg-ink",
                open && "translate-y-1 rotate-45",
              )}
            />
            <span
              className={cn(
                "h-0.5 w-6 transition-all duration-300",
                overHero && !open ? "bg-white" : "bg-ink",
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
                  key={link.target}
                  href={link.target}
                  onClick={(e) => {
                    e.preventDefault();
                    go(link.target);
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
