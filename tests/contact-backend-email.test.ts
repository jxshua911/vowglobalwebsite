import { describe, expect, test } from "bun:test";
import { normalizeContactEmail } from "../supabase/functions/vow-website-chat/contact-validation";

describe("normalizeContactEmail", () => {
  test("accepts and normalizes a valid email address", () => {
    expect(normalizeContactEmail("  VOW.Contact@Example.com  ")).toBe("vow.contact@example.com");
  });

  test("rejects missing or non-string values", () => {
    expect(normalizeContactEmail("")).toBeNull();
    expect(normalizeContactEmail("   ")).toBeNull();
    expect(normalizeContactEmail(null)).toBeNull();
    expect(normalizeContactEmail(42)).toBeNull();
  });

  test("rejects malformed email addresses", () => {
    expect(normalizeContactEmail("not-an-email")).toBeNull();
    expect(normalizeContactEmail("name@")).toBeNull();
    expect(normalizeContactEmail("name.example.com")).toBeNull();
  });

  test("rejects addresses longer than the contact form limit", () => {
    expect(normalizeContactEmail("a".repeat(230) + "@example.com")).toBeNull();
  });
});
