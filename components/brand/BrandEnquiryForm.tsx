"use client";

import { useState } from "react";
import { track } from "@vercel/analytics";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Info, Mail, Phone } from "lucide-react";
import { TactileButton } from "@/components/ui/TactileButton";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { pagePath } from "@/lib/i18n/routes";
import { siteConfig, formatPhoneDisplay } from "@/lib/config/site";
import { validateContact, type ContactField } from "@/lib/validation/contact";

type ServiceOption = { id: string; name: string };

type Props = {
  locale: Locale;
  dict: Dictionary;
  serviceOptions: ServiceOption[];
  /** The 9 priority country names in this page's locale, shown in the country select. */
  countries: string[];
  receiverConfigured: boolean;
};

/**
 * Brand landing page enquiry form: exactly five visible data fields (name,
 * country select, WhatsApp number, service select, optional short message)
 * plus the consent the shared /api/contact mechanism requires. The contact
 * method is fixed to WhatsApp and the language to the page locale, so the
 * payload matches the site's privacy-first contact contract exactly.
 */
export function BrandEnquiryForm({
  locale,
  dict,
  serviceOptions,
  countries,
  receiverConfigured,
}: Props) {
  const f = dict.contact.form;
  const labels = dict.brandPage.formLabels;
  const [startedAt] = useState<number>(() => Date.now());
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [contactValue, setContactValue] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot

  const [errors, setErrors] = useState<ContactField[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "unavailable" | "error">("idle");
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);

  const hasError = (field: ContactField) => errors.includes(field);

  function buildMailtoUrl(data: {
    name: string;
    country: string;
    contactValue: string;
    service: string;
    message?: string;
  }) {
    if (!siteConfig.contact.email) return null;
    const serviceLabel = serviceOptions.find((s) => s.id === data.service)?.name ?? data.service;
    const subject = `HEALIX MEDICAL – ${serviceLabel}`;
    const body = [
      `Name: ${data.name}`,
      `Country: ${data.country}`,
      `Preferred language: ${locale}`,
      `Contact method: whatsapp`,
      `Contact value: ${data.contactValue}`,
      `Service: ${serviceLabel}`,
      ...(data.message ? [`Message: ${data.message}`] : []),
    ].join("\n");
    return `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const check = validateContact({
      name,
      country,
      language: locale,
      contactMethod: "whatsapp",
      contactValue,
      service,
      consent,
      message,
    });

    if (!check.ok) {
      setErrors(check.errors);
      setStatus("idle");
      return;
    }

    setErrors([]);

    if (!receiverConfigured) {
      track("contact_form_submit", { service: check.data.service, locale, via: "mailto" });
      const url = buildMailtoUrl(check.data);
      setMailtoHref(url);
      setStatus("unavailable");
      if (url) {
        window.location.href = url;
      }
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...check.data,
          website,
          startedAt,
        }),
      });
      if (res.status === 503) {
        track("contact_form_submit", { service: check.data.service, locale, via: "mailto" });
        const url = buildMailtoUrl(check.data);
        setMailtoHref(url);
        setStatus("unavailable");
        if (url) {
          window.location.href = url;
        }
      } else if (res.ok) {
        track("contact_form_submit", { service: check.data.service, locale, via: "form" });
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const inputClass = (invalid: boolean) =>
    `mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-navy transition-colors ${
      invalid ? "border-brand-red" : "border-line focus:border-action"
    }`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[1.75rem] border border-line-soft bg-white p-7 shadow-card sm:p-10"
    >
      <div className="mb-7 flex items-start gap-2.5 rounded-2xl border border-line-soft bg-mist-soft p-4 text-xs leading-relaxed text-slate-strong">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-action" aria-hidden="true" />
        <p>{f.noMedical}</p>
      </div>

      {errors.length > 0 && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-2.5 rounded-xl border border-brand-red/40 bg-brand-red/5 p-4 text-sm text-navy"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
          <p className="font-semibold">{f.errorSummary}</p>
        </div>
      )}

      {/* Honeypot field for automated bots */}
      <div className="sr-only" aria-hidden="true">
        <input
          id="brand-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="brand-name" className="block text-sm font-semibold text-navy">
            {f.name} <span className="text-brand-red">*</span>
          </label>
          <input
            id="brand-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={hasError("name")}
            aria-describedby={hasError("name") ? "brand-err-name" : undefined}
            className={inputClass(hasError("name"))}
          />
          {hasError("name") && (
            <p id="brand-err-name" className="mt-1.5 flex items-center gap-1 text-xs text-brand-red">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{f.errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="brand-country" className="block text-sm font-semibold text-navy">
            {f.country} <span className="text-brand-red">*</span>
          </label>
          <select
            id="brand-country"
            name="country"
            required
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            aria-invalid={hasError("country")}
            aria-describedby={hasError("country") ? "brand-err-country" : undefined}
            className={`${inputClass(hasError("country"))} bg-white`}
          >
            <option value="">{labels.countryPlaceholder}</option>
            {countries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
            <option value={labels.otherCountry}>{labels.otherCountry}</option>
          </select>
          {hasError("country") && (
            <p id="brand-err-country" className="mt-1.5 flex items-center gap-1 text-xs text-brand-red">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{f.errors.country}</span>
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="brand-whatsapp" className="block text-sm font-semibold text-navy">
            {labels.whatsappNumber} <span className="text-brand-red">*</span>
          </label>
          <input
            id="brand-whatsapp"
            name="contactValue"
            type="tel"
            dir="ltr"
            required
            autoComplete="tel"
            value={contactValue}
            onChange={(e) => setContactValue(e.target.value)}
            aria-invalid={hasError("contactValue")}
            aria-describedby="brand-hint-whatsapp"
            className={inputClass(hasError("contactValue"))}
          />
          <p id="brand-hint-whatsapp" className="mt-1 text-xs text-slate">
            {labels.whatsappHint}
          </p>
          {hasError("contactValue") && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-brand-red">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{f.errors.contactValue}</span>
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="brand-service" className="block text-sm font-semibold text-navy">
            {f.service} <span className="text-brand-red">*</span>
          </label>
          <select
            id="brand-service"
            name="service"
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
            aria-invalid={hasError("service")}
            aria-describedby={hasError("service") ? "brand-err-service" : undefined}
            className={`${inputClass(hasError("service"))} bg-white`}
          >
            <option value="">{f.servicePlaceholder}</option>
            <option value="general">{f.serviceGeneral}</option>
            {serviceOptions.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          {hasError("service") && (
            <p id="brand-err-service" className="mt-1.5 flex items-center gap-1 text-xs text-brand-red">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{f.errors.service}</span>
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="brand-message" className="block text-sm font-semibold text-navy">
            {labels.message}{" "}
            <span className="font-normal text-slate">({labels.messageOptional})</span>
          </label>
          <textarea
            id="brand-message"
            name="message"
            rows={3}
            maxLength={1000}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-invalid={hasError("message")}
            className={inputClass(hasError("message"))}
          />
          {hasError("message") && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-brand-red">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{f.errors.contactValue}</span>
            </p>
          )}
        </div>
      </div>

      <div className="mt-6">
        <label className="flex cursor-pointer items-start gap-3 text-sm text-navy">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            aria-invalid={hasError("consent")}
            className="mt-1 h-4 w-4 shrink-0 rounded border-line text-action"
          />
          <span>
            {f.consent}{" "}
            <Link
              href={pagePath(locale, "privacy")}
              className="font-semibold text-action underline underline-offset-4 hover:text-action-hover"
            >
              ({f.consentLink})
            </Link>
          </span>
        </label>
        {hasError("consent") && (
          <p className="mt-1.5 flex items-center gap-1 text-xs text-brand-red">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{f.errors.consent}</span>
          </p>
        )}
      </div>

      <div className="mt-6">
        <TactileButton
          type="submit"
          disabled={status === "sending"}
          variant="primary"
          className="min-h-12 w-full px-8 py-3 text-base sm:w-auto"
        >
          {status === "sending" ? f.sending : f.submit}
        </TactileButton>
      </div>

      <p className="mt-5 text-xs leading-relaxed text-slate">{dict.brandPage.formPrivacy}</p>

      {status === "success" && (
        <div
          role="status"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-ice bg-mist p-4 text-sm text-navy"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-action" aria-hidden="true" />
          <p>{f.success}</p>
        </div>
      )}

      {status === "unavailable" && (
        <div
          role="status"
          className="mt-5 space-y-3 rounded-xl border border-ice bg-mist p-4 text-sm text-navy"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-action" aria-hidden="true" />
            <p>{mailtoHref ? f.success : f.unavailable}</p>
          </div>
          {(mailtoHref || siteConfig.contact.phone) && (
            <div className="flex flex-wrap gap-2.5 pt-1">
              {mailtoHref && siteConfig.contact.email && (
                <a
                  href={mailtoHref}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full bg-action px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-action-hover"
                >
                  <Mail className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span dir="ltr">{siteConfig.contact.email}</span>
                </a>
              )}
              {siteConfig.contact.phone && (
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-xs font-semibold text-navy transition-colors hover:border-ice hover:bg-mist-soft"
                >
                  <Phone className="h-3.5 w-3.5 text-action" strokeWidth={1.75} aria-hidden="true" />
                  <span dir="ltr">{formatPhoneDisplay(siteConfig.contact.phone)}</span>
                </a>
              )}
            </div>
          )}
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-brand-red/40 bg-brand-red/5 p-4 text-sm text-navy"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
          <p>{f.error}</p>
        </div>
      )}
    </form>
  );
}
