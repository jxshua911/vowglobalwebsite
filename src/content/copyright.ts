import { site } from "./site";
import { p, ul, type LegalSection } from "./legal-types";

export const copyrightIntro =
  "This page explains ownership of VOW materials and how to contact VOW about suspected copyright or other intellectual-property concerns.";

export const copyrightSections: LegalSection[] = [
  {
    id: "ownership",
    heading: "1. Ownership",
    blocks: [
      p("© 2026 VOW. All rights reserved. The VOW name, logo, application, website, interface, text, graphics and software are owned by " + site.operator + " or used with permission, and are protected by applicable intellectual-property laws."),
      p("Content you create in VOW remains yours, subject to the limited service licence described in the Terms of Service."),
    ],
  },
  {
    id: "permitted-use",
    heading: "2. Permitted Use",
    blocks: [
      p("You may view and use VOW's public website and application for your personal, lawful use under the Terms. You may not reproduce, redistribute, modify, sell or create derivative works from VOW materials without written permission, except where applicable law permits."),
    ],
  },
  {
    id: "third-party-material",
    heading: "3. Third-Party Material",
    blocks: [
      p("Names, logos and marks belonging to Google, Strava, Supabase, Netlify, Firebase, Stripe, Google Play and other providers remain the property of their respective owners. Their appearance in VOW identifies services or compatibility and does not imply endorsement."),
      p("Users remain responsible for ensuring that links and other materials they add to VOW do not infringe another person's rights."),
    ],
  },
  {
    id: "reporting-concerns",
    heading: "4. Reporting an Intellectual-Property Concern",
    blocks: [
      p("If you believe material on the VOW website or in the service infringes your copyright or other intellectual-property rights, contact VOW with the subject line Copyright concern and include:"),
      ul([
        "A description of the work or right you believe has been infringed.",
        "The location or a clear description of the material you are concerned about.",
        "Your name and an email address where VOW can contact you.",
        "An explanation of why you believe the use is unauthorised and any information needed to assess the report.",
        "Confirmation that the information you provide is accurate to the best of your knowledge and that you are the rights holder or authorised to act for them.",
      ]),
      p("Send reports to " + site.contactEmail + ". Do not include passwords, payment details or unrelated sensitive information."),
      p("This page provides a contact process; it does not appoint a statutory copyright agent or claim that VOW has completed any jurisdiction-specific notice-and-takedown registration. Formal legal notices may have additional requirements under the law that applies."),
    ],
  },
  {
    id: "response",
    heading: "5. Review and Response",
    blocks: [
      p("VOW may review reports, request additional information, restrict access to material or take other action where appropriate and legally required. A report does not guarantee that material will be removed, and VOW may contact the person who submitted or supplied the material where necessary to assess the issue."),
    ],
  },
  {
    id: "trademarks",
    heading: "6. Trademarks",
    blocks: [
      p("VOW and the VOW logo are used as VOW brand identifiers. Other product and company names referenced on the site belong to their respective owners."),
    ],
  },
  {
    id: "contact",
    heading: "7. Contact",
    blocks: [
      ul([
        "Copyright and general enquiries: " + site.contactEmail,
        "Product support: " + site.supportEmail,
      ]),
    ],
  },
];
