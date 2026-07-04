import { contact } from "@/content/site";
import Container from "@/components/ui/Container";
import SectionLabel from "@/components/ui/SectionLabel";
import RacingLine from "@/components/ui/RacingLine";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/ContactForm";
import Icon from "@/components/ui/Icon";

const rowClasses =
  "flex min-h-[44px] items-center gap-3 py-3 text-base font-medium";

/** Contact — dark card with Formspree form + one-click direct links. */
export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-canvas py-section-sm md:py-section"
    >
      <Container>
        <div className="rounded-card-lg border border-line bg-carbon p-8 md:p-14">
          <Reveal>
            <SectionLabel number={contact.eyebrow.number} label={contact.eyebrow.label} />
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="contact-heading"
              className="mt-4 max-w-3xl font-display text-[clamp(2.2rem,5.5vw,4rem)] leading-tight text-paper"
            >
              {contact.headline}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 max-w-xl text-[19px] font-medium leading-relaxed text-paper/75">
              {contact.sub}
            </p>
          </Reveal>
          <RacingLine className="mt-8" />

          <div className="mt-12 grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
            <Reveal>
              <ContactForm />
            </Reveal>

            <Reveal delay={0.08}>
              <h3 className="font-mono text-[13px] uppercase tracking-[0.08em] text-titanium">
                Direct links
              </h3>
              <ul className="mt-2 divide-y divide-line">
                {contact.directLinks.map((link) => (
                  <li key={link.label}>
                    {link.href ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${rowClasses} text-paper transition-colors duration-300 ease-engine hover:text-racing-hi`}
                      >
                        <Icon name={link.icon} />
                        {link.label}
                      </a>
                    ) : (
                      <span
                        role="link"
                        aria-disabled="true"
                        title="Coming soon"
                        className={`${rowClasses} cursor-not-allowed text-titanium opacity-60`}
                      >
                        <Icon name={link.icon} />
                        {link.label}
                        <span className="ml-auto font-mono text-xs uppercase tracking-[0.08em]">
                          Soon
                        </span>
                      </span>
                    )}
                  </li>
                ))}
                <li>
                  <a
                    href={contact.agency.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${rowClasses} text-paper transition-colors duration-300 ease-engine hover:text-racing-hi`}
                  >
                    <span aria-hidden="true" className="inline-flex w-5 justify-center">
                      ↗
                    </span>
                    {contact.agency.label}
                  </a>
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
