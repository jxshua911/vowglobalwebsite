import { describe, expect, test } from "bun:test";
import { COOKIE_CONSENT_EVENT, COOKIE_CONSENT_KEY, hasAnalyticsConsent } from "../src/lib/cookie-consent";

describe("website analytics consent", () => {
  test("treats only explicit acceptance as permission for analytics", () => {
    expect(hasAnalyticsConsent("vow_cookie_consent_v2=accepted")).toBe(true);
    expect(hasAnalyticsConsent("vow_cookie_consent_v2=necessary")).toBe(false);
    expect(hasAnalyticsConsent("")).toBe(false);
  });

  test("does not confuse similarly named or embedded cookie values with consent", () => {
    expect(hasAnalyticsConsent("other=vow_cookie_consent_v2=accepted")).toBe(false);
    expect(hasAnalyticsConsent("vow_cookie_consent_v2=accepted-extra")).toBe(false);
    expect(hasAnalyticsConsent("vow-cookie-consent-v2=accepted")).toBe(false);
  });

  test("handles consent among unrelated cookies", () => {
    expect(hasAnalyticsConsent("session=abc; theme=dark; vow_cookie_consent_v2=accepted")).toBe(true);
  });

  test("uses a shared consent event so changes take effect without a reload", () => {
    expect(COOKIE_CONSENT_EVENT).toBe("vow:cookie-consent-change");
    expect(COOKIE_CONSENT_KEY).toBe("vow-cookie-consent-v2");
  });

  test("analytics listens for consent changes and disables tracking when consent is withdrawn", async () => {
    const analytics = await Bun.file("src/components/site/Analytics.tsx").text();
    const cookieBanner = await Bun.file("src/components/site/CookieConsent.tsx").text();

    expect(analytics).toContain("window.addEventListener(COOKIE_CONSENT_EVENT, syncConsent)");
    expect(analytics).toContain("trackingFlags[disabledKey] = !accepted");
    expect(analytics).toContain('analytics_storage: "denied"');
    expect(analytics).toContain('analytics_storage: "granted"');
    expect(cookieBanner).toContain("window.dispatchEvent(new CustomEvent(COOKIE_CONSENT_EVENT");
  });
});
