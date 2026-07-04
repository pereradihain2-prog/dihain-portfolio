"use client";

import { useState } from "react";
import { contact } from "@/content/site";
import Button from "@/components/ui/Button";
import LazyLottie from "@/components/ui/LazyLottie";

type Status = "idle" | "sending" | "success" | "fail";
type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;

const inputClasses =
  "w-full rounded-input border border-line bg-surface-2 px-4 py-3 text-base text-paper " +
  "placeholder:text-titanium focus:border-racing focus-visible:ring-0 disabled:opacity-45";

const labelClasses =
  "mb-2 block font-mono text-xs uppercase tracking-[0.08em] text-titanium";

/** Formspree contact form with inline validation and Lottie success state. */
export default function ContactForm() {
  const { form } = contact;
  const pending = form.endpoint === null; // ⚠️ endpoint not set yet → disabled state
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;

    const data = new FormData(e.currentTarget);
    const next: FieldErrors = {};
    if (!String(data.get("name") ?? "").trim()) next.name = form.fields.name.error;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.get("email") ?? "")))
      next.email = form.fields.email.error;
    if (!String(data.get("message") ?? "").trim())
      next.message = form.fields.message.error;
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("sending");
    try {
      const res = await fetch(form.endpoint as string, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      setStatus(res.ok ? "success" : "fail");
    } catch {
      setStatus("fail");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 py-6">
        {/* Lottie #3 of 3: success check — reduced motion shows it fully drawn */}
        <LazyLottie src="/lottie/check.json" restFrame="last" className="h-20 w-20" />
        <p className="text-xl font-medium text-paper">{form.successMessage}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      {pending && (
        <p className="mb-6 inline-block rounded-full border border-dashed border-line px-4 py-2 font-mono text-xs uppercase tracking-[0.08em] text-titanium">
          {form.pendingNote}
        </p>
      )}

      {(["name", "email"] as const).map((field) => (
        <div key={field} className="mb-5">
          <label htmlFor={field} className={labelClasses}>
            {form.fields[field].label}
          </label>
          <input
            id={field}
            name={field}
            type={field === "email" ? "email" : "text"}
            autoComplete={field}
            disabled={pending}
            aria-invalid={Boolean(errors[field])}
            aria-describedby={errors[field] ? `${field}-error` : undefined}
            className={inputClasses}
          />
          {errors[field] && (
            <p id={`${field}-error`} className="mt-2 text-sm text-racing-hi">
              {errors[field]}
            </p>
          )}
        </div>
      ))}

      <div className="mb-6">
        <label htmlFor="message" className={labelClasses}>
          {form.fields.message.label}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          disabled={pending}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={inputClasses}
        />
        {errors.message && (
          <p id="message-error" className="mt-2 text-sm text-racing-hi">
            {errors.message}
          </p>
        )}
      </div>

      <Button type="submit" disabled={pending || status === "sending"}>
        {status === "sending" ? "Sending…" : form.submitLabel}
      </Button>

      <p role="alert" className="mt-4 text-sm text-racing-hi">
        {status === "fail" ? form.failMessage : ""}
      </p>
    </form>
  );
}
