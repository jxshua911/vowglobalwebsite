import { describe, expect, test } from "bun:test";
import {
  CALENDAR_RESULT_KEY,
  DEFAULT_CALENDAR_ERROR,
  OPEN_CONNECT_KEY,
  storeCalendarOAuthResult,
} from "../public/calendar-oauth-callback-core.js";

function createStorage() {
  const values = new Map<string, string>();
  return {
    values,
    storage: {
      setItem(key: string, value: string) {
        values.set(key, value);
      },
    },
  };
}

describe("storeCalendarOAuthResult", () => {
  test("stores only the success outcome and opens Connect", () => {
    const { values, storage } = createStorage();
    const saved = storeCalendarOAuthResult("?success=true", storage, 1234);
    expect(saved).toBe(true);
    expect(JSON.parse(values.get(CALENDAR_RESULT_KEY) || "{}")).toEqual({
      success: true,
      error: null,
      receivedAt: 1234,
    });
    expect(values.get(OPEN_CONNECT_KEY)).toBe("true");
  });

  test("stores a trimmed failure message", () => {
    const { values, storage } = createStorage();
    storeCalendarOAuthResult("?success=false&error=%20Access%20was%20cancelled%20", storage, 1234);
    expect(JSON.parse(values.get(CALENDAR_RESULT_KEY) || "{}")).toEqual({
      success: false,
      error: "Access was cancelled",
      receivedAt: 1234,
    });
  });

  test("bounds failure messages to 300 characters", () => {
    const { values, storage } = createStorage();
    const error = "x".repeat(450);
    storeCalendarOAuthResult(`?success=false&error=${error}`, storage, 1234);
    expect(JSON.parse(values.get(CALENDAR_RESULT_KEY) || "{}").error).toBe("x".repeat(300));
  });

  test("uses a safe default when the failure message is missing", () => {
    const { values, storage } = createStorage();
    storeCalendarOAuthResult("?success=false", storage, 1234);
    expect(JSON.parse(values.get(CALENDAR_RESULT_KEY) || "{}").error).toBe(DEFAULT_CALENDAR_ERROR);
  });

  test("never persists authorization codes or tokens from arbitrary query parameters", () => {
    const { values, storage } = createStorage();
    storeCalendarOAuthResult(
      "?success=true&code=TEST_AUTH_CODE&access_token=TEST_ACCESS_TOKEN&id_token=TEST_ID_TOKEN&state=TEST_STATE",
      storage,
      1234,
    );
    const stored = [...values.values()].join(" ");
    expect(stored).not.toContain("TEST_AUTH_CODE");
    expect(stored).not.toContain("TEST_ACCESS_TOKEN");
    expect(stored).not.toContain("TEST_ID_TOKEN");
    expect(stored).not.toContain("TEST_STATE");
  });

  test("returns safely when browser storage is unavailable", () => {
    const storage = {
      setItem() {
        throw new Error("storage unavailable");
      },
    };
    expect(storeCalendarOAuthResult("?success=true", storage, 1234)).toBe(false);
  });
});
