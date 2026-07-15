/**
 * Contact — the closing invitation on the home page, in the same
 * light template language as every other section: pulsing
 * availability line, giant two-tone headline, the CTAs, and a
 * direct-email line. Every button leads to /contact.
 */
import { contact } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-28 md:py-36">
      {/* live-availability line */}
      <Reveal>
        <p className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.25em] text-muted">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          {contact.availability.toUpperCase()}
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <h2 className="mt-6 font-heading text-6xl font-bold tracking-tight md:text-8xl">
          <span className="block text-ink">{contact.headlineTop}</span>
          <span className="block text-ink/30">{contact.headlineBottom}</span>
        </h2>
      </Reveal>

      <Reveal delay={0.18}>
        <p className="mt-8 max-w-md text-base leading-relaxed text-muted md:text-lg">
          {contact.body}
        </p>
      </Reveal>

      <Reveal delay={0.26}>
        <div className="mt-12 flex flex-wrap items-center gap-5">
          <Button to="/contact">Let's talk</Button>
          <Button href={contact.linkedin.href} variant="ghost">
            {contact.linkedin.label}
          </Button>
        </div>
      </Reveal>

      {/* direct-email line for people who skip the form */}
      <Reveal delay={0.34}>
        <a
          href={`mailto:${contact.email}`}
          className="group mt-10 inline-flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] tracking-[0.15em] text-muted transition-colors hover:text-ink"
        >
          {contact.emailDirect.toUpperCase()}
          <span className="text-ink transition-colors group-hover:text-accent">
            {contact.email}
          </span>
          <span
            aria-hidden
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          >
            ↗
          </span>
        </a>
      </Reveal>
    </section>
  );
}
