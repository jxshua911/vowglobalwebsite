import { site } from "./site";
import { p, ul, type LegalSection } from "./legal-types";

export const privacyIntro =
  "VOW is operated by " + site.operator + ". This Privacy Policy explains how information is handled when you visit the VOW website, request early access, contact the team, or use the VOW application. Website enquiries and app-account information are described separately where their uses differ.";

export const privacySections: LegalSection[] = [
  {
    id: "who-this-policy-covers",
    heading: "1. Who This Policy Covers",
    blocks: [
      p("This policy covers the public VOW website, the early-access waitlist, the Contact and Support forms, and the VOW mobile application and its connected features. Some features are optional and process information only when you choose to use them."),
      p("VOW is currently operated by an individual rather than a separately identified company in these documents. The name used for the operator is " + site.operator + "."),
    ],
  },
  {
    id: "website-information",
    heading: "2. Information Collected on the Website",
    blocks: [
      p("When you request early access, the website collects your email address and a source label identifying where the request was submitted. The waitlist record is stored in VOW's Supabase database."),
      p("When you use the Contact or Support form, the website collects the name, email address, topic or subject, and message you submit. The submission is stored in the website contact-submissions database. If the email-notification service is configured and the message is accepted, a notification containing the enquiry is sent through Resend to the relevant VOW inbox. The reply address is the email address you supplied."),
      p("The website service also receives normal technical request information, which may include an IP address and browser or device information. The form endpoint uses a keyed hash of the request IP for rate-limiting records and includes a hidden anti-spam field. Infrastructure providers may keep their own operational logs."),
    ],
  },
  {
    id: "app-account-information",
    heading: "3. Information Collected in the VOW App",
    blocks: [
      p("If you create a VOW account, VOW processes information needed to authenticate and maintain it. This can include your email address, authentication-provider identifiers, display name and profile settings. Authentication is provided through Supabase Auth."),
      p("VOW stores the information you choose to enter into the app, including goals, goal details, generated plans, planning steps, scheduled sessions, actions, milestones, progress and completion information, weekly reviews, journal entries and related notes. You may also save reference links against a goal."),
      p("VOW stores app records in its Supabase database and uses Supabase Storage for app-managed stored objects where a feature requires it. Some preferences and device-specific state are stored locally on your device. The app's authentication session is also persisted locally so you can remain signed in."),
    ],
  },
  {
    id: "ai-assisted-planning",
    heading: "4. AI-Assisted Planning",
    blocks: [
      p("When you ask VOW to generate, clarify, revise or review a plan, the information needed to respond to that request is sent to the AI service configured for that feature. VOW's current provider flow uses Groq first and may use Mistral as a fallback when needed. The request can include the goal or question you submitted and relevant planning context, such as your selected schedule, constraints, timeline or progress."),
      p("AI processing is tied to the feature request; VOW does not need to send all account content for every use of the app. The AI providers process the request under their own terms and privacy practices. VOW does not make a blanket promise about a provider's model-training or retention practices; consult the provider's current terms for those details."),
      p("AI output can be incomplete or inaccurate. It is provided as planning support, not professional medical, legal, financial or other regulated advice."),
    ],
  },
  {
    id: "connected-services",
    heading: "5. Optional Connected Services",
    blocks: [
      p("Google Calendar is optional. If you connect it, VOW uses Google's OAuth process and requests calendar-event permissions for creating, reading or managing events used by VOW, plus read-only calendar-list permission to identify calendars. VOW does not request Gmail or Google Drive access for this integration. Calendar access can be disconnected from VOW, and you can also revoke access through your Google Account."),
      p("Strava is optional. If you connect it, VOW uses Strava OAuth with read and activity-read scopes. The connection stores the Strava athlete identifier and access/refresh credentials on the server so the authorised connection can be used. You can disconnect it in VOW or revoke it through Strava."),
      p("VOW does not receive your Google or Strava password. Those services handle the sign-in and authorisation screens and have their own privacy policies."),
    ],
  },
  {
    id: "notifications-and-device-data",
    heading: "6. Notifications and Device Information",
    blocks: [
      p("If you enable reminders, VOW uses your reminder preferences and scheduled session information to create local notifications on your device. If remote Android push notifications are enabled and configured for your version of VOW, VOW may also register a Firebase Cloud Messaging device token against your account to deliver notifications. Remote push is not required for local reminders."),
      p("Notification preferences, quiet-hours choices and some calendar-sync state may be stored locally on your device. You can change notification permissions in your device settings and manage reminder settings in VOW."),
      p("VOW may use your device timezone to display schedules and reminders in local time. If you use a location-aware feature and grant the relevant permission or share location information, VOW may process location information needed to provide that feature."),
    ],
  },
  {
    id: "password-safety-check",
    heading: "7. Password Safety Check",
    blocks: [
      p("During supported password checks, VOW uses the Have I Been Pwned Pwned Passwords range service to check whether a password appears in known breach data. The password is hashed on the device; only the first five characters of the SHA-1 hash are sent for the range lookup. The complete password and the remaining hash characters are not sent as part of that lookup. This check is a security measure, not advertising or analytics."),
    ],
  },
  {
    id: "payments-and-subscriptions",
    heading: "8. Payments and Subscriptions",
    blocks: [
      p("Where paid features are offered, purchases may be processed by Google Play or Stripe, depending on the purchase flow available to you. VOW receives and stores information needed to recognise subscription status and entitlements, such as provider identifiers, purchase references and subscription status. Payment providers handle payment details through their own systems; VOW does not intentionally store full payment-card numbers."),
      p("The applicable provider's privacy terms and payment settings also apply to your purchase."),
    ],
  },
  {
    id: "cookies-and-analytics",
    heading: "9. Cookies and Website Analytics",
    blocks: [
      p("The website uses an essential first-party cookie and local browser storage to remember your cookie preference. The cookie is set for up to one year. This lets the site remember whether you accepted optional analytics or chose essential cookies only; you can clear or change the preference through your browser and the website controls."),
      p("If you accept analytics cookies, and an analytics ID is configured for the website, the site loads Google Analytics. The website's analytics configuration enables IP anonymisation. Analytics is not loaded before you accept it. You can decline optional analytics or reopen the cookie settings to change your choice."),
      p("The VOW app's local storage and device preferences are app functionality; they are not the website's analytics cookies. VOW does not use this policy to claim that every browser or device setting is an HTTP cookie."),
    ],
  },
  {
    id: "how-information-is-used",
    heading: "10. How Information Is Used",
    blocks: [
      p("VOW uses information as needed to:"),
      ul([
        "Maintain the website, waitlist, contact channels and app accounts.",
        "Respond to enquiries and provide product support.",
        "Create, store and manage goals, plans, sessions, reviews and journal entries.",
        "Provide AI-assisted planning when you request it.",
        "Operate optional Calendar, Strava and notification features you enable.",
        "Manage subscriptions and provide Premium access where offered.",
        "Prevent spam, abuse and unauthorised access, and protect the service.",
        "Diagnose errors, maintain reliability and meet legal obligations.",
        "Measure website usage only when optional analytics has been accepted and configured.",
      ]),
    ],
  },
  {
    id: "sharing-and-service-providers",
    heading: "11. Service Providers and Sharing",
    blocks: [
      p("VOW uses service providers to operate the website and app. Depending on the feature, these can include Supabase for authentication, database, storage and server functions; Netlify for website hosting; Resend for contact-email delivery; Google Analytics for optional website analytics; Groq and Mistral for AI requests; Google and Strava for user-authorised integrations; Firebase Cloud Messaging for configured remote push; and Google Play or Stripe for purchases."),
      p("Information is shared only as needed to operate the relevant service, deliver a feature you have chosen, protect the service, or comply with law. Providers may process information under their own terms. VOW does not sell personal information or use it for targeted advertising."),
    ],
  },
  {
    id: "international-processing",
    heading: "12. International Processing",
    blocks: [
      p("VOW and its providers may process information in countries other than the country where you live. The location and safeguards applicable to a particular processing activity can depend on the provider and service region. Where applicable law requires safeguards for an international transfer, VOW will take steps required by that law."),
    ],
  },
  {
    id: "retention",
    heading: "13. Retention",
    blocks: [
      p("VOW keeps information for as long as reasonably needed to provide the relevant service, respond to an enquiry, maintain security, resolve disputes and meet legal or accounting requirements. The exact period can differ by record type and provider. The website does not currently publish a fixed retention period for every category of information."),
      p("You can ask VOW to remove a waitlist entry or website enquiry using the general contact address below. Provider logs, backups or records that must be kept for legal, security or accounting reasons may not be removed immediately."),
    ],
  },
  {
    id: "account-deletion",
    heading: "14. App Account Deletion",
    blocks: [
      p("You can request app-account deletion in VOW or through the online account-deletion page. A 14-day grace period begins when the request is accepted; during this period, you can restore the account by signing in or use the available cancellation flow."),
      p("As part of accepting the request, VOW attempts to revoke Google and Strava access tokens, deletes the corresponding connection records, removes remote-push device registrations and disables the server-side reminder preference. These connected features may therefore stop immediately, even while the account remains restorable. If you restore the account, you may need to reconnect services and enable reminders again."),
      p("After the 14-day grace period expires, VOW's permanent-purge process removes stored goal-resource objects, user-linked moderation/IP records and the authentication user. Payment-event records that need to remain for accounting are anonymised where supported. The purge process may also trigger deletion of other user-linked records according to their database relationships."),
      p("External providers may retain information under their own policies, and VOW cannot guarantee that every third-party copy, provider log or backup disappears immediately."),
    ],
  },
  {
    id: "your-choices-and-rights",
    heading: "15. Your Choices and Rights",
    blocks: [
      p("You can choose whether to join the waitlist, submit a website enquiry, connect Google Calendar or Strava, enable reminders, allow location access for a feature, or accept optional website analytics. You can also disconnect supported integrations and change notification or cookie preferences."),
      p("Depending on the law that applies to you, you may have rights to request access to, correction of, deletion of or a copy of personal information, or to object to or restrict certain processing. Contact VOW to make a request. VOW may need to verify your identity before acting on it."),
    ],
  },
  {
    id: "security",
    heading: "16. Security",
    blocks: [
      p("VOW uses technical and organisational measures intended to protect information, including encrypted connections, authentication, access controls, database row-level security where applicable, server-side checks and controls against spam or excessive requests. No online service can guarantee absolute security."),
    ],
  },
  {
    id: "young-users",
    heading: "17. Young Users",
    blocks: [
      p("VOW's availability and use are subject to the age requirements and consent rules imposed by applicable law and the relevant app platform. VOW does not knowingly ask users to bypass those requirements. Where parental or guardian involvement is required, those requirements apply."),
    ],
  },
  {
    id: "changes",
    heading: "18. Changes to This Policy",
    blocks: [
      p("VOW may update this policy when the product, its providers or its practices change. The last-updated date shown at the top of the page identifies the current published version. Material changes will be reflected in the updated policy."),
    ],
  },
  {
    id: "contact",
    heading: "19. Contact",
    blocks: [
      ul([
        "General and privacy enquiries: " + site.contactEmail,
        "Product and account support: " + site.supportEmail,
      ]),
    ],
  },
];
