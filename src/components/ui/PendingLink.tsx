/**
 * PendingLink — renders a real link when `href` exists, or a
 * visibly disabled "soon" element when it's still null.
 * This is why the site never ships a dead link.
 */
import type { ReactNode } from "react";
import type { PendingUrl } from "@/content/site";
import { cn } from "@/lib/cn";

interface PendingLinkProps {
  href: PendingUrl;
  children: ReactNode;
  className?: string;
}

export function PendingLink({ href, children, className }: PendingLinkProps) {
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={cn(
          "inline-flex items-center gap-1.5 text-sm text-ink underline-offset-4 transition-colors hover:text-accent hover:underline",
          className,
        )}
      >
        {children}
        <span aria-hidden>↗</span>
      </a>
    );
  }

  return (
    <span
      title="Coming soon"
      aria-disabled="true"
      className={cn(
        "inline-flex cursor-not-allowed items-center gap-1.5 text-sm text-muted/60",
        className,
      )}
    >
      {children}
      <span className="rounded-full border border-line px-1.5 py-0.5 font-mono text-[10px] tracking-widest text-muted/70">
        SOON
      </span>
    </span>
  );
}
