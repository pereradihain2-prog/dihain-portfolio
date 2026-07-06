/**
 * Work — "MY PROJECTS." A staggered polaroid grid (like the
 * Portfoliob template) on the light background. Every card links
 * to its own animated project page.
 */
import { projects, workSection } from "@/content/site";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";

export function Work() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-28 md:py-36">
      {/* heading, template style: pill badge + two-tone headline */}
      <Reveal>
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 font-mono text-[11px] tracking-[0.2em] text-neutral-600">
          <span aria-hidden className="text-accent">✳</span>
          {workSection.badge.toUpperCase()}
        </span>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="mt-6 font-heading text-6xl font-bold tracking-tight md:text-8xl">
          <span className="block text-ink">{workSection.headlineTop}</span>
          <span className="block text-ink/30">{workSection.headlineBottom}</span>
        </h2>
      </Reveal>
      <Reveal delay={0.18}>
        <p className="mt-6 font-mono text-[11px] tracking-[0.25em] text-muted">
          {workSection.hint.toUpperCase()}
        </p>
      </Reveal>

      {/* staggered grid: featured big on the left, others offset right */}
      <div className="mt-16 grid gap-8 md:grid-cols-12 md:gap-10">
        {featured.map((project) => (
          <Reveal key={project.slug} className="md:col-span-7">
            <ProjectCard project={project} />
          </Reveal>
        ))}

        <div className="flex flex-col gap-8 md:col-span-5 md:mt-24 md:gap-10">
          {rest.map((project, i) => (
            <Reveal key={project.slug} delay={0.1 + i * 0.1}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
