import { storeCalendarOAuthResult } from "./calendar-oauth-callback-core.js";

try {
  const stored = storeCalendarOAuthResult(window.location.search, window.localStorage);
  if (!stored) {
    console.warn("[VOW Calendar OAuth] Could not save the connection result.");
  }
} catch {
  console.warn("[VOW Calendar OAuth] Could not save the connection result.");
}

window.location.replace("/");
