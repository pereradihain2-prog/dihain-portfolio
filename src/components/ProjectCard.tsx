/**
 * ProjectCard — a classic polaroid: even white frame, near-square
 * photo, thick bottom chin holding the caption ("Title …… /Category").
 * The whole polaroid links to /project/<slug>.
 * Hover: photo zooms, a "+" button fades in, the card lifts.
 */
import { Link } from "react-router-dom";
import type { Project } from "@/content/site";
import { cn } from "@/lib/cn";

interface ProjectCardProps {
  project: Project;
  className?: string;
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <Link
      to={`/project/${project.slug}`}
      className={cn(
        "group block rounded-[3px] bg-white p-4 shadow-[0_10px_36px_rgb(0_0_0_/_0.13)] transition-all duration-500",
        "hover:-translate-y-2 hover:shadow-[0_28px_56px_rgb(0_0_0_/_0.18)]",
        className,
      )}
    >
      {/* --- the photo (near-square, like a real polaroid) -------- */}
      <div className="relative aspect-square overflow-hidden bg-neutral-200">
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
              background: `linear-gradient(135deg, ${project.tint[0]} 0%, ${project.tint[1]}55 100%)`,
            }}
          >
            <span
              aria-hidden
              className="select-none font-display text-[clamp(2.4rem,4.5vw,3.8rem)] uppercase leading-none opacity-25"
              style={{ color: project.tint[1] }}
            >
              {project.title.split(" ")[0]}
            </span>
            <span className="absolute bottom-3 left-3 rounded-full bg-black/30 px-2.5 py-1 font-mono text-[10px] tracking-widest text-white/80 backdrop-blur">
              SCREENSHOT COMING SOON
            </span>
          </div>
        )}

        {/* hover "+" button */}
        <span
          aria-hidden
          className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 scale-75 items-center justify-center rounded-full bg-white/85 font-heading text-2xl font-medium text-neutral-900 opacity-0 backdrop-blur transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
        >
          +
        </span>
      </div>

      {/* --- the thick polaroid chin with the caption -------------- */}
      <div className="flex items-center justify-between px-1 pb-2 pt-5">
        <span className="font-heading text-sm font-semibold text-neutral-900">
          {project.title}
        </span>
        <span className="font-mono text-[11px] tracking-wide text-neutral-500">
          /{project.category}
        </span>
      </div>
    </Link>
  );
}
