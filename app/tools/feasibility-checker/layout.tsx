import type { Metadata } from "next";
import { OG_IMAGE, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free Diet Constraint Feasibility Checker",
  description:
    "Test whether your dietary constraints — prep time, ingredient exclusions, carb ceiling, and protein target — are mathematically achievable before wasting a week on an impossible meal plan. Free.",
  alternates: {
    canonical: "/tools/feasibility-checker",
  },
  openGraph: {
    images: [OG_IMAGE],
    title: "Free Diet Constraint Feasibility Checker — Ketoplate",
    description:
      "Test whether your weeknight prep time, diet type, and exclusions create an impossible clash or a fully servable 7-day plan.",
    url: `${SITE.url}/tools/feasibility-checker`,
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Diet Constraint Feasibility Checker",
    description:
      "Test whether your weeknight prep time, diet type, and exclusions create an impossible clash or a fully servable 7-day plan.",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}` },
    { "@type": "ListItem", position: 2, name: "Tools", item: `${SITE.url}/tools` },
    { "@type": "ListItem", position: 3, name: "Feasibility Checker", item: `${SITE.url}/tools/feasibility-checker` },
  ],
};

const howToJsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to Check If Your Keto Diet Constraints Are Feasible",
  description:
    "Input your dietary constraints to test whether a viable 7-day meal plan is mathematically possible.",
  step: [
    { "@type": "HowToStep", name: "Choose what you eat", text: "Pick everything, no red meat, pescatarian or vegetarian." },
    { "@type": "HowToStep", name: "Set your cooking time", text: "Choose 15, 20 or 30 minutes, an hour, or no limit." },
    { "@type": "HowToStep", name: "Leave things out", text: "Leave out eggs, dairy or tree nuts, or never see mushrooms." },
    { "@type": "HowToStep", name: "Choose leftovers", text: "Cook once and eat twice, or something new at each meal." },
    { "@type": "HowToStep", name: "Read the answer", text: "See whether the app could plan a varied week, and if not, the one rule to loosen." },
  ],
};

export default function FeasibilityCheckerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
      />
      {children}
    </>
  );
}
