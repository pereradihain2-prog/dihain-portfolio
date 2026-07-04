import { about } from "@/content/site";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import RacingLine from "@/components/ui/RacingLine";
import Reveal from "@/components/ui/Reveal";
import MediaPlate from "@/components/ui/MediaPlate";
import LazyLottie from "@/components/ui/LazyLottie";

/** About — editorial headline, honest story blocks, ambition card. */
export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-canvas py-section-sm md:py-section"
    >
      <Container>
        <Reveal>
          <SectionLabel number={about.eyebrow.number} label={about.eyebrow.label} />
        </Reveal>
        <Reveal delay={0.05}>
          <h2
            id="about-heading"
            className="mt-4 max-w-3xl font-display text-[clamp(2.2rem,5.5vw,4rem)] leading-tight text-paper"
          >
            {about.headline}
          </h2>
        </Reveal>
        <RacingLine className="mt-8" />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <Reveal className="flex items-start gap-4">
              {/* Lottie #1 of 3: waving hand, plays once on scroll-in */}
              <LazyLottie src="/lottie/wave.json" className="mt-1 h-12 w-12 shrink-0" />
              <p className="text-[19px] font-medium leading-relaxed text-paper">
                {about.lede}
              </p>
            </Reveal>

            {about.blocks.map((block, i) => (
              <Reveal key={block.slice(0, 24)} delay={0.08 * (i + 1)}>
                <p className="mt-8 max-w-2xl text-base leading-relaxed text-paper/75">
                  {block}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="flex flex-col gap-8">
            <Reveal delay={0.1}>
              <MediaPlate
                src={about.photo}
                alt={about.photoAlt}
                pendingLabel="Photo — coming soon"
                className="aspect-[4/5] max-w-sm"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
            </Reveal>
            <Reveal delay={0.18}>
              <div className="rounded-card border border-line bg-surface p-6">
                <p className="text-base leading-relaxed text-paper/75">
                  <strong className="font-semibold text-paper">
                    {about.headedCard.title}
                  </strong>{" "}
                  {about.headedCard.body}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
