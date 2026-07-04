import { projects, projectsSection } from "@/content/site";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import RacingLine from "@/components/ui/RacingLine";
import Reveal from "@/components/ui/Reveal";
import ProjectCard from "@/components/ProjectCard";

/**
 * Projects — dark full-bleed section. Featured projects render as
 * wide cinematic cards, the rest in a 2-col grid (1-col mobile).
 * Cards come straight from `projects` in site.ts: adding an object
 * there adds a card here with zero other edits.
 */
export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="bg-carbon py-section-sm md:py-section"
    >
      <Container>
        <Reveal>
          <SectionLabel
            number={projectsSection.eyebrow.number}
            label={projectsSection.eyebrow.label}
          />
        </Reveal>
        <Reveal delay={0.05}>
          <h2
            id="projects-heading"
            className="mt-4 max-w-3xl font-display text-[clamp(2.2rem,5.5vw,4rem)] leading-tight text-paper"
          >
            {projectsSection.headline}
          </h2>
        </Reveal>
        <RacingLine className="mt-8" />

        <div className="mt-14 flex flex-col gap-8">
          {featured.map((project) => (
            <Reveal key={project.slug}>
              <ProjectCard project={project} />
            </Reveal>
          ))}

          <div className="grid gap-8 md:grid-cols-2">
            {rest.map((project, i) => (
              <Reveal key={project.slug} delay={0.06 * i}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
