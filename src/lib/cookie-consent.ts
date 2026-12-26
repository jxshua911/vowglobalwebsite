export const COOKIE_CONSENT_KEY = "vow-cookie-consent-v2";
export const COOKIE_CONSENT_EVENT = "vow:cookie-consent-change";

export type CookieConsentChoice = "accepted" | "necessary";

export function hasAnalyticsConsent(cookieHeader: string): boolean {
  return cookieHeader
    .split(";")
    .some((part) => part.trim() === "vow_cookie_consent_v2=accepted");
}
