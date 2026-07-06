/**
 * ProjectCard — one project on the Work shelf.
 * If the project has no screenshot yet (image: null), it renders a
 * styled gradient plate using the project's `tint` colors instead.
 */
import type { Project } from "@/content/site";
import { PendingLink } from "@/components/ui/PendingLink";
import { cn } from "@/lib/cn";

interface ProjectCardProps {
  project: Project;
  className?: string;
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <article
      className={cn(
        "glass group flex h-full flex-col overflow-hidden rounded-3xl transition-all duration-500",
        "hover:border-accent/40 hover:shadow-[0_0_48px_rgb(255_90_31_/_0.12)]",
        className,
      )}
    >
      {/* --- image / placeholder plate --------------------------- */}
      <div className="relative aspect-[16/10] shrink-0 overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div
            aria-label={project.imageAlt}
            className="flex h-full w-full items-center justify-center transition-transform duration-700 group-hover:scale-105"
            style={{
              background: `linear-gradient(135deg, ${project.tint[0]} 0%, ${project.tint[1]}33 100%)`,
            }}
          >
            <span
              aria-hidden
              className="select-none font-display text-[clamp(3rem,6vw,5rem)] uppercase leading-none opacity-20"
              style={{ color: project.tint[1] }}
            >
              {project.title.split(" ")[0]}
            </span>
            <span className="absolute bottom-4 left-4 rounded-full border border-line px-2.5 py-1 font-mono text-[10px] tracking-widest text-muted">
              SCREENSHOT COMING SOON
            </span>
          </div>
        )}

        {project.featured && (
          <span className="absolute right-4 top-4 rounded-full bg-accent px-3 py-1 font-mono text-[10px] font-medium tracking-widest text-bg">
            FEATURED
          </span>
        )}

        {/* hover cue */}
        <span className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-bg/70 px-3 py-1.5 font-mono text-[10px] tracking-widest text-ink opacity-0 backdrop-blur transition-all duration-300 group-hover:opacity-100">
          VIEW PROJECT <span aria-hidden className="text-accent">→</span>
        </span>
      </div>

      {/* --- copy ------------------------------------------------- */}
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <p className="font-mono text-[11px] tracking-[0.2em] text-accent">
          {project.meta.toUpperCase()}
        </p>
        <h3 className="mt-2 font-heading text-2xl font-bold tracking-tight text-ink">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>

        {project.nextMilestone && (
          <p className="mt-3 text-sm leading-relaxed text-muted">
            <span className="font-mono text-[10px] tracking-widest text-accent-soft">
              NEXT MILESTONE:{" "}
            </span>
            {project.nextMilestone}
          </p>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] tracking-wide text-muted transition-colors duration-300 group-hover:border-accent/30"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center gap-6 pt-5">
          <PendingLink href={project.links.live}>Live site</PendingLink>
          {"github" in project.links && (
            <PendingLink href={project.links.github ?? null}>GitHub</PendingLink>
          )}
        </div>
      </div>
    </article>
  );
}
