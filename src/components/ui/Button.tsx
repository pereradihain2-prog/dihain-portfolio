/**
 * Button — the two button styles used everywhere.
 * variant "solid" = accent filled · "ghost" = glass outline.
 * Pass `anchor` for in-page scroll, `to` for another page,
 * or `href` for external links.
 */
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/cn";
import { scrollToAnchor } from "@/lib/motion";
import { Magnetic } from "@/components/ui/Magnetic";

interface ButtonProps {
  children: ReactNode;
  variant?: "solid" | "ghost";
  /** In-page target like "#work" (smooth-scrolls via Lenis) */
  anchor?: string;
  /** In-site route like "/contact" (react-router navigation) */
  to?: string;
  /** External URL (opens in a new tab) */
  href?: string;
  className?: string;
}

const base =
  "group inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-heading text-sm font-semibold tracking-wide transition-all duration-300 select-none";

const variants = {
  solid:
    "bg-accent text-bg hover:shadow-[0_0_36px_rgb(255_90_31_/_0.45)] hover:brightness-110",
  ghost:
    "glass text-ink hover:border-accent/50 hover:shadow-[0_0_28px_rgb(255_90_31_/_0.18)]",
};

export function Button({ children, variant = "solid", anchor, to, href, className }: ButtonProps) {
  const classes = cn(base, variants[variant], className);

  const arrow = (
    <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
      →
    </span>
  );

  if (to) {
    return (
      <Magnetic>
        <Link to={to} className={classes}>
          {children} {arrow}
        </Link>
      </Magnetic>
    );
  }

  if (href) {
    return (
      <Magnetic>
        <a href={href} target="_blank" rel="noreferrer" className={classes}>
          {children} {arrow}
        </a>
      </Magnetic>
    );
  }

  return (
    <Magnetic>
      <a
        href={anchor}
        className={classes}
        onClick={(e) => {
          if (!anchor) return;
          e.preventDefault();
          scrollToAnchor(anchor);
        }}
      >
        {children} {arrow}
      </a>
    </Magnetic>
  );
}
