import { describe, expect, test } from "bun:test";
import { buildWaitlistConfirmationEmail } from "../supabase/functions/vow-website-chat/waitlist-email.ts";

describe("VOW waitlist confirmation email", () => {
  const email = buildWaitlistConfirmationEmail();

  test("uses the approved subject and greeting", () => {
    expect(email.subject).toBe("You're on the VOW early-access waitlist!");
    expect(email.text.startsWith("Hi there,")).toBe(true);
    expect(email.html).toContain("Hi there,");
  });

  test("explains what happens next and uses VOW's official links", () => {
    expect(email.text).toContain("When early access becomes available");
    expect(email.text).toContain("https://www.instagram.com/vowglobal/");
    expect(email.text).toContain("https://vowglobal.online/");
    expect(email.html).toContain("Make your VOW. Keep your VOW.");
  });

  test("includes a way to unsubscribe from early-access updates", () => {
    expect(email.text).toContain("Unsubscribe");
    expect(email.html).toContain("mailto:hello@vowglobal.online");
  });
});
