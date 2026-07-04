import { cn } from "@/lib/cn";

interface SectionLabelProps {
  /** e.g. "01" — rendered in accent red */
  number: string;
  /** e.g. "ABOUT" */
  label: string;
  className?: string;
  /** id so the section can reference it via aria-labelledby */
  id?: string;
}

/**
 * Instrument label — section eyebrow styled like a dashboard
 * readout: `// 01 — ABOUT` in JetBrains Mono.
 * Note: the number uses `racing-hi` (not `racing`) because at
 * 12–13px only the brighter shade passes AA contrast on carbon —
 * the a11y floor beats the token-usage note (visually identical).
 */
export default function SectionLabel({
  number,
  label,
  className,
  id,
}: SectionLabelProps) {
  return (
    <p
      id={id}
      className={cn(
        "font-mono text-[13px] uppercase tracking-[0.08em] text-titanium",
        className
      )}
    >
      {"// "}
      <span className="text-racing-hi">{number}</span>
      {" — "}
      {label}
    </p>
  );
}
