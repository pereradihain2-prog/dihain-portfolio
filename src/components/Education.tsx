import { education, educationSection, resume } from "@/content/site";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import RacingLine from "@/components/ui/RacingLine";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

/** Education / Resume — two spec-style cards + resume download. */
export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="bg-carbon py-section-sm md:py-section"
    >
      <Container>
        <Reveal>
          <SectionLabel
            number={educationSection.eyebrow.number}
            label={educationSection.eyebrow.label}
          />
        </Reveal>
        <Reveal delay={0.05}>
          <h2
            id="education-heading"
            className="mt-4 max-w-3xl font-display text-[clamp(2.2rem,5.5vw,4rem)] leading-tight text-paper"
          >
            {educationSection.headline}
          </h2>
        </Reveal>
        <RacingLine className="mt-8" />

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {education.map((card, i) => (
            <Reveal key={card.title} delay={0.06 * i}>
              <article className="h-full rounded-card border border-line bg-surface p-6 md:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-titanium">
                  {card.when}
                </p>
                <h3 className="mt-3 text-xl font-semibold text-paper">{card.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-paper/75">
                  {card.detail}
                </p>
                {/* ⚠️ PENDING detail (e.g. school name) → honest styled placeholder */}
                {card.pendingDetail === null && card.title.includes("High School") && (
                  <p className="mt-4 inline-block rounded-full border border-dashed border-line px-4 py-2 font-mono text-xs uppercase tracking-[0.08em] text-titanium">
                    School details coming soon
                  </p>
                )}
                {card.pendingDetail && (
                  <p className="mt-3 text-base leading-relaxed text-paper/75">
                    {card.pendingDetail}
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-12">
            <Button href={resume.href} arrow={false}>
              {resume.label} <span aria-hidden="true">↓</span>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
