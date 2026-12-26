import { pageHead } from "@/lib/seo";
import { Link, createFileRoute } from "@tanstack/react-router";
import { site } from "@/content/site";

export const Route = createFileRoute("/legal")({
  head: () => pageHead({
    path: "/legal",
    title: "VOW - Legal",
    description: "VOW's Privacy Policy, Terms of Service, End User Licence Agreement and copyright information.",
  }),
  component: LegalIndex,
});

const documents = [
  { title: "Privacy Policy", description: "How VOW handles account, planning, integration, analytics and other personal information.", to: "/privacy-policy" },
  { title: "Terms of Service", description: "The rules and conditions governing use of VOW, subscriptions, content, AI-assisted features and connected services.", to: "/terms-and-services" },
  { title: "End User Licence Agreement", description: "The licence governing installation and personal use of the VOW application.", to: "/eula" },
  { title: "Copyright and intellectual property", description: "Ownership, permitted use and how to report an intellectual-property concern.", to: "/copyright" },
  { title: "Account deletion", description: "Request account deletion online or from the VOW app, with a 14-day grace period.", to: "/account-deletion" },
  { title: "Support", description: "Get help with VOW, report a bug, send feedback or contact the team.", to: "/support" },
] as const;

function LegalIndex() {
  return <>
    <header className="border-b border-vow-border vow-surface-grey">
      <div className="container-site py-20 sm:py-24">
        <p className="vow-label">VOW / Legal</p>
        <h1 className="mt-4 max-w-4xl text-5xl leading-none sm:text-7xl">Legal documents.</h1>
        <p className="mt-7 max-w-2xl text-lg leading-7 text-vow-muted">Official VOW documentation for privacy, use of the service, application licensing and copyright.</p>
      </div>
    </header>
    <main className="vow-section-grey py-14 sm:py-20">
      <div className="container-site">
      <div className="grid border-y border-vow-border md:grid-cols-2">
        {documents.map((document, index) => (
          <Link key={document.to} to={document.to} className="group border-b border-vow-border bg-vow-bg p-7 transition-colors hover:bg-vow-surface/70 md:p-10 md:[&:nth-child(odd)]:border-r">
            <span className="font-mono text-xs text-vow-muted">0{index + 1}</span>
            <h2 className="mt-12 text-3xl leading-none sm:text-4xl">{document.title}</h2>
            <p className="mt-5 max-w-md leading-7 text-vow-muted">{document.description}</p>
            <span className="mt-8 block text-xl transition-transform group-hover:translate-x-2">→</span>
          </Link>
        ))}
      </div>
      <div className="mt-12 border border-vow-border vow-section-grey p-6 sm:p-8">
        <p className="vow-label">Document status</p>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-vow-muted">Effective {site.policy.effectiveDate}. Last updated {site.policy.lastUpdated}. These documents are published on the VOW website so users can access the current version before and during use of the service.</p>
      </div>
      </div>
    </main>
  </>;
}
