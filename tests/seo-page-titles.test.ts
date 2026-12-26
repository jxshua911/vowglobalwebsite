import { describe, expect, test } from "bun:test";
import { formatPageTitle } from "../src/lib/seo";

describe("VOW browser page titles", () => {
  test.each([
    ["/", "VOW | Personalised goal planning", "VOW - Home"],
    ["/early-access", "Get early access to VOW", "VOW - Early Access"],
    ["/support", "Support | VOW", "VOW - Support"],
    ["/founder", "VOW - Founder", "VOW - Founder"],
    ["/legal", "VOW - Legal", "VOW - Legal"],
    ["/contact", "Contact VOW", "VOW - Contact"],
    ["/privacy-policy", "Privacy Policy - VOW | How We Protect Your Data", "VOW - Privacy"],
    ["/terms-and-services", "Terms of Service - VOW | Usage Agreement", "VOW - Terms"],
    ["/eula", "End User Licence Agreement - VOW | EULA", "VOW - EULA"],
    ["/copyright", "Copyright and Intellectual Property | VOW", "VOW - Copyright"],
    ["/account-deletion", "VOW - Account deletion", "VOW - Account Deletion"],
  ])("formats %s as %s", (path, fallback, expected) => {
    expect(formatPageTitle(path, fallback)).toBe(expected);
  });
});
