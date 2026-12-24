import { describe, expect, test } from "bun:test";
import { privacySections } from "../src/content/privacy";
import { termsIntro, termsSections } from "../src/content/terms";
import { eulaSections } from "../src/content/eula";
import { copyrightSections } from "../src/content/copyright";
import { site } from "../src/content/site";

function sectionText(sections: { heading: string; blocks: ({ type: "p"; text: string } | { type: "ul"; items: string[] })[] }[]) {
  return sections
    .flatMap((section) => [
      section.heading,
      ...section.blocks.flatMap((block) => block.type === "p" ? [block.text] : block.items),
    ])
    .join(" ");
}

describe("VOW public legal content", () => {
  const privacy = sectionText(privacySections);
  const terms = sectionText(termsSections);
  const eula = sectionText(eulaSections);
  const copyright = sectionText(copyrightSections);

  test("uses the approved public contact and support inboxes", () => {
    expect(site.contactEmail).toBe("vowglobalapp@gmail.com");
    expect(site.privacyEmail).toBe("vowglobalapp@gmail.com");
    expect(site.supportEmail).toBe("support@vowglobal.online");
  });

  test("shows the current policy update date", () => {
    expect(site.policy.lastUpdated).toBe("24 December 2026");
    expect(site.policy.effectiveDate).toBe("24 December 2026");
  });

  test("privacy policy covers the live AI and connected-service providers", () => {
    for (const provider of ["Groq", "Mistral", "Google Calendar", "Strava", "Google Analytics", "Firebase Cloud Messaging", "Supabase", "Resend"]) {
      expect(privacy).toContain(provider);
    }
  });

  test("privacy policy distinguishes consent-based analytics and deletion timing", () => {
    expect(privacy).toContain("accept analytics cookies");
    expect(privacy).toContain("14-day grace period");
    expect(privacy).toContain("remote-push device registrations");
    expect(privacy).toContain("permanent-purge process");
  });

  test("Terms of Use remain unchanged from the existing version", () => {
    expect(termsIntro).toContain("These Terms of Use and End User Licence Agreement");
    expect(termsSections.map((section) => section.heading)).toEqual([
      "1. Licence to Use VOW",
      "2. Eligibility and Accounts",
      "3. Acceptable Use",
      "4. Your Content",
      "5. Subscriptions and Purchases",
      "6. AI-Assisted Features",
      "7. Health and Fitness Disclaimer",
      "8. Third-Party Services",
      "9. Intellectual Property",
      "10. Termination",
      "11. Disclaimers",
      "12. Limitation of Liability",
      "13. Changes to These Terms",
      "14. Location and Timezone",
      "15. Contact",
    ]);
  });

  test("EULA is a separate application licence with its own sections", () => {
    expect(eulaSections.length).toBeGreaterThan(6);
    expect(eula).toContain("Licence Grant");
    expect(eula).toContain("Restrictions");
    expect(eula).toContain("Updates and Compatibility");
    expect(eula).toContain("Third-Party Components and Services");
  });

  test("copyright notice does not claim a DMCA agent appointment", () => {
    expect(copyright).not.toContain("DMCA");
    expect(copyright).toContain("Copyright concern");
    expect(copyright).toContain("statutory copyright agent");
  });
});
