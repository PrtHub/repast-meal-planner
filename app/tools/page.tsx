import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AppleIcon from "@/components/AppleIcon";
import { OG_IMAGE, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Interactive Planning Tools",
  description:
    "Free interactive planning utilities from Ketoplate: Calculate your net carb ceiling, test diet constraint feasibility, and estimate cook-session grocery savings.",
  alternates: {
    canonical: "/tools",
  },
  openGraph: {
    images: [OG_IMAGE],
    title: "Interactive Planning Tools — Ketoplate",
    description:
      "Calculate your net carb ceiling, test dietary feasibility, and estimate cook-session grocery savings.",
    url: `${SITE.url}/tools`,
  },
};

const tools = [
  {
    slug: "carb-budget-calculator",
    title: "Carb Ceiling & Macro Budget Calculator",
    description:
      "Calculate your Mifflin–St Jeor BMR, protein floor (1.4–2.2g/kg), and exact net carb limit across 5 diets (Keto 20g, Low-Carb 75g, High-Protein, Paleo, Mediterranean).",
    badge: "Interactive Calculator",
    linkText: "Calculate your ceiling →",
  },
  {
    slug: "electrolyte-calculator",
    title: "Keto Electrolyte & Mineral Solver",
    description:
      "Calculate exact elemental milligrams of Sodium, Potassium, and Magnesium adjusted for your net carb ceiling and sweat rate, with kitchen translations to salt and whole foods.",
    badge: "Renal Mineral Model",
    linkText: "Solve your electrolytes →",
  },
  {
    slug: "net-carb-converter",
    title: "True Net Carb & Sugar Alcohol Converter",
    description:
      "Unmask deceptive keto food packaging. Compare claimed net carbs against true metabolic impact, polyol glycemic absorption, and osmotic distress risk.",
    badge: "Label Deception Audit",
    linkText: "Convert true net carbs →",
  },
  {
    slug: "fasting-window-solver",
    title: "Intermittent Fasting & Macro Window Solver",
    description:
      "Calculate your 40/60 asymmetric meal distribution and circadian timeline for 16:8, 18:6, or OMAD to hit your protein floor without afternoon brain fog.",
    badge: "Chrono-Nutrition",
    linkText: "Solve fasting window →",
  },
  {
    slug: "feasibility-checker",
    title: "Constraint Feasibility Checker",
    description:
      "Test whether your weeknight prep time, diet type, and ingredient exclusions create an impossible mathematical clash or a fully servable 7-day plan.",
    badge: "Diagnostic Tool",
    linkText: "Check your constraints →",
  },
  {
    slug: "leftover-calculator",
    title: "Leftover & Cook Session Savings Calculator",
    description:
      "See how counting whole cooks instead of individual sittings cuts benchmark grocery basket weight in half and eliminates refrigerator food waste.",
    badge: "Savings Model",
    linkText: "Estimate grocery savings →",
  },
];

export default function ToolsIndexPage() {
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Interactive Planning Tools — Ketoplate",
    description:
      "Free interactive planning utilities from Ketoplate: Calculate your net carb ceiling, test diet constraint feasibility, and estimate cook-session grocery savings.",
    url: `${SITE.url}/tools`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: tools.length,
      itemListElement: tools.map((tool, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${SITE.url}/tools/${tool.slug}`,
        name: tool.title,
      })),
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}` },
      { "@type": "ListItem", position: 2, name: "Tools", item: `${SITE.url}/tools` },
    ],
  };

  return (
    <div className="min-h-screen bg-[#f5f7f2] text-[#14281d]">
      <Navbar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <main className="max-w-5xl mx-auto px-6 py-16 sm:py-20">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[12px] text-[#4a5b50] mb-6">
          <Link href="/" className="hover:text-[#14281d]">Home</Link>
          <span>/</span>
          <span className="text-[#14281d] font-medium">Tools</span>
        </nav>

        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e6f1da] text-[#17613a] text-[11px] font-bold uppercase tracking-[1.4px] mb-4">
            <span>PLANNING UTILITIES</span>
          </div>
          <h1 className="text-[44px] sm:text-[56px] font-serif-display font-normal tracking-[-1px] leading-[1.05] text-[#14281d] mb-4">
            Interactive Planning Tools
          </h1>
          <p className="text-[16px] sm:text-[17px] leading-[26px] text-[#4a5b50]">
            Free calculators for your carb cap, electrolytes, fasting window and more. No sign-up,
            nothing saved.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {tools.map((tool) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="group p-7 sm:p-8 rounded-[24px] bg-white border border-[#dfe6da] shadow-sm flex flex-col justify-between hover:shadow-md hover:border-[#1e7a46]/40 transition-all block"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[1.4px] text-[#1e7a46] block mb-3">
                  {tool.badge}
                </span>
                <h2 className="text-[22px] sm:text-[24px] font-serif-display font-normal text-[#14281d] mb-3 leading-snug group-hover:text-[#1e7a46] transition-colors">
                  {tool.title}
                </h2>
                <p className="text-[14px] sm:text-[15px] leading-[23px] text-[#4a5b50] mb-6">
                  {tool.description}
                </p>
              </div>

              <div className="pt-2">
                <span className="text-[13px] font-bold text-[#1e7a46] group-hover:text-[#17613a] transition-colors inline-flex items-center gap-1.5">
                  {tool.linkText}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Bridge banner */}
        <div className="p-8 sm:p-10 rounded-[24px] bg-[#14281d] text-[#f5f7f2] text-center max-w-3xl mx-auto">
          <span className="text-[10px] font-bold uppercase tracking-[1.4px] text-[#1e7a46] block mb-2">
            ON-DEVICE AUTOMATION
          </span>
          <h2 className="text-[28px] sm:text-[36px] font-serif-display font-normal mb-3">
            Your entire week, decided in two minutes.
          </h2>
          <p className="text-[15px] text-[#a9b8ad] max-w-xl mx-auto mb-6">
            Ketoplate connects your biometrics, carb ceilings, leftover chains, and aisle-grouped
            groceries into a unified plan on your iPhone.
          </p>
          <a
            href="https://apps.apple.com/app/id6807802664"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full btn-primary text-[14px]"
          >
            <AppleIcon className="w-4 h-4 fill-current shrink-0" />
            <span>Get Ketoplate for iPhone</span>
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
