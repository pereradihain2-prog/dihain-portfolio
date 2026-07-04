"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import type { Project } from "@/content/site";
import MediaPlate from "@/components/ui/MediaPlate";
import ProjectTags from "@/components/ProjectTags";
import ProjectLinks from "@/components/ProjectLinks";
import { cn } from "@/lib/cn";

const MAX_TILT = 3;

/**
 * Project card with "suspension" hover: lifts 4px and tilts ≤3°
 * toward the cursor with a tight springy settle — desktop pointers
 * only, disabled on touch and under reduced motion.
 * `featured` renders the wide cinematic two-column variant.
 */
export default function ProjectCard({ project }: { project: Project }) {
  const reduced = useReducedMotion();
  const [tiltEnabled, setTiltEnabled] = useState(false);

  useEffect(() => {
    setTiltEnabled(
      !reduced && window.matchMedia("(hover: hover) and (pointer: fine)").matches
    );
  }, [reduced]);

  const rotateX = useSpring(useMotionValue(0), { stiffness: 300, damping: 24 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 300, damping: 24 });

  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!tiltEnabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const py = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    rotateX.set(-py * MAX_TILT);
    rotateY.set(px * MAX_TILT);
  };

  const onMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.article
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      whileHover={tiltEnabled ? { y: -4 } : undefined}
      style={tiltEnabled ? { rotateX, rotateY, transformPerspective: 900 } : undefined}
      className={cn(
        "rounded-card border border-line bg-surface p-6 transition-colors duration-300 ease-engine hover:border-racing/40 md:p-8",
        project.featured && "md:grid md:grid-cols-2 md:items-center md:gap-10"
      )}
    >
      <MediaPlate
        src={project.image}
        alt={project.imageAlt}
        pendingLabel="Screenshot coming soon"
        className={cn("aspect-video", !project.featured && "mb-6")}
        sizes={
          project.featured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"
        }
      />

      <div className={cn(project.featured && "mt-6 md:mt-0")}>
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-titanium">
          {project.meta}
        </p>
        <h3
          className={cn(
            "mt-3 font-display leading-tight text-paper",
            project.featured ? "text-3xl md:text-4xl" : "text-2xl"
          )}
        >
          {project.title}
        </h3>
        <p className="mt-4 text-base leading-relaxed text-paper/75">
          {project.description}
        </p>

        {project.nextMilestone && (
          <p className="mt-4 text-sm leading-relaxed text-paper/75">
            <span className="font-mono text-xs uppercase tracking-[0.08em] text-racing-hi">
              Next milestone:
            </span>{" "}
            {project.nextMilestone}
          </p>
        )}

        <div className="mt-6">
          <ProjectTags tags={project.tags} />
        </div>
        <div className="mt-6">
          <ProjectLinks links={project.links} />
        </div>
      </div>
    </motion.article>
  );
}
