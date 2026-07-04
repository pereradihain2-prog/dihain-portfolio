"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { nav } from "@/content/site";
import { EASE_ENGINE } from "@/lib/motion";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

/** Full-screen nav sheet for mobile. Escape or any link closes it. */
export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      // Keep Tab focus cycling inside the dialog
      if (e.key === "Tab") {
        const menu = document.getElementById("mobile-menu");
        const focusables = menu?.querySelectorAll<HTMLElement>("a[href], button");
        if (!focusables?.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.15 : 0.25, ease: EASE_ENGINE }}
          className="fixed inset-0 z-50 flex flex-col bg-carbon/95 p-6 backdrop-blur-md md:hidden"
        >
          <div className="flex justify-end">
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-line text-paper"
            >
              <span aria-hidden="true" className="text-xl leading-none">
                ×
              </span>
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-10">
            <ul className="flex flex-col gap-2">
              {nav.links.map((link) => (
                <li key={link.anchor}>
                  <a
                    href={link.anchor}
                    onClick={onClose}
                    className="inline-flex min-h-[44px] items-center text-2xl font-semibold text-paper"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="mt-6">
                <a
                  href={nav.cta.anchor}
                  onClick={onClose}
                  className="inline-flex min-h-[44px] items-center rounded-full bg-racing px-7 text-lg font-semibold text-paper"
                >
                  {nav.cta.label}
                </a>
              </li>
            </ul>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
