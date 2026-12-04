"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { siteConfig, isValidWhatsAppUrl } from "@/lib/config/site";

type Props = {
  whatsappLabel: string;
  callLabel: string;
};

/**
 * Brand landing page only: a two-action sticky bar (WhatsApp + Call) pinned to
 * the bottom of the viewport on mobile. It stays hidden until the visitor has
 * scrolled past the hero, and it renders above the global floating WhatsApp
 * pill (z-40) so the two never stack on this page.
 */
export function BrandStickyBar({ whatsappLabel, callLabel }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const whatsapp = siteConfig.contact.whatsapp;
  const phone = siteConfig.contact.phone;
  if (!isValidWhatsAppUrl(whatsapp) || !phone) return null;

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-line-soft bg-white/95 shadow-[0_-6px_24px_rgba(8,26,41,0.12)] backdrop-blur-md transition-transform duration-300 lg:hidden ${
        visible ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="grid grid-cols-2 gap-3 px-4 py-3">
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={visible ? 0 : -1}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1fb857]"
        >
          <MessageCircle className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          <span>{whatsappLabel}</span>
        </a>
        <a
          href={`tel:${phone}`}
          tabIndex={visible ? 0 : -1}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line bg-white px-4 py-3 text-sm font-semibold text-navy transition-colors hover:border-ice hover:bg-mist-soft"
        >
          <Phone className="h-5 w-5 text-action" strokeWidth={1.75} aria-hidden="true" />
          <span>{callLabel}</span>
        </a>
      </div>
    </div>
  );
}
