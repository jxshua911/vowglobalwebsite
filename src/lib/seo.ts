export const SITE_URL = import.meta.env['VITE_SITE_URL']?.replace(/\/$/, "") || "";
export const OG_IMAGE = import.meta.env['VITE_OG_IMAGE'] || "/og-image.png";

type PageSeo = { path: string; title: string; description: string; type?: string };

const PAGE_LABELS: Record<string, string> = {
  "/": "Home",
  "/early-access": "Early Access",
  "/support": "Support",
  "/founder": "Founder",
  "/legal": "Legal",
  "/contact": "Contact",
  "/privacy-policy": "Privacy",
  "/terms-and-services": "Terms",
  "/eula": "EULA",
  "/copyright": "Copyright",
  "/account-deletion": "Account Deletion",
};

/** Consistent VOW browser-tab and share titles for every public page. */
export function formatPageTitle(path: string, fallbackTitle: string): string {
  const label = PAGE_LABELS[path];
  if (label) return `VOW - ${label}`;

  const fallback = fallbackTitle
    .replace(/^VOW\s*(?:[-|:]|—)\s*/i, "")
    .replace(/\s*(?:[-|:]|—)\s*VOW$/i, "")
    .trim();
  return `VOW - ${fallback || "Home"}`;
}

/** Per-page head metadata: title, description, canonical, Open Graph and X card. */
export function pageHead({ path, title, description, type = "website" }: PageSeo) {
  const pageTitle = formatPageTitle(path, title);
  const url = SITE_URL ? `${SITE_URL}${path === "/" ? "/" : path}` : (path === "/" ? "/" : path);
  const ogImage = SITE_URL && OG_IMAGE.startsWith("/") ? `${SITE_URL}${OG_IMAGE}` : OG_IMAGE;
  return {
    meta: [
      { title: pageTitle },
      { name: "description", content: description },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: type },
      { property: "og:image", content: ogImage },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "VOW wordmark" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: pageTitle },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: ogImage },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
