import { cn } from "@/lib/cn";

interface ButtonProps {
  children: React.ReactNode;
  /**
   * Where the button goes.
   * - "#anchor" → in-page link
   * - full URL → opens in a new tab
   * - null → ⚠️ PENDING: renders visibly disabled with a
   *   "Coming soon" tooltip (never href="#")
   * - undefined → renders a real <button> (e.g. form submit)
   */
  href?: string | null;
  variant?: "primary" | "ghost";
  /** Show the nudging arrow (primary CTAs) */
  arrow?: boolean;
  /** For <button> mode */
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
  /** Accessible name override (e.g. icon-only buttons) */
  ariaLabel?: string;
}

const base =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-7 py-2.5 " +
  "font-sans text-base font-medium transition duration-300 ease-engine select-none";

const variants = {
  primary: "bg-racing text-paper hover:bg-racing-hi hover:-translate-y-0.5",
  ghost:
    "border border-line bg-transparent text-paper hover:border-titanium hover:-translate-y-0.5",
};

const disabledLook = "cursor-not-allowed opacity-45 hover:translate-y-0";

function Arrow() {
  return (
    <span
      aria-hidden="true"
      className="transition-transform duration-300 ease-engine group-hover:translate-x-1"
    >
      →
    </span>
  );
}

/** Primary/ghost pill button per DESIGN-SYSTEM.md component specs. */
export default function Button({
  children,
  href,
  variant = "primary",
  arrow = variant === "primary",
  type = "button",
  disabled = false,
  className,
  ariaLabel,
}: ButtonProps) {
  const classes = cn("group", base, variants[variant], className);
  const inner = (
    <>
      {children}
      {arrow && <Arrow />}
    </>
  );

  // ⚠️ PENDING link → visibly disabled, tooltip "Coming soon", no dead href.
  if (href === null) {
    return (
      <span
        role="link"
        aria-disabled="true"
        title="Coming soon"
        className={cn(classes, disabledLook)}
        aria-label={ariaLabel}
      >
        {inner}
      </span>
    );
  }

  if (href !== undefined) {
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(classes, disabled && disabledLook)}
      aria-label={ariaLabel}
    >
      {inner}
    </button>
  );
}
