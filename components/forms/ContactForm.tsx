"use client";

import { useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Info, Mail, Phone } from "lucide-react";
import { TactileButton } from "@/components/ui/TactileButton";
import { localeConfig, locales, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { pagePath } from "@/lib/i18n/routes";
import { siteConfig, formatPhoneDisplay } from "@/lib/config/site";
import {
  CONTACT_METHODS,
  CONTACT_TIMES,
  validateContact,
  type ContactField,
} from "@/lib/validation/contact";

type ServiceOption = { id: string; name: string };

type Props = {
  locale: Locale;
  dict: Dictionary;
  serviceOptions: ServiceOption[];
  receiverConfigured: boolean;
  /** When embedded on a service page, preselect that service in the form. */
  defaultServiceId?: string;
  /** When embedded on a country guide, prefill the visitor country. */
  defaultCountry?: string;
  /** Guide or service context carried into the message, so it is not retyped. */
  defaultContext?: string;
  /** Dialling code example matching the guide country, when known. */
  defaultCountryCodePlaceholder?: string;
};

export function ContactForm({
  locale,
  dict,
  serviceOptions,
  receiverConfigured,
  defaultServiceId,
  defaultCountry,
  defaultContext,
  defaultCountryCodePlaceholder,
}: Props) {
  const f = dict.contact.form;
  const [startedAt] = useState<number>(() => Date.now());
  const [name, setName] = useState("");
  const [country, setCountry] = useState(defaultCountry ?? "");
  const [language, setLanguage] = useState<string>(locale);
  const [contactMethod, setContactMethod] = useState<string>("whatsapp");
  const [contactValue, setContactValue] = useState("");
  const [countryCode, setCountryCode] = useState("");
  const [bestContactTime, setBestContactTime] = useState<string>("any");
  const [service, setService] = useState(defaultServiceId ?? "");
  const [consent, setConsent] = useState(false);
  const [message, setMessage] = useState(defaultContext ?? "");
  const [website, setWebsite] = useState(""); // honeypot

  const [errors, setErrors] = useState<ContactField[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "unavailable" | "error">("idle");
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);

  const hasError = (field: ContactField) => errors.includes(field);

  useEffect(() => {
    if (defaultCountry || defaultContext || defaultServiceId) return;
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get("service");
    const countryParam = params.get("country");
    const contextParam = params.get("context");
    const frame = requestAnimationFrame(() => {
      if (serviceParam && (serviceParam === "general" || serviceOptions.some((o) => o.id === serviceParam))) {
        setService(serviceParam);
      }
      if (countryParam && countryParam.length <= 80) setCountry(countryParam);
      if (contextParam && contextParam.length <= 300) setMessage(contextParam);
    });
    return () => cancelAnimationFrame(frame);
    // Runs once on mount to carry referring guide/service context into the form.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function buildMailtoUrl(data: {
    name: string;
    country: string;
    language: string;
    contactMethod: string;
    contactValue: string;
    countryCode?: string;
    bestContactTime?: string;
    service: string;
    message?: string;
  }) {
    if (!siteConfig.contact.email) return null;
    const serviceLabel = serviceOptions.find((s) => s.id === data.service)?.name ?? data.service;
    const subject = `HEALIX MEDICAL – ${serviceLabel}`;
    const body = [
      `Name: ${data.name}`,
      `Country: ${data.country}`,
      `Preferred language: ${data.language}`,
      `Contact method: ${data.contactMethod}`,
      `Contact value: ${data.contactValue}`,
      ...(data.countryCode ? [`Country code: ${data.countryCode}`] : []),
      ...(data.bestContactTime ? [`Best contact time: ${data.bestContactTime}`] : []),
      `Service: ${serviceLabel}`,
      ...(data.message ? [`Organisational question: ${data.message}`] : []),
    ].join("\n");
    return `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const check = validateContact({
      name,
      country,
      language,
      contactMethod,
      contactValue,
      countryCode,
      bestContactTime,
      service,
      consent,
      message,
    });

    if (!check.ok || (contactMethod !== "email" && !countryCode.trim())) {
      setErrors(check.ok ? ["countryCode"] : check.errors);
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

  return (
    <form
      data-contact-track="contact-form"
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
          <div>
            <p className="font-semibold">{f.errorSummary}</p>
          </div>
        </div>
      )}

      {/* Honeypot field for automated bots */}
      <div className="sr-only" aria-hidden="true">
        <input
          id="contact-website"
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
          <label htmlFor="contact-name" className="block text-sm font-semibold text-navy">
            {f.name} <span className="text-brand-red">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={hasError("name")}
            aria-describedby={hasError("name") ? "err-name" : undefined}
            className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-navy transition-colors ${
              hasError("name") ? "border-brand-red" : "border-line focus:border-action"
            }`}
          />
          {hasError("name") && (
            <p id="err-name" className="mt-1.5 flex items-center gap-1 text-xs text-brand-red">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{f.errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-country" className="block text-sm font-semibold text-navy">
            {f.country} <span className="text-brand-red">*</span>
          </label>
          <input
            id="contact-country"
            name="country"
            type="text"
            required
            autoComplete="country-name"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            aria-invalid={hasError("country")}
            aria-describedby={hasError("country") ? "err-country" : undefined}
            className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-navy transition-colors ${
              hasError("country") ? "border-brand-red" : "border-line focus:border-action"
            }`}
          />
          {hasError("country") && (
            <p id="err-country" className="mt-1.5 flex items-center gap-1 text-xs text-brand-red">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{f.errors.country}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-language" className="block text-sm font-semibold text-navy">
            {f.language} <span className="text-brand-red">*</span>
          </label>
          <select
            id="contact-language"
            name="language"
            required
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            aria-invalid={hasError("language")}
            className="mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-navy focus:border-action"
          >
            {locales.map((loc) => (
              <option key={loc} value={loc}>
                {localeConfig[loc].nativeName}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-method" className="block text-sm font-semibold text-navy">
            {f.contactMethod} <span className="text-brand-red">*</span>
          </label>
          <select
            id="contact-method"
            name="contactMethod"
            required
            value={contactMethod}
            onChange={(e) => setContactMethod(e.target.value)}
            aria-invalid={hasError("contactMethod")}
            className="mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-navy focus:border-action"
          >
            {CONTACT_METHODS.map((m) => (
              <option key={m} value={m}>
                {f.methods[m]}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-value" className="block text-sm font-semibold text-navy">
            {f.contactValue} <span className="text-brand-red">*</span>
          </label>
          <input
            id="contact-value"
            name="contactValue"
            type={contactMethod === "email" ? "email" : "tel"}
            dir="ltr"
            required
            autoComplete={contactMethod === "email" ? "email" : "tel"}
            value={contactValue}
            onChange={(e) => setContactValue(e.target.value)}
            aria-invalid={hasError("contactValue")}
            aria-describedby="hint-contact-value"
            className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-navy transition-colors ${
              hasError("contactValue") ? "border-brand-red" : "border-line focus:border-action"
            }`}
          />
          <p id="hint-contact-value" className="mt-1 text-xs text-slate">
            {f.contactValueHint}
          </p>
          {hasError("contactValue") && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-brand-red">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{f.errors.contactValue}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-country-code" className="block text-sm font-semibold text-navy">
            {f.countryCode} {contactMethod !== "email" && <span className="text-brand-red">*</span>}
          </label>
          <input
            id="contact-country-code"
            name="countryCode"
            type="tel"
            dir="ltr"
            required={contactMethod !== "email"}
            autoComplete="tel-country-code"
            placeholder={defaultCountryCodePlaceholder ?? f.countryCodePlaceholder}
            value={countryCode}
            onChange={(e) => setCountryCode(e.target.value)}
            aria-invalid={hasError("countryCode")}
            aria-describedby="hint-country-code"
            className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-navy transition-colors ${
              hasError("countryCode") ? "border-brand-red" : "border-line focus:border-action"
            }`}
          />
          <p id="hint-country-code" className="mt-1 text-xs text-slate">{f.countryCodeHint}</p>
          {hasError("countryCode") && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-brand-red">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{f.errors.countryCode}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-best-time" className="block text-sm font-semibold text-navy">
            {f.bestContactTime}
          </label>
          <select
            id="contact-best-time"
            name="bestContactTime"
            value={bestContactTime}
            onChange={(e) => setBestContactTime(e.target.value)}
            aria-invalid={hasError("bestContactTime")}
            className="mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-navy focus:border-action"
          >
            {CONTACT_TIMES.map((time) => (
              <option key={time} value={time}>{f.contactTimes[time]}</option>
            ))}
          </select>
          {hasError("bestContactTime") && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-brand-red">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{f.errors.bestContactTime}</span>
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-service" className="block text-sm font-semibold text-navy">
            {f.service} <span className="text-brand-red">*</span>
          </label>
          <select
            id="contact-service"
            name="service"
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
            aria-invalid={hasError("service")}
            aria-describedby={hasError("service") ? "err-service" : undefined}
            className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-navy transition-colors ${
              hasError("service") ? "border-brand-red" : "border-line focus:border-action"
            }`}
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
            <p id="err-service" className="mt-1.5 flex items-center gap-1 text-xs text-brand-red">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{f.errors.service}</span>
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-message" className="block text-sm font-semibold text-navy">
          {f.message}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={3}
          maxLength={1000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-describedby="hint-contact-message"
          className="mt-1.5 w-full rounded-xl border border-line px-4 py-3 text-sm text-navy transition-colors focus:border-action"
        />
        <p id="hint-contact-message" className="mt-1 text-xs text-slate">{f.messageHint}</p>
      </div>

      <div className="mt-6">
        <label htmlFor="contact-consent" className="flex cursor-pointer items-start gap-3 text-sm text-navy">
          <input
            id="contact-consent"
            name="consent"
            type="checkbox"
            required
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            aria-invalid={hasError("consent")}
            className="mt-1 h-4 w-4 shrink-0 rounded border-line text-action"
          />
          <span>
            {f.consent} <span className="text-brand-red">*</span>{" "}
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
