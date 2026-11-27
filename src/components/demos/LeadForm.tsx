"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { FormContent } from "@/content/types";
import type { AppLocale } from "@/i18n/routing";
import { contactEmail } from "@/lib/site";
import { cn } from "@/lib/utils";

interface Props {
  locale: AppLocale;
  content: FormContent;
  source: "contact" | "early-access" | "pricing";
  heading?: string;
}

type Status = "idle" | "submitting" | "success" | "error";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LeadForm({ locale, content, source, heading }: Props) {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const successRef = useRef<HTMLDivElement>(null);

  // The form is replaced by the confirmation: move focus so keyboard / screen-reader users are not dropped on <body>.
  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const values = {
      name: String(fd.get("name") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      company: String(fd.get("company") ?? "").trim(),
      country: String(fd.get("country") ?? ""),
      businessType: String(fd.get("businessType") ?? ""),
      message: String(fd.get("message") ?? "").trim(),
      consent: fd.get("consent") === "on",
      website: String(fd.get("website") ?? ""),
      locale,
      source,
    };
    const nextErrors: Record<string, string> = {};
    if (!values.name) nextErrors.name = content.required;
    if (!values.email) nextErrors.email = content.required;
    else if (!emailPattern.test(values.email)) nextErrors.email = content.invalidEmail;
    if (!values.country) nextErrors.country = content.required;
    if (!values.businessType) nextErrors.businessType = content.required;
    if (!values.consent) nextErrors.consent = content.required;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="rounded-3xl bg-mint-50 p-8 text-center ring-1 ring-mint-300">
        <CheckCircle2 className="mx-auto h-10 w-10 text-forest-700" aria-hidden="true" />
        <h3 className="mt-4 text-xl font-bold text-forest-900">{content.successTitle}</h3>
        <p className="mt-2 text-ink-500">{content.successText}</p>
      </div>
    );
  }

  const field = (name: string) =>
    cn(
      "mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-ink-400 focus:border-forest-600 focus:outline-none focus:ring-2 focus:ring-forest-600/30",
      errors[name] ? "border-coral" : "border-ink-100",
    );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4" aria-labelledby={heading ? `${id}-heading` : undefined}>
      {heading ? (
        <h2 id={`${id}-heading`} className="text-xl font-bold text-forest-900">
          {heading}
        </h2>
      ) : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="text-sm font-medium text-ink-900">
            {content.name}
          </label>
          <input id={`${id}-name`} name="name" autoComplete="name" required className={field("name")} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? `${id}-name-err` : undefined} />
          {errors.name ? (
            <p id={`${id}-name-err`} className="mt-1 text-xs text-coral-600">
              {errors.name}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="text-sm font-medium text-ink-900">
            {content.email}
          </label>
          <input id={`${id}-email`} name="email" type="email" autoComplete="email" inputMode="email" dir="ltr" required className={cn(field("email"), "text-start")} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? `${id}-email-err` : undefined} />
          {errors.email ? (
            <p id={`${id}-email-err`} className="mt-1 text-xs text-coral-600">
              {errors.email}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor={`${id}-company`} className="text-sm font-medium text-ink-900">
            {content.company}
          </label>
          <input id={`${id}-company`} name="company" autoComplete="organization" className={field("company")} />
        </div>
        <div>
          <label htmlFor={`${id}-country`} className="text-sm font-medium text-ink-900">
            {content.country}
          </label>
          <select id={`${id}-country`} name="country" required defaultValue="" className={field("country")} aria-invalid={Boolean(errors.country)} aria-describedby={errors.country ? `${id}-country-err` : undefined}>
            <option value="" disabled>
              {content.countryPlaceholder}
            </option>
            {content.countries.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name}
              </option>
            ))}
          </select>
          {errors.country ? (
            <p id={`${id}-country-err`} className="mt-1 text-xs text-coral-600">
              {errors.country}
            </p>
          ) : null}
        </div>
      </div>
      <fieldset>
        <legend className="text-sm font-medium text-ink-900">{content.businessType}</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {content.businessTypes.map((bt) => (
            <label key={bt.value} className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-ink-100 bg-white px-3.5 py-2.5 text-sm text-ink-700 has-[:checked]:border-forest-600 has-[:checked]:bg-mint-50">
              <input
                type="radio"
                name="businessType"
                value={bt.value}
                className="h-4 w-4 accent-forest-900"
                aria-invalid={Boolean(errors.businessType)}
                aria-describedby={errors.businessType ? `${id}-businessType-err` : undefined}
              />
              {bt.label}
            </label>
          ))}
        </div>
        {errors.businessType ? (
          <p id={`${id}-businessType-err`} className="mt-1 text-xs text-coral-600">
            {errors.businessType}
          </p>
        ) : null}
      </fieldset>
      <div>
        <label htmlFor={`${id}-message`} className="text-sm font-medium text-ink-900">
          {content.message}
        </label>
        <textarea id={`${id}-message`} name="message" rows={4} placeholder={content.messagePlaceholder} className={field("message")} maxLength={2000} />
      </div>
      {/* Honeypot: hidden from users, filled only by bots. */}
      <div className="absolute -start-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor={`${id}-website`}>{content.honeypot}</label>
        <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="flex items-start gap-2.5 text-sm text-ink-700">
        <input
          type="checkbox"
          name="consent"
          className="mt-0.5 h-4 w-4 accent-forest-900"
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={errors.consent ? `${id}-consent-err` : undefined}
        />
        <span>
          {content.consent}{" "}
          <Link href="/legal/privacy" className="font-medium text-forest-700 underline decoration-mint-400 underline-offset-4">
            {locale === "ar" ? "سياسة الخصوصية" : "Privacy Policy"}
          </Link>
        </span>
      </label>
      {errors.consent ? (
        <p id={`${id}-consent-err`} className="-mt-2 text-xs text-coral-600">
          {errors.consent}
        </p>
      ) : null}
      {status === "error" ? (
        <div role="alert" className="flex items-start gap-2.5 rounded-xl bg-coral-100 px-4 py-3 text-sm text-coral-600">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            <strong className="font-semibold">{content.errorTitle}</strong>{" "}
            {contactEmail ? (
              <>
                {content.errorWithEmail}{" "}
                <a href={`mailto:${contactEmail}`} className="underline" dir="ltr">
                  {contactEmail}
                </a>
              </>
            ) : (
              content.errorText
            )}
          </span>
        </div>
      ) : null}
      <button type="submit" className="btn-primary w-full sm:w-auto" disabled={status === "submitting"}>
        {status === "submitting" ? content.submitting : content.submit}
      </button>
    </form>
  );
}
