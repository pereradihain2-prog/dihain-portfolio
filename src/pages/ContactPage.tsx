/**
 * ContactPage (/contact) — styled after the Portfoliob contact page:
 *   1. giant "CONTACT ME" headline + ©2026 / scroll note
 *   2. "Ready to start?" → GET IN TOUCH + email button,
 *      with two gray info cards on the right
 *   3. dark SEND A MESSAGE form panel
 * While no form endpoint is set in site.ts, submitting opens the
 * visitor's email app with the message pre-filled.
 */
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import type { FormEvent } from "react";
import { contact, contactPage } from "@/content/site";
import { fadeUp, staggerParent } from "@/lib/motion";
import { Reveal } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/Magnetic";

const inputClasses =
  "w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3.5 text-sm text-white placeholder:text-white/30 outline-none transition-colors duration-300 focus:border-accent";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="flex items-center gap-1.5 font-mono text-[11px] tracking-[0.2em] text-white/60">
        <span aria-hidden className="text-accent">✳</span>
        {label.toUpperCase()}
      </span>
      <div className="mt-3">{children}</div>
    </label>
  );
}

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number, o?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, []);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = `${data.get("firstName")} ${data.get("lastName")}`.trim();
    const subject = `Portfolio contact — ${name}`;
    const body = `${data.get("message")}\n\n— ${name} (${data.get("email")})`;
    // no endpoint configured → hand off to the visitor's email app
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <motion.main
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.45 }}
      className="mx-auto max-w-6xl px-6 pb-28 pt-32"
    >
      {/* 1 — giant headline */}
      <motion.div variants={staggerParent(0.1)} initial="hidden" animate="show">
        <motion.p
          variants={fadeUp}
          className="font-mono text-xs tracking-[0.25em] text-muted"
        >
          {contactPage.brand}
        </motion.p>

        <div className="flex flex-wrap items-end justify-between gap-6">
          <motion.h1
            variants={fadeUp}
            className="mt-4 font-display text-[clamp(3.4rem,11.5vw,11rem)] leading-[0.95] text-ink"
          >
            {contactPage.title}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="pb-4 font-mono text-xs tracking-[0.15em] text-muted"
          >
            <span className="font-semibold text-ink">{contactPage.stamp}</span>{" "}
            {contactPage.scrollNote}
          </motion.p>
        </div>
      </motion.div>

      {/* 2 — get in touch + info cards */}
      <div className="mt-24 grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 font-mono text-[11px] tracking-[0.2em] text-neutral-600">
              <span aria-hidden className="text-accent">✳</span>
              {contactPage.readyPill.toUpperCase()}
            </span>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="mt-6 font-heading text-5xl font-bold uppercase leading-[1.05] tracking-tight text-ink md:text-6xl">
              {contactPage.heading.split("\n").map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
          </Reveal>

          <Reveal delay={0.18}>
            <Magnetic className="mt-10">
              <a
                href={`mailto:${contact.email}`}
                className="group inline-flex items-center gap-8 border border-line bg-white py-3 pl-5 pr-3 font-heading text-sm font-semibold tracking-wide text-ink transition-all duration-300 hover:border-accent/50 hover:shadow-[0_8px_28px_rgb(0_0_0_/_0.08)]"
              >
                {contactPage.ctaLabel.toUpperCase()}
                <span className="flex h-9 w-9 items-center justify-center bg-accent text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>
            </Magnetic>
          </Reveal>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {contactPage.infoCards.map((card, i) => (
            <Reveal key={card.label} delay={0.1 + i * 0.1}>
              <div className="flex h-56 flex-col justify-between rounded-xl bg-neutral-200/60 p-6">
                <p className="font-mono text-xs text-muted">{card.label}</p>
                <p className="font-heading text-base font-bold uppercase leading-snug text-ink">
                  {card.value.split("\n").map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* 3 — dark form panel */}
      <Reveal delay={0.1}>
        <div className="mt-24 rounded-3xl bg-[#101014] px-6 py-12 md:px-16 md:py-16">
          <h2 className="text-center font-display text-4xl uppercase text-white md:text-5xl">
            {contactPage.form.heading}
          </h2>

          {sent ? (
            <p className="mt-12 text-center font-heading text-lg font-semibold text-white">
              {contactPage.form.successMessage}
            </p>
          ) : (
            <form onSubmit={onSubmit} className="mx-auto mt-12 max-w-3xl space-y-8">
              <div className="grid gap-8 md:grid-cols-2">
                <Field label={contactPage.form.fields.firstName.label}>
                  <input
                    name="firstName"
                    required
                    placeholder={contactPage.form.fields.firstName.placeholder}
                    className={inputClasses}
                  />
                </Field>
                <Field label={contactPage.form.fields.lastName.label}>
                  <input
                    name="lastName"
                    placeholder={contactPage.form.fields.lastName.placeholder}
                    className={inputClasses}
                  />
                </Field>
              </div>

              <Field label={contactPage.form.fields.email.label}>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder={contactPage.form.fields.email.placeholder}
                  className={inputClasses}
                />
              </Field>

              <Field label={contactPage.form.fields.message.label}>
                <textarea
                  name="message"
                  required
                  rows={6}
                  placeholder={contactPage.form.fields.message.placeholder}
                  className={`${inputClasses} resize-y`}
                />
              </Field>

              <div className="flex flex-col items-center gap-4 pt-2">
                <button
                  type="submit"
                  className="w-full rounded-full bg-accent py-4 font-heading text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_36px_rgb(255_90_31_/_0.4)]"
                >
                  {contactPage.form.submitLabel}
                </button>
                <p className="font-mono text-[11px] tracking-wide text-white/40">
                  {contactPage.form.note}
                </p>
              </div>
            </form>
          )}
        </div>
      </Reveal>

      {/* closing line */}
      <Reveal delay={0.1}>
        <div className="mx-auto mt-24 max-w-2xl text-center">
          <p className="text-lg leading-relaxed text-muted">{contactPage.focus}</p>
          <a
            href={`mailto:${contact.email}`}
            className="mt-6 inline-block font-heading text-2xl font-bold text-ink underline-offset-8 transition-colors hover:text-accent hover:underline md:text-3xl"
          >
            {contact.email}
          </a>
        </div>
      </Reveal>
    </motion.main>
  );
}
