/**
 * ProjectPage — the detail page every project card opens
 * (/project/<slug>). Content comes from the project's `overview`,
 * `features`, and meta fields in src/content/site.ts.
 * Everything staggers in on load; sections reveal on scroll.
 */
import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { motion } from "motion/react";
import { projects, projectPage } from "@/content/site";
import { fadeUp, staggerParent } from "@/lib/motion";
import { Reveal } from "@/components/ui/Reveal";
import { PendingLink } from "@/components/ui/PendingLink";
import { Button } from "@/components/ui/Button";

export default function ProjectPage() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  // start each project page at the top (Lenis-aware)
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number, o?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [slug]);

  if (!project) return <Navigate to="/" replace />;

  return (
    <motion.main
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.45 }}
      className="mx-auto max-w-5xl px-6 pb-28 pt-32"
    >
      {/* intro block staggers in on load */}
      <motion.div variants={staggerParent(0.1)} initial="hidden" animate="show">
        <motion.div variants={fadeUp}>
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.25em] text-muted transition-colors hover:text-accent"
          >
            <span aria-hidden>←</span> {projectPage.back.toUpperCase()}
          </Link>
        </motion.div>

        <motion.p variants={fadeUp} className="mt-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 font-mono text-[11px] tracking-[0.2em] text-neutral-600">
            <span aria-hidden className="text-accent">✳</span>
            {project.meta.toUpperCase()}
          </span>
        </motion.p>

        <motion.h1
          variants={fadeUp}
          className="mt-6 font-display text-[clamp(2.8rem,8vw,7rem)] leading-[0.95] text-ink"
        >
          {project.title}
        </motion.h1>

        {/* meta row */}
        <motion.dl
          variants={fadeUp}
          className="mt-10 grid grid-cols-2 gap-6 border-y border-line py-6 md:grid-cols-4"
        >
          {(
            [
              [projectPage.metaLabels.year, project.year],
              [projectPage.metaLabels.role, project.role],
              [projectPage.metaLabels.category, project.category],
              [projectPage.metaLabels.status, project.status],
            ] as const
          ).map(([label, value]) => (
            <div key={label}>
              <dt className="font-mono text-[10px] tracking-[0.25em] text-accent">
                {label.toUpperCase()}
              </dt>
              <dd className="mt-2 font-heading text-sm font-semibold text-ink">
                {value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      {/* hero image / plate */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.35, duration: 0.8 }}
        className="mt-12 overflow-hidden rounded-2xl bg-white p-3 shadow-[0_2px_16px_rgb(0_0_0_/_0.06)]"
      >
        <div className="relative aspect-[16/9] overflow-hidden rounded-xl">
          {project.image ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              className="h-full w-full object-cover"
            />
          ) : (
            <div
              aria-label={project.imageAlt}
              className="flex h-full w-full items-center justify-center"
              style={{
                background: `linear-gradient(135deg, ${project.tint[0]} 0%, ${project.tint[1]}55 100%)`,
              }}
            >
              <span
                aria-hidden
                className="select-none font-display text-[clamp(3rem,8vw,6rem)] uppercase leading-none opacity-25"
                style={{ color: project.tint[1] }}
              >
                {project.title.split(" ")[0]}
              </span>
              <span className="absolute bottom-4 left-4 rounded-full bg-black/30 px-2.5 py-1 font-mono text-[10px] tracking-widest text-white/80 backdrop-blur">
                SCREENSHOT COMING SOON
              </span>
            </div>
          )}
        </div>
      </motion.div>

      {/* overview + facts */}
      <div className="mt-16 grid gap-12 md:grid-cols-[1.5fr_1fr] md:gap-16">
        <div>
          <Reveal>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-ink">
              {projectPage.overviewTitle}
            </h2>
          </Reveal>
          {project.overview.map((paragraph, i) => (
            <Reveal key={i} delay={0.08 * i}>
              <p className="mt-5 leading-relaxed text-muted">{paragraph}</p>
            </Reveal>
          ))}

          {project.nextMilestone && (
            <Reveal delay={0.2}>
              <div className="mt-8 rounded-2xl border-l-2 border-accent bg-white p-6 shadow-[0_2px_16px_rgb(0_0_0_/_0.05)]">
                <p className="font-mono text-[10px] tracking-[0.25em] text-accent">
                  {projectPage.milestoneTitle.toUpperCase()}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink">
                  {project.nextMilestone}
                </p>
              </div>
            </Reveal>
          )}
        </div>

        <div className="flex flex-col gap-6">
          <Reveal delay={0.1}>
            <div className="rounded-2xl bg-white p-6 shadow-[0_2px_16px_rgb(0_0_0_/_0.05)]">
              <h3 className="font-mono text-[10px] tracking-[0.25em] text-accent">
                {projectPage.featuresTitle.toUpperCase()}
              </h3>
              <ul className="mt-4 space-y-3">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex gap-2.5 border-b border-line pb-3 text-sm leading-snug text-ink last:border-0 last:pb-0"
                  >
                    <span aria-hidden className="text-accent">✳</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="rounded-2xl bg-white p-6 shadow-[0_2px_16px_rgb(0_0_0_/_0.05)]">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] tracking-wide text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex flex-col gap-3">
                <PendingLink href={project.links.live}>
                  {projectPage.liveLabel}
                </PendingLink>
                {"github" in project.links && (
                  <PendingLink href={project.links.github ?? null}>
                    {projectPage.githubLabel}
                  </PendingLink>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* next project */}
      <Reveal delay={0.1}>
        <div className="mt-24 border-t border-line pt-10">
          <p className="font-mono text-[10px] tracking-[0.25em] text-muted">
            {projectPage.nextLabel.toUpperCase()}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-6">
            <Link
              to={`/project/${next.slug}`}
              className="group font-heading text-3xl font-bold tracking-tight text-ink transition-colors hover:text-accent md:text-5xl"
            >
              {next.title}
              <span
                aria-hidden
                className="ml-3 inline-block transition-transform duration-300 group-hover:translate-x-2"
              >
                →
              </span>
            </Link>
            <Button to="/contact" variant="ghost">
              Let's talk
            </Button>
          </div>
        </div>
      </Reveal>
    </motion.main>
  );
}
