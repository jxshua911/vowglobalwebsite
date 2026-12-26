export const CALENDAR_RESULT_KEY = "vow:google-calendar-oauth-result";
export const OPEN_CONNECT_KEY = "vow:open-connect-after-oauth";
export const DEFAULT_CALENDAR_ERROR = "Google Calendar connection failed.";

export function storeCalendarOAuthResult(search, storage, receivedAt = Date.now()) {
  const params = new URLSearchParams(search || "");
  const success = params.get("success") === "true";
  const rawError = params.get("error");
  const error = success
    ? null
    : (rawError && rawError.trim()
        ? rawError.trim().slice(0, 300)
        : DEFAULT_CALENDAR_ERROR);

  const result = { success, error, receivedAt };

  try {
    storage.setItem(CALENDAR_RESULT_KEY, JSON.stringify(result));
    storage.setItem(OPEN_CONNECT_KEY, "true");
    return true;
  } catch {
    return false;
  }
}
