/**
 * HEALIX MEDICAL – single source of truth for contact data, social links and integrations.
 *
 * RULE: anything not confirmed by the project owner stays `null` / empty / disabled.
 * Components hide elements automatically when a value is missing. Never put placeholder data here.
 */
/**
 * The production site is served and indexed on the www host. NEXT_PUBLIC_SITE_URL
 * may be set to the bare domain in the host environment, which would make every
 * canonical / sitemap / hreflang / OG URL non-www and split indexing — so a bare
 * `healixistanbul.com.tr` host is always rewritten to `www.healixistanbul.com.tr`.
 */
function normalizeSiteUrl(raw: string): string {
  const trimmed = raw.replace(/\/$/, "");
  try {
    const parsed = new URL(trimmed);
    if (parsed.hostname === "healixistanbul.com.tr") {
      parsed.hostname = "www.healixistanbul.com.tr";
      return parsed.toString().replace(/\/$/, "");
    }
  } catch {
    // Not a parseable absolute URL — return the trimmed value unchanged.
  }
  return trimmed;
}

export const siteConfig = {
  brand: "HEALIX MEDICAL",

  /** Public site URL (used for canonical, hreflang, sitemap, Open Graph). Set NEXT_PUBLIC_SITE_URL in production. */
  url: normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL || "https://www.healixistanbul.com.tr"),

  /**
   * Official extracted emblem from the HEALIX MEDICAL reference card (transparent PNG).
   * Combined with the clean "HEALIX MEDICAL" wordmark in Header and Footer.
   */
  logo: {
    src: "/images/brand/healix-emblem.webp",
    width: 340,
    height: 321,
  },

  social: {
    instagram: "https://www.instagram.com/healix.medical.tr/",
    /** Canonical public page URL (replaces the temporary share link). */
    facebook: "https://www.facebook.com/people/Healix-tur/61591058297124/",
  },

  contact: {
    /** Confirmed official contact phone number (E.164). */
    phone: "+905521389721" as string | null,
    /** Confirmed official public email. */
    email: "healixtr@gmail.com" as string | null,
    /** Confirmed official WhatsApp direct link. */
    whatsapp: "https://wa.me/905521389721" as string | null,
  },

  /**
   * Confirmed contracted healthcare facilities (33 facilities across two agreements,
   * including 1 dental research & application center). No external logos are shown without
   * separate logo-usage assets; facilities are displayed by their official contract names.
   */
  partners: [
    { name: "MEDICAL PARK İSTANBUL ONKOLOJİ HASTANESİ", group: "mlp" },
    { name: "MEDICAL PARK GÖZTEPE HASTANESİ", group: "mlp" },
    { name: "MEDICAL PARK TEM HASTANESİ", group: "mlp" },
    { name: "MEDICAL PARK GEBZE VM HASTANESİ", group: "mlp" },
    { name: "VM MEDICAL PARK PENDİK HASTANESİ", group: "mlp" },
    { name: "MEDICAL PARK BAHÇELİEVLER HASTANESİ", group: "mlp" },
    { name: "MEDICAL PARK BURSA HASTANESİ", group: "mlp" },
    { name: "MEDICAL PARK ANTALYA HASTANESİ", group: "mlp" },
    { name: "MEDICAL PARK ORDU HASTANESİ", group: "mlp" },
    { name: "MEDICAL PARK TRABZON HASTANESİ", group: "mlp" },
    { name: "MEDICAL PARK KARADENİZ HASTANESİ", group: "mlp" },
    { name: "MEDICAL PARK ANKARA HASTANESİ", group: "mlp" },
    { name: "VM MEDICAL PARK MERSİN HASTANESİ", group: "mlp" },
    { name: "MEDICAL PARK ATAŞEHİR HASTANESİ", group: "mlp" },
    { name: "MEDICAL PARK İZMİR HASTANESİ", group: "mlp" },
    { name: "LIV HOSPITAL ANKARA HASTANESİ", group: "mlp" },
    { name: "LIV HOSPITAL GAZİANTEP HASTANESİ", group: "mlp" },
    { name: "VM MEDICAL PARK ANKARA HASTANESİ", group: "mlp" },
    { name: "MEDICAL PARK TOKAT HASTANESİ", group: "mlp" },
    { name: "MEDICAL PARK SAMSUN HASTANESİ", group: "mlp" },
    { name: "LIV HOSPITAL SAMSUN HASTANESİ", group: "mlp" },
    { name: "VM MEDICAL PARK MALTEPE HASTANESİ", group: "mlp" },
    { name: "MEDICAL PARK ADANA HASTANESİ", group: "mlp" },
    { name: "MEDICAL PARK SEYHAN HASTANESİ", group: "mlp" },
    { name: "MEDICAL PARK GEBZE HASTANESİ", group: "mlp" },
    { name: "VM MEDICAL PARK KOCAELİ HASTANESİ", group: "mlp" },
    { name: "İSTİNYE ÜNİVERSİTESİ TIP FAKÜLTESİ HASTANESİ – ESENYURT EK BİNASI", group: "mlp" },
    { name: "İSTİNYE ÜNİVERSİTESİ TIP FAKÜLTESİ HASTANESİ – TOPKAPI EK BİNASI", group: "mlp" },
    { name: "İSTİNYE ÜNİVERSİTESİ TIP FAKÜLTESİ HASTANESİ – GAZİOSMANPAŞA EK BİNASI", group: "mlp" },
    { name: "İSTİNYE ÜNİVERSİTESİ AĞIZ VE DİŞ SAĞLIĞI ARAŞTIRMA VE UYGULAMA MERKEZİ", group: "mlp" },
    { name: "İSTANBUL AYDIN ÜNİVERSİTESİ SAĞLIK UYGULAMA VE ARAŞTIRMA MERKEZİ", group: "mlp" },
    { name: "LIV HOSPITAL ULUS", group: "liv" },
    { name: "LIV HOSPITAL VADİSTANBUL", group: "liv" },
  ] as { name: string; group: "mlp" | "liv"; logo?: string; url?: string }[],

  analytics: {
    /**
     * Meta Pixel / Conversions API are intentionally DISABLED and NOT implemented.
     * Enable only after consent management + privacy review, and never send service names,
     * form data or any health information to Meta.
     */
    metaPixelEnabled: false,
  },
} as const;

