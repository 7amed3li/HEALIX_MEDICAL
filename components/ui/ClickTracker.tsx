"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

/**
 * Delegated click tracking for the site's contact channels: any tel: link
 * (call), any wa.me link (the floating WhatsApp button and inline WhatsApp
 * links) and any mailto: link reports a custom event to Vercel Web
 * Analytics. Page path only — never the phone number, address or any
 * visitor-entered data.
 */
export function ClickTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const anchor = (event.target as HTMLElement).closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      const path = window.location.pathname;
      const locale = path.split("/")[1] || "";
      const placement = anchor.getAttribute("data-contact-track") || "untagged";
      if (href.startsWith("tel:")) {
        track("call_click", { path, locale, placement });
      } else if (href.includes("wa.me") || href.includes("whatsapp.com")) {
        track("whatsapp_click", { path, locale, placement });
      } else if (href.startsWith("mailto:")) {
        track("email_click", { path, locale, placement });
      }
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
