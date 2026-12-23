export const site = {
  name: "VOW",
  tagline: "Turn goals into plans, sessions and follow-through.",
  operator: "Joshua Nathan Kasanga",
  launchStatus: "Coming Soon",
  contactEmail: "vowglobalapp@gmail.com",
  privacyEmail: "vowglobalapp@gmail.com",
  supportEmail: "support@vowglobal.online",
  copyrightName: "VOW",
  policy: { effectiveDate: "24 December 2026", lastUpdated: "24 December 2026" },
  legalNotice: "This information is not legal advice. VOW should obtain qualified legal review of these documents before public launch and as its services or legal obligations change.",
} as const;

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/legal", label: "Legal" },
  { to: "/support", label: "Support" },
  { to: "/founder", label: "Founder" },
] as const;
