import { site } from "./site";
import { p, ul, type LegalSection } from "./legal-types";

export const eulaIntro =
  "This End User Licence Agreement (EULA) governs installation and use of the VOW application. The application is made available by " + site.operator + " as the VOW service operator. This EULA should be read together with the VOW Terms of Service and Privacy Policy.";

export const eulaSections: LegalSection[] = [
  {
    id: "licence-grant",
    heading: "1. Licence Grant",
    blocks: [
      p("Subject to this EULA and the VOW Terms of Service, VOW grants you a limited, personal, non-exclusive, non-transferable and revocable licence to download, install and use the VOW application on a device that you own or control, for your personal and lawful use."),
      p("This licence permits use of the features made available in your version of VOW. It does not transfer ownership of the application or grant rights beyond those expressly stated in this EULA."),
    ],
  },
  {
    id: "eligibility",
    heading: "2. Eligibility",
    blocks: [
      p("You may install or use VOW only if you meet the age, consent and eligibility requirements imposed by applicable law and the platform through which you obtain the application. Any required parent or guardian involvement remains applicable."),
    ],
  },
  {
    id: "restrictions",
    heading: "3. Restrictions",
    blocks: [
      p("Except where applicable law expressly permits, you must not:"),
      ul([
        "Copy, modify, adapt, translate or create derivative works from the application.",
        "Sell, rent, lease, sublicense, distribute or commercially exploit the application.",
        "Reverse engineer, decompile, disassemble or attempt to derive source code, underlying models or non-public interfaces.",
        "Remove or alter copyright, trademark or other proprietary notices.",
        "Circumvent security, access controls, subscription checks or usage limits.",
        "Use the application in a way that violates the Terms of Service or another person's rights.",
      ]),
    ],
  },
  {
    id: "ownership",
    heading: "4. Ownership and Your Content",
    blocks: [
      p("VOW and its licensors retain all rights, title and interest in the application, including its software, interface, design, branding and VOW-created materials. All rights not expressly granted to you are reserved."),
      p("You retain the rights you have in goals, plans, journal entries, reviews, links and other content you submit or create through VOW. You grant VOW only the limited rights needed to host, process and display that content to provide, secure and maintain the features you use, as described in the Terms of Service."),
    ],
  },
  {
    id: "updates-and-compatibility",
    heading: "5. Updates and Compatibility",
    blocks: [
      p("VOW may provide updates, patches, compatibility changes or new versions. Some updates may be needed for continued operation, security or access to particular features. Your device, operating system and app-distribution platform may affect availability and compatibility."),
      p("VOW does not guarantee that every feature will be available on every device or operating-system version."),
    ],
  },
  {
    id: "third-party-components-and-services",
    heading: "6. Third-Party Components and Services",
    blocks: [
      p("The application may rely on operating-system services, app-distribution platforms and third-party services such as authentication, cloud storage, AI processing, notifications, calendar integrations and payment providers. Their own terms and privacy policies may apply to your use of those services."),
      p("This EULA does not replace or modify third-party licence terms that apply to separately licensed software or services."),
    ],
  },
  {
    id: "termination",
    heading: "7. Suspension and Termination",
    blocks: [
      p("This licence remains in effect while you comply with this EULA and the Terms of Service. It ends when you stop using VOW and remove the application, when your account or access is terminated, or when VOW lawfully withdraws the licence."),
      p("If the licence ends, you must stop using the application and delete copies in your possession, except where a copy must be retained by law or is automatically retained by your device or platform under its ordinary processes."),
    ],
  },
  {
    id: "disclaimers",
    heading: "8. Disclaimers",
    blocks: [
      p("To the fullest extent permitted by applicable law, the application is provided on an “as is” and “as available” basis. VOW does not warrant that it will be uninterrupted, error-free, compatible with every device, or suitable for every purpose."),
      p("VOW's AI-assisted plans and suggestions are planning support, not professional medical, legal, financial or other regulated advice. You are responsible for reviewing content and deciding whether it is appropriate for you."),
    ],
  },
  {
    id: "liability",
    heading: "9. Liability",
    blocks: [
      p("Any exclusions or limits of liability that apply to the application are set out in the VOW Terms of Service and are subject to rights that cannot be excluded or limited under applicable law."),
    ],
  },
  {
    id: "contact",
    heading: "10. Contact",
    blocks: [
      ul([
        "General and licence enquiries: " + site.contactEmail,
        "Product and account support: " + site.supportEmail,
      ]),
    ],
  },
];