export function isValidWhatsAppUrl(url: string | null): url is string {
  return !!url && /^https:\/\/wa\.me\/\d{8,15}(\?.*)?$/.test(url);
}

/** Formats Turkish E.164 numbers (`+905521389721`) as `+90 552 138 97 21` for clean display. */
export function formatPhoneDisplay(phone: string): string {
  const m = phone.match(/^\+90(\d{3})(\d{3})(\d{2})(\d{2})$/);
  return m ? `+90 ${m[1]} ${m[2]} ${m[3]} ${m[4]}` : phone;
}

const WHATSAPP_PREFILL: Record<string, string> = {
  ar: "مرحبًا HEALIX MEDICAL، أستفسر عن تنسيق العلاج في تركيا. بلدي: ... لغتي المفضلة: العربية. الخدمة التي أسأل عنها: ...",
  en: "Hello HEALIX MEDICAL, I am asking about treatment coordination in Türkiye. My country: ... Preferred language: English. Service I am asking about: ...",
  fr: "Bonjour HEALIX MEDICAL, je me renseigne sur la coordination de soins en Türkiye. Mon pays : ... Langue préférée : français. Service concerné : ...",
  ru: "Здравствуйте, HEALIX MEDICAL. Интересуюсь координацией лечения в Турции. Моя страна: ... Предпочтительный язык: русский. Интересующее направление: ...",
  tr: "Merhaba HEALIX MEDICAL, Türkiye'de tedavi koordinasyonu hakkında bilgi almak istiyorum. Ülkem: ... Tercih ettiğim dil: Türkçe. Sorduğum hizmet: ...",
};

const WHATSAPP_PAGE_LINE: Record<string, string> = {
  ar: "الصفحة التي أكتب منها:",
  en: "Page I am writing from:",
  fr: "Page depuis laquelle j'écris :",
  ru: "Страница, с которой я пишу:",
  tr: "Yazdığım sayfa:",
};

/**
 * WhatsApp link with a first-message template in the page language.
 * When the visitor is on an inner page, the template names that page so the
 * first message carries its own context instead of arriving generic.
 */
export function whatsappHref(locale: string, pagePath?: string | null): string | null {
  const base = siteConfig.contact.whatsapp;
  if (!isValidWhatsAppUrl(base)) return null;
  let text = WHATSAPP_PREFILL[locale] ?? WHATSAPP_PREFILL.en;
  const inner = pagePath?.replace(new RegExp(`^/${locale}/?`), "").replace(/\/$/, "");
  if (inner) {
    const line = WHATSAPP_PAGE_LINE[locale] ?? WHATSAPP_PAGE_LINE.en;
    text = `${text} ${line} https://www.healixistanbul.com.tr/${locale}/${inner}`;
  }
  return `${base}?text=${encodeURIComponent(text)}`;
}
