import { site } from "./site";
import { p, ul, type LegalSection } from "./legal-types";

export const termsIntro =
  "These Terms govern access to the VOW website, early-access programme and VOW application. VOW is operated by " + site.operator + " as the VOW service operator. By using the service or creating an account, you agree to these Terms, subject to any rights that cannot be limited by law.";

export const termsSections: LegalSection[] = [
  {
    id: "about-the-service",
    heading: "1. About VOW",
    blocks: [
      p("VOW is a goal-planning application that helps users turn goals into personalised plans, scheduled sessions, milestones and progress reviews. Features may change as VOW is developed. Availability, supported platforms and integrations may differ by release."),
      p("Submitting an email to the early-access list is a request for launch and availability updates. It does not create an app account, guarantee access on a particular date or create a paid subscription."),
    ],
  },
  {
    id: "eligibility-and-accounts",
    heading: "2. Eligibility and Accounts",
    blocks: [
      p("You must meet the age requirements imposed by applicable law and the platform through which you access VOW. Where parent or guardian permission is required, that requirement applies. Do not use VOW if you are not legally permitted to do so."),
      p("You are responsible for providing accurate account information, keeping your sign-in details secure and activity carried out through your account. Contact Support promptly if you believe your account has been accessed without your permission."),
    ],
  },
  {
    id: "licence",
    heading: "3. Licence to Use VOW",
    blocks: [
      p("Subject to these Terms, VOW grants you a limited, personal, non-exclusive, non-transferable and revocable licence to install and use the application on a device you own or control for your own lawful, non-commercial purposes."),
      p("You may not copy, modify, distribute, sell, lease, reverse engineer or attempt to extract the source code of VOW, except to the extent applicable law expressly permits."),
    ],
  },
  {
    id: "your-content",
    heading: "4. Your Content",
    blocks: [
      p("You retain ownership of goals, plans, journal entries, reviews, reference links and other material you submit or create in VOW (Your Content). You grant VOW a limited licence to host, store, process, reproduce and display Your Content only as needed to operate, secure and provide the features you use, including AI-assisted planning you request."),
      p("You are responsible for Your Content and must have the rights needed to submit it. Do not upload or share material that is unlawful, infringes another person's rights, or contains information you do not have permission to provide."),
    ],
  },
  {
    id: "acceptable-use",
    heading: "5. Acceptable Use",
    blocks: [
      p("You agree not to:"),
      ul([
        "Use VOW for an unlawful purpose or in breach of applicable law.",
        "Attempt to access another user's account, data or connected systems without authorisation.",
        "Interfere with VOW's security, availability or normal operation.",
        "Submit malicious code, automated abuse, spam or misleading information.",
        "Use the service to infringe intellectual-property, privacy or other rights.",
        "Attempt to bypass usage limits, access controls or payment requirements.",
      ]),
    ],
  },
  {
    id: "ai-assisted-features",
    heading: "6. AI-Assisted Features",
    blocks: [
      p("VOW may use third-party AI services to generate or revise plans, ask clarifying questions and provide planning suggestions when you request those features. AI outputs can be inaccurate, incomplete or unsuitable for your circumstances. Review the result before relying on it."),
      p("AI output is for general planning and productivity support. It is not medical, mental-health, legal, financial, educational or other professional advice, and it does not guarantee that you will achieve a goal."),
    ],
  },
  {
    id: "health-and-fitness",
    heading: "7. Health, Fitness and Other Personal Goals",
    blocks: [
      p("You are responsible for deciding whether a goal or suggested activity is appropriate for you. VOW is not a medical service, coach, therapist or emergency service. For questions involving health, safety or professional decisions, seek advice from an appropriately qualified person."),
    ],
  },
  {
    id: "connected-services",
    heading: "8. Connected Services and Notifications",
    blocks: [
      p("Google Calendar and Strava connections are optional and require authorisation through the relevant provider. Their availability and behaviour depend on the provider's systems, granted permissions and terms. You can disconnect supported integrations through VOW or revoke permission through the provider."),
      p("Reminders may use local device notifications and, where enabled and configured, remote push notifications. You control whether to grant notification permissions and can change them in device settings."),
    ],
  },
  {
    id: "subscriptions",
    heading: "9. Subscriptions and Purchases",
    blocks: [
      p("Some features may be offered through a paid subscription or purchase. Depending on the purchase flow, payment and subscription management may be handled by Google Play or Stripe. The applicable provider's pricing, renewal, cancellation and refund terms also apply."),
      p("VOW may receive purchase references and subscription or entitlement status needed to provide access. VOW does not intentionally store full payment-card numbers. Cancel subscriptions through the payment provider or platform that manages the purchase."),
    ],
  },
  {
    id: "availability",
    heading: "10. Changes and Availability",
    blocks: [
      p("VOW may add, change, suspend or discontinue features to maintain or improve the service, address security issues or respond to provider changes. We will take reasonable steps to communicate material changes where appropriate, but do not guarantee uninterrupted or error-free availability."),
    ],
  },
  {
    id: "third-party-services",
    heading: "11. Third-Party Services",
    blocks: [
      p("VOW relies on third-party services for hosting, authentication, storage, AI processing, notifications, analytics where enabled, integrations and payments. Those services are controlled by their respective providers and may be subject to separate terms, privacy policies, outages or changes."),
    ],
  },
  {
    id: "intellectual-property",
    heading: "12. Intellectual Property",
    blocks: [
      p("The VOW name, branding, software, interface, website design and VOW-created materials are owned by " + site.operator + " or used with permission, and are protected by applicable intellectual-property laws. Except for the limited licence above, no ownership rights are transferred to you."),
    ],
  },
  {
    id: "account-deletion-and-termination",
    heading: "13. Account Deletion and Termination",
    blocks: [
      p("You may stop using VOW at any time and request account deletion through the app or the online account-deletion page. Account deletion begins with a 14-day grace period during which the request can be cancelled. When the request is accepted, optional Google Calendar and Strava connection records and remote-push registrations are removed and the server-side reminder preference is disabled. If you restore your account during the grace period, you may need to reconnect those services and enable reminders again."),
      p("After the grace period, the account is queued for permanent deletion under the process described in the Privacy Policy. VOW may restrict or suspend access where reasonably necessary to protect users, the service or connected systems, or where you materially breach these Terms. Third-party records and legally required records may remain subject to the providers' or applicable retention rules."),
    ],
  },
  {
    id: "disclaimers",
    heading: "14. Disclaimers",
    blocks: [
      p("To the fullest extent permitted by applicable law, VOW is provided on an “as is” and “as available” basis without warranties that cannot be disclaimed by law. VOW does not warrant that the service will be uninterrupted, error-free, secure in every circumstance, or suitable for every user’s needs."),
      p("VOW does not promise any particular result, outcome or level of progress. You remain responsible for your goals, decisions and actions."),
    ],
  },
  {
    id: "limitation-of-liability",
    heading: "15. Limitation of Liability",
    blocks: [
      p("To the fullest extent permitted by applicable law, VOW and its operator will not be liable for indirect, incidental, special, consequential or punitive loss arising from use of the service, or for loss of profits, goodwill or data. Nothing in these Terms excludes or limits liability that cannot lawfully be excluded or limited."),
    ],
  },
  {
    id: "changes-to-terms",
    heading: "16. Changes to These Terms",
    blocks: [
      p("VOW may update these Terms as the service changes or legal requirements develop. The last-updated date will be revised when an updated version is published. Continued use after an update takes effect means you accept the revised Terms to the extent permitted by law."),
    ],
  },
  {
    id: "contact",
    heading: "17. Contact",
    blocks: [
      ul([
        "General enquiries: " + site.contactEmail,
        "Product and account support: " + site.supportEmail,
      ]),
    ],
  },
];
