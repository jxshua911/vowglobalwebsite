import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { copyrightIntro, copyrightSections } from "@/content/copyright";
import { site } from "@/content/site";

export const Route = createFileRoute("/copyright")({
  head: () => pageHead({
    path: "/copyright",
    title: "Copyright and Intellectual Property | VOW",
    description: "Learn about VOW's intellectual property and how to report a copyright or other rights concern.",
  }),
  component: CopyrightPage,
});

function CopyrightPage() {
  return (
    <LegalPage
      eyebrow="VOW / Copyright and Intellectual Property"
      title="Copyright, clearly stated."
      intro={copyrightIntro}
      dates={[
        { label: "Effective date", value: site.policy.effectiveDate },
        { label: "Last updated", value: site.policy.lastUpdated },
      ]}
      sections={copyrightSections}
    />
  );
}
