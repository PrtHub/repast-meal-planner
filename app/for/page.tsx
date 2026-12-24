import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AppleIcon from "@/components/AppleIcon";
import { useCases } from "@/lib/useCases";
import { OG_IMAGE, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Who Ketoplate Is For — Keto & Low-Carb Personas & Use Cases",
  description:
    "How Ketoplate's planned keto weeks work for busy professionals, GLP-1 patients, athletes, mixed households, beginners and more.",
  alternates: {
    canonical: "/for",
  },
  openGraph: {
    images: [OG_IMAGE],
    title: "Who Ketoplate Is For — Use Cases & Personas",
    description:
      "Explore how Ketoplate solves meal planning for busy professionals, GLP-1 patients, athletes, mixed-diet couples, and metabolic health.",
    url: `${SITE.url}/for`,
  },
};

export default function ForIndexPage() {
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Who Ketoplate Is For — Keto & Low-Carb Personas & Use Cases",
    description:
      "How Ketoplate's planned keto weeks work for busy professionals, GLP-1 patients, athletes, mixed households, beginners and more.",
    url: `${SITE.url}/for`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: useCases.length,
      itemListElement: useCases.map((uc, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${SITE.url}/for/${uc.slug}`,
        name: uc.title,
      })),
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}` },
      { "@type": "ListItem", position: 2, name: "Who It's For", item: `${SITE.url}/for` },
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

      <main className="max-w-6xl mx-auto px-6 py-16 sm:py-20">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[12px] text-[#4a5b50] mb-6">
          <Link href="/" className="hover:text-[#14281d]">Home</Link>
          <span>/</span>
          <span className="text-[#14281d] font-medium">Who It&apos;s For</span>
        </nav>

        {/* Header Section */}
        <div className="max-w-3xl mb-16">
          <span className="text-[11px] font-bold uppercase tracking-[1.4px] text-[#1e7a46] block mb-2">
            WHO IT&apos;S FOR
          </span>
          <h1 className="text-[44px] sm:text-[56px] font-serif-display font-normal tracking-[-1px] leading-[1.05] text-[#14281d] mb-4">
            Nutrition Engineered for Your Exact Life Constraints
          </h1>
          <p className="text-[16px] sm:text-[18px] leading-[28px] text-[#4a5b50]">
            One generic diet formula cannot fit a night-shift nurse, an Ironman triathlete, a GLP-1 patient protecting muscle, and a busy parent cooking for a non-keto spouse. Ketoplate solves your week around your real-world parameters.
          </p>
        </div>

        {/* Use Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-18">
          {useCases.map((uc) => (
            <Link
              key={uc.slug}
              href={`/for/${uc.slug}`}
              className="group p-7 sm:p-8 rounded-[26px] bg-white border border-[#dfe6da] shadow-xs hover:shadow-md hover:border-[#1e7a46]/40 transition-all flex flex-col justify-between block"
            >
              <div>
                {/* Meta Badge Bar */}
                <div className="flex items-center justify-between gap-3 text-[12px] text-[#4a5b50] mb-3.5">
                  <span className="font-semibold text-[#1e7a46] uppercase tracking-[1.2px] text-[11px]">
                    {uc.category}
                  </span>
                  <span className="text-[11px] font-medium bg-[#eff3eb] text-[#4a5b50] px-2.5 py-0.5 rounded-full">
                    {uc.readingTime}
                  </span>
                </div>

                {/* Target Persona Tagline */}
                <p className="text-[12px] font-medium text-[#5b6b61] uppercase tracking-[0.8px] mb-2">
                  For: {uc.targetAudience}
                </p>

                {/* Title */}
                <h2 className="text-[22px] sm:text-[25px] font-serif-display font-normal text-[#14281d] mb-3 leading-snug group-hover:text-[#1e7a46] transition-colors">
                  {uc.title}
                </h2>

                {/* Subtitle / Excerpt */}
                <p className="text-[14px] sm:text-[15px] leading-[23px] text-[#4a5b50] mb-6">
                  {uc.subtitle}
                </p>

                {/* Hero Metrics Preview */}
                <div className="grid grid-cols-3 gap-2 p-3.5 rounded-[16px] bg-[#f7f9f4] border border-[#e8eee4] mb-6">
                  {uc.heroMetrics.map((metric, mIdx) => (
                    <div key={mIdx} className="text-center">
                      <div className="text-[13px] sm:text-[14px] font-bold text-[#14281d] font-serif-display">
                        {metric.value}
                      </div>
                      <div className="text-[10px] text-[#5b6b61] leading-tight mt-0.5">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer Link */}
              <div className="pt-2 border-t border-[#eef2ea] flex items-center justify-between">
                <span className="text-[13px] font-bold text-[#1e7a46] group-hover:text-[#17613a] transition-colors inline-flex items-center gap-1.5">
                  View persona blueprint →
                </span>
                <span className="text-[11px] text-[#5b6b61]">
                  {uc.sampleMealPlan.length} verified meals included
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="p-8 sm:p-12 rounded-[28px] bg-[#14281d] text-[#f5f7f2] text-center shadow-lg">
          <span className="text-[10px] font-bold uppercase tracking-[1.4px] text-[#1e7a46] block mb-2">
            ON-DEVICE CONSTRAINT SATISFACTION
          </span>
          <h3 className="text-[28px] sm:text-[36px] font-serif-display font-normal mb-3 leading-tight">
            Stop forcing your life into generic diet apps.
          </h3>
          <p className="text-[15px] text-[#a9b8ad] max-w-lg mx-auto mb-7 leading-relaxed">
            Ketoplate models whole-week diets as a mathematical system tailored to your schedule, family dynamics, and metabolic requirements on your iPhone.
          </p>
          <a
            href="https://apps.apple.com/app/id6807802664"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full btn-primary text-[14px] font-medium"
          >
            <AppleIcon className="w-4 h-4 fill-current shrink-0" />
            <span>Download Ketoplate for iPhone</span>
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
