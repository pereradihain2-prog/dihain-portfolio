/**
 * SectionHeading — the mono eyebrow ("01 / WORK") + big headline
 * that opens every section, with its own scroll reveal.
 */
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  eyebrow: string;
  headline: string;
  className?: string;
}

export function SectionHeading({ eyebrow, headline, className }: SectionHeadingProps) {
  return (
    <div className={cn("mb-14 md:mb-20", className)}>
      <Reveal>
        <p className="font-mono text-xs tracking-[0.3em] text-accent">{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="mt-4 font-heading text-4xl font-bold tracking-tight text-ink md:text-6xl">
          {headline}
        </h2>
      </Reveal>
    </div>
  );
}
