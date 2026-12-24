import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AppleIcon from "@/components/AppleIcon";
import { articles } from "@/lib/articles";
import { OG_IMAGE, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog & Essays",
  description:
    "Essays on keto, why food logging fails, and how to plan a week of meals that fits your carb cap.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    images: [OG_IMAGE],
    title: "Blog & Essays — Ketoplate",
    description:
      "Essays on keto, why food logging fails, and how to plan a week of meals that fits your carb cap.",
    url: `${SITE.url}/blog`,
  },
};

export default function BlogIndexPage() {
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Blog & Essays — Ketoplate",
    description:
      "Essays on keto, why food logging fails, and how to plan a week of meals that fits your carb cap.",
    url: `${SITE.url}/blog`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: articles.length,
      itemListElement: articles.map((article, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${SITE.url}/blog/${article.slug}`,
        name: article.title,
      })),
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE.url}/blog` },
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
          <span className="text-[#14281d] font-medium">Blog</span>
        </nav>

        <div className="max-w-2xl mb-14">
          <span className="text-[11px] font-bold uppercase tracking-[1.4px] text-[#1e7a46] block mb-2">
            ESSAYS & INSIGHTS
          </span>
          <h1 className="text-[44px] sm:text-[56px] font-serif-display font-normal tracking-[-1px] leading-[1.05] text-[#14281d] mb-4">
            Ketoplate Engineering & Philosophy
          </h1>
          <p className="text-[16px] sm:text-[17px] leading-[26px] text-[#4a5b50]">
            Why we plan first instead of logging after, why the app says no to impossible rules, and why
            traditional food diaries fail so many people on keto.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="group p-7 sm:p-8 rounded-[24px] bg-white border border-[#dfe6da] shadow-sm hover:shadow-md hover:border-[#1e7a46]/40 transition-all flex flex-col justify-between block"
            >
              <div>
                <div className="flex items-center gap-3 text-[12px] text-[#4a5b50] mb-3">
                  <span className="font-semibold text-[#1e7a46] uppercase tracking-[1.2px]">
                    {article.category}
                  </span>
                  <span>·</span>
                  <span>{article.readingTime}</span>
                  <span>·</span>
                  <span>{article.publishedDate}</span>
                </div>

                <h2 className="text-[22px] sm:text-[24px] font-serif-display font-normal text-[#14281d] mb-3 leading-snug group-hover:text-[#1e7a46] transition-colors">
                  {article.title}
                </h2>

                <p className="text-[14px] sm:text-[15px] leading-[23px] text-[#4a5b50] mb-6">
                  {article.excerpt}
                </p>
              </div>

              <div className="pt-2">
                <span className="text-[13px] font-bold text-[#1e7a46] group-hover:text-[#17613a] transition-colors inline-flex items-center gap-1.5">
                  Read essay →
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="p-8 rounded-[24px] bg-[#14281d] text-[#f5f7f2] text-center">
          <span className="text-[10px] font-bold uppercase tracking-[1.4px] text-[#1e7a46] block mb-2">
            THE KETOPLATE ENGINE
          </span>
          <h3 className="text-[24px] sm:text-[30px] font-serif-display font-normal mb-3">
            Stop deciding what to cook every day.
          </h3>
          <p className="text-[14px] text-[#a9b8ad] max-w-md mx-auto mb-6">
            Get a week of keto meals under your carb cap, with one shopping list for all of it.
          </p>
          <a
            href="https://apps.apple.com/app/id6807802664"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full btn-primary text-[14px]"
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
