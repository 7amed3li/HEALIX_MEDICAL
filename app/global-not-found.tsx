import { headers } from "next/headers";
import { localeFromPathname, notFoundStrings } from "@/lib/i18n/not-found";

/**
 * Global 404 for unmatched routes. Bypasses every layout, so it returns a
 * full HTML document with inline styles in the site colours (navy #10283e,
 * action #1f6f99 from app/globals.css). This boundary receives no props;
 * the locale comes from the x-healix-pathname header set in proxy.ts, so
 * the page renders in the visitor's language on the server, no flash.
 */
export default async function GlobalNotFound() {
  const pathname = (await headers()).get("x-healix-pathname") ?? "/";
  const locale = localeFromPathname(pathname);
  const strings = notFoundStrings[locale];

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <head>
        <title>{`${strings.title} | HEALIX MEDICAL`}</title>
        <meta name="robots" content="noindex" />
      </head>
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#ffffff",
          color: "#10283e",
          fontFamily:
            "system-ui, -apple-system, 'Segoe UI', Roboto, 'Noto Sans Arabic', sans-serif",
          textAlign: "center",
          padding: "24px",
          boxSizing: "border-box",
        }}
      >
        <main>
          <p
            style={{
              margin: 0,
              fontSize: "64px",
              fontWeight: 600,
              color: "#1f6f99",
              lineHeight: 1,
            }}
          >
            404
          </p>
          <h1 style={{ margin: "16px 0 0", fontSize: "32px", fontWeight: 600 }}>
            {strings.title}
          </h1>
          <p
            style={{
              margin: "12px auto 0",
              maxWidth: "420px",
              fontSize: "15px",
              lineHeight: 1.6,
              color: "#475569",
            }}
          >
            {strings.text}
          </p>
          <div
            style={{
              marginTop: "32px",
              display: "flex",
              gap: "12px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <a
              href={`/${locale}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: "44px",
                padding: "10px 24px",
                borderRadius: "999px",
                background: "#1f6f99",
                color: "#ffffff",
                fontSize: "14px",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              {strings.back}
            </a>
            <a
              href={`/${locale}/guides`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: "44px",
                padding: "10px 24px",
                borderRadius: "999px",
                border: "1px solid #cbd5e1",
                color: "#10283e",
                fontSize: "14px",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              {strings.guides}
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
