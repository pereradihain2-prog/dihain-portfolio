/**
 * Button — the signature pill used site-wide.
 * On hover: a color sweep rises from the bottom and the label rolls
 * up (its duplicate rolls in) — all riding the magnetic cursor-follow.
 *
 * Variants: "solid"  = orange, sweeps dark   (light sections)
 *           "ghost"  = outline, sweeps dark  (light sections)
 *           "light"  = white, sweeps orange  (on the orange hero)
 *           "ghostLight" = white outline, sweeps white (orange hero)
 *
 * Pass `anchor` for in-page scroll, `to` for another page,
 * or `href` for external links.
 */
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/cn";
import { scrollToAnchor } from "@/lib/motion";
import { Magnetic } from "@/components/ui/Magnetic";

type Variant = "solid" | "ghost" | "light" | "ghostLight";

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  /** In-page target like "#work" (smooth-scrolls via Lenis) */
  anchor?: string;
  /** In-site route like "/contact" (react-router navigation) */
  to?: string;
  /** External URL (opens in a new tab) */
  href?: string;
  className?: string;
}

const EASE_CLASS = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const styles: Record<
  Variant,
  { root: string; sweep: string; labelIn: string }
> = {
  solid: {
    root: "bg-accent text-white",
    sweep: "bg-[#101014]",
    labelIn: "text-white",
  },
  ghost: {
    root: "border border-ink/15 bg-transparent text-ink",
    sweep: "bg-ink",
    labelIn: "text-white",
  },
  light: {
    root: "bg-white text-neutral-900",
    sweep: "bg-accent",
    labelIn: "text-white",
  },
  ghostLight: {
    root: "border border-white/40 bg-white/10 text-white backdrop-blur",
    sweep: "bg-white",
    labelIn: "text-neutral-900",
  },
};

const base =
  "group relative inline-flex items-center overflow-hidden rounded-full px-7 py-3.5 font-heading text-sm font-semibold uppercase tracking-wide select-none";

/** The animated innards: sweep layer + rolling label */
function Innards({ children, variant }: { children: ReactNode; variant: Variant }) {
  const s = styles[variant];
  return (
    <>
      {/* color sweep rising from the bottom */}
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 translate-y-[102%] rounded-full transition-transform duration-500",
          EASE_CLASS,
          "group-hover:translate-y-0",
          s.sweep,
        )}
      />
      {/* rolling label (top copy out, bottom copy in) */}
      <span className="relative overflow-hidden">
        <span
          className={cn(
            "block transition-transform duration-500",
            EASE_CLASS,
            "group-hover:-translate-y-[115%]",
          )}
        >
          {children}
        </span>
        <span
          aria-hidden
          className={cn(
            "absolute inset-0 block translate-y-[115%] transition-transform duration-500",
            EASE_CLASS,
            "group-hover:translate-y-0",
            s.labelIn,
          )}
        >
          {children}
        </span>
      </span>
    </>
  );
}

export function Button({
  children,
  variant = "solid",
  anchor,
  to,
  href,
  className,
}: ButtonProps) {
  const classes = cn(base, styles[variant].root, className);
  const innards = <Innards variant={variant}>{children}</Innards>;

  if (to) {
    return (
      <Magnetic>
        <Link to={to} className={classes}>
          {innards}
        </Link>
      </Magnetic>
    );
  }

  if (href) {
    return (
      <Magnetic>
        <a href={href} target="_blank" rel="noreferrer" className={classes}>
          {innards}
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
        {innards}
      </a>
    </Magnetic>
  );
}
