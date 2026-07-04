import { skills, skillsSection } from "@/content/site";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import RacingLine from "@/components/ui/RacingLine";
import Reveal from "@/components/ui/Reveal";

/**
 * Skills — three groups styled like a car's technical spec sheet:
 * mono group headers, hairline rows, mono row indexes. Honest
 * framing: tools he works in, no proficiency bars or stars.
 */
export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="bg-canvas py-section-sm md:py-section"
    >
      <Container>
        <Reveal>
          <SectionLabel
            number={skillsSection.eyebrow.number}
            label={skillsSection.eyebrow.label}
          />
        </Reveal>
        <Reveal delay={0.05}>
          <h2
            id="skills-heading"
            className="mt-4 max-w-3xl font-display text-[clamp(2.2rem,5.5vw,4rem)] leading-tight text-paper"
          >
            {skillsSection.headline}
          </h2>
        </Reveal>
        <RacingLine className="mt-8" />

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {skills.map((group, i) => (
            <Reveal key={group.title} delay={0.06 * i}>
              <div className="h-full rounded-card border border-line bg-surface p-6">
                <h3 className="font-mono text-[13px] uppercase tracking-[0.08em] text-paper">
                  {group.title}
                </h3>
                <ul className="mt-4 divide-y divide-line border-t border-line">
                  {group.items.map((item, index) => (
                    <li
                      key={item}
                      className="flex items-baseline justify-between gap-4 py-3"
                    >
                      <span className="text-[15px] text-paper/85">{item}</span>
                      <span
                        aria-hidden="true"
                        className="font-mono text-xs text-titanium"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
