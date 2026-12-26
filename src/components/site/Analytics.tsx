import { useEffect } from "react";
import { COOKIE_CONSENT_EVENT, hasAnalyticsConsent } from "@/lib/cookie-consent";

type AnalyticsWindow = Window & {
  dataLayer?: unknown[][];
  gtag?: (...args: unknown[]) => void;
};

const DENIED_CONSENT = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};

export function Analytics() {
  useEffect(() => {
    const id = (import.meta.env["VITE_ANALYTICS_ID"] as string | undefined)?.trim();
    if (!id) return;

    const browser = window as unknown as AnalyticsWindow;
    const trackingFlags = window as unknown as Record<string, boolean | undefined>;
    const disabledKey = `ga-disable-${id}`;

    const syncConsent = () => {
      const accepted = hasAnalyticsConsent(document.cookie);
      trackingFlags[disabledKey] = !accepted;

      if (!accepted) {
        browser.gtag?.("consent", "update", DENIED_CONSENT);
        return;
      }

      if (!browser.gtag) {
        browser.dataLayer = browser.dataLayer || [];
        browser.gtag = (...args: unknown[]) => browser.dataLayer!.push(args);
        browser.gtag("consent", "default", DENIED_CONSENT);
        browser.gtag("js", new Date());
      }

      browser.gtag("consent", "update", {
        ...DENIED_CONSENT,
        analytics_storage: "granted",
      });

      if (document.querySelector("script[data-vow-analytics]")) return;

      browser.gtag("config", id, { anonymize_ip: true });
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
      script.dataset['vowAnalytics'] = "true";
      document.head.appendChild(script);
    };

    window.addEventListener(COOKIE_CONSENT_EVENT, syncConsent);
    syncConsent();

    return () => {
      window.removeEventListener(COOKIE_CONSENT_EVENT, syncConsent);
    };
  }, []);

  return null;
}
