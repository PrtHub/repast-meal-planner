import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AppleIcon from "@/components/AppleIcon";
import { useCases, getUseCaseBySlug } from "@/lib/useCases";
import { OG_IMAGE, SITE } from "@/lib/site";

interface UseCasePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return useCases.map((uc) => ({
    slug: uc.slug,
  }));
}

export async function generateMetadata({ params }: UseCasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const uc = getUseCaseBySlug(slug);

  if (!uc) {
    return {
      title: "Use Case Not Found",
    };
  }

  return {
    title: { absolute: uc.title },
    description: uc.subtitle,
    alternates: {
      canonical: `/for/${uc.slug}`,
    },
    openGraph: {
      images: [OG_IMAGE],
      title: uc.title,
      description: uc.subtitle,
      url: `${SITE.url}/for/${uc.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: uc.title,
      description: uc.subtitle,
    },
  };
}

export default async function SingleUseCasePage({ params }: UseCasePageProps) {
  const { slug } = await params;
  const uc = getUseCaseBySlug(slug);

  if (!uc) {
    notFound();
  }

  // Schema.org Article
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: uc.title,
    description: uc.subtitle,
    articleSection: uc.category,
    datePublished: "2026-09-04",
    dateModified: "2026-09-25",
    author: {
      "@type": "Organization",
      name: "Ketoplate",
      url: `${SITE.url}`,
    },
    publisher: {
      "@type": "Organization",
      name: "Ketoplate",
      url: `${SITE.url}`,
    },
  };

  // Schema.org FAQPage for Google Rich Snippets
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: uc.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}` },
      { "@type": "ListItem", position: 2, name: "Who It's For", item: `${SITE.url}/for` },
      { "@type": "ListItem", position: 3, name: uc.title, item: `${SITE.url}/for/${uc.slug}` },
    ],
  };

  return (
    <div className="min-h-screen bg-[#f5f7f2] text-[#14281d]">
      <Navbar />

      <main className="max-w-4xl mx-auto px-6 py-14 sm:py-20">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[12px] text-[#4a5b50] mb-6">
          <Link href="/" className="hover:text-[#14281d]">Home</Link>
          <span>/</span>
          <Link href="/for" className="hover:text-[#14281d]">Who It&apos;s For</Link>
          <span>/</span>
          <span className="text-[#14281d] font-medium truncate">{uc.title}</span>
        </nav>

        {/* Header */}
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#4a5b50] mb-3">
            <span className="font-bold text-[#1e7a46] uppercase tracking-[1.4px]">
              {uc.category}
            </span>
            <span>·</span>
            <span>{uc.readingTime}</span>
            <span>·</span>
            <span className="bg-[#e8eee4] text-[#33463a] px-2.5 py-0.5 rounded-full font-medium text-[11px]">
              Target: {uc.targetAudience}
            </span>
          </div>

          <h1 className="text-[34px] sm:text-[46px] font-serif-display font-normal tracking-[-1px] leading-[1.1] text-[#14281d] mb-4">
            {uc.title}
          </h1>

          <p className="text-[17px] sm:text-[18px] leading-[28px] text-[#4a5b50]">
            {uc.subtitle}
          </p>
        </header>

        {/* Hero Metrics Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 sm:p-6 rounded-[22px] bg-white border border-[#dfe6da] shadow-xs mb-12">
          {uc.heroMetrics.map((metric, idx) => (
            <div key={idx} className="text-center sm:text-left sm:border-r last:border-r-0 border-[#eef2ea] sm:pr-4">
              <div className="text-[24px] sm:text-[28px] font-bold text-[#14281d] font-serif-display leading-tight">
                {metric.value}
              </div>
              <div className="text-[12px] font-medium text-[#5b6b61] uppercase tracking-[0.6px] mt-1">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />

        {/* Pain Points vs Ketoplate Solution Matrix */}
        <div className="mb-14">
          <h2 className="text-[22px] sm:text-[26px] font-serif-display font-normal text-[#14281d] mb-6">
            The Friction vs. The Constraint Solver
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* The Old Problem */}
            <div className="p-6 rounded-[20px] bg-[#f9fbf7] border border-[#d8e8c8]">
              <span className="text-[10px] font-bold uppercase tracking-[1.4px] text-[#b83b3b] block mb-3">
                THE TRADITIONAL FRICTION
              </span>
              <div className="space-y-4">
                {uc.painPoints.map((item, idx) => (
                  <div key={idx}>
                    <h3 className="text-[15px] font-bold text-[#14281d] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-[13px] sm:text-[14px] leading-relaxed text-[#4a5b50]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Ketoplate Solution */}
            <div className="p-6 rounded-[20px] bg-[#f4f7f2] border border-[#d2e0cf]">
              <span className="text-[10px] font-bold uppercase tracking-[1.4px] text-[#1e7a46] block mb-3">
                HOW KETOPLATE SOLVES IT
              </span>
              <div className="space-y-4">
                {uc.theKetoplateSolution.map((item, idx) => (
                  <div key={idx}>
                    <h3 className="text-[15px] font-bold text-[#14281d] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-[13px] sm:text-[14px] leading-relaxed text-[#526456]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sample Day Meal Matrix */}
        <div className="mb-14">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[22px] sm:text-[26px] font-serif-display font-normal text-[#14281d]">
              Verified Persona Meal Architecture
            </h2>
            <span className="text-[11px] font-bold uppercase tracking-[1px] text-[#1e7a46] bg-[#eef6e6] px-3 py-1 rounded-full">
              Sample day
            </span>
          </div>
          <p className="text-[14px] text-[#4a5b50] mb-5">
            An example day of the kind Ketoplate plans for this profile, kept under 20g net carbs, with nothing to log.
          </p>

          <div className="overflow-hidden rounded-[20px] bg-white border border-[#dfe6da] shadow-xs divide-y divide-[#eef2ea]">
            {uc.sampleMealPlan.map((meal, mIdx) => (
              <div key={mIdx} className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[1.4px] text-[#1e7a46] block mb-1">
                    {meal.mealName}
                  </span>
                  <div className="text-[16px] font-medium text-[#14281d]">
                    {meal.dish}
                  </div>
                </div>
                <div className="flex items-center gap-4 text-[13px] shrink-0">
                  <span className="font-mono text-[#33463a] bg-[#f1f5ee] px-3 py-1 rounded-lg">
                    {meal.macros}
                  </span>
                  <span className="text-[#5b6b61] text-[12px]">
                    ⏱ {meal.prepTime}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Content Sections */}
        <div className="space-y-8 text-[16px] leading-[27px] text-[#14281d] mb-14">
          {uc.contentSections.map((section, idx) => (
            <section key={idx} className="space-y-3">
              <h2 className="text-[24px] font-serif-display font-normal text-[#14281d] pt-2">
                {section.heading}
              </h2>
              {section.body.map((paragraph, pIdx) => (
                <p key={pIdx} className="text-[#4a5b50]">
                  {paragraph}
                </p>
              ))}
              {section.pullquote && (
                <blockquote className="my-5 p-5 rounded-[16px] bg-[#eef2ea] border-l-4 border-[#1e7a46] text-[16px] font-serif-display italic text-[#14281d]">
                  &ldquo;{section.pullquote}&rdquo;
                </blockquote>
              )}
            </section>
          ))}
        </div>

        {/* Persona FAQs (FAQPage schema connected) */}
        <div className="mb-14">
          <h2 className="text-[22px] sm:text-[26px] font-serif-display font-normal text-[#14281d] mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {uc.faq.map((faqItem, fIdx) => (
              <div key={fIdx} className="p-6 rounded-[20px] bg-white border border-[#dfe6da] shadow-xs">
                <h3 className="text-[16px] font-bold text-[#14281d] mb-2">
                  {faqItem.question}
                </h3>
                <p className="text-[14px] leading-relaxed text-[#4a5b50]">
                  {faqItem.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Context-Tailored App Bridge CTA */}
        <div className="p-8 sm:p-10 rounded-[28px] bg-[#14281d] text-[#f5f7f2] text-center shadow-lg">
          <span className="text-[10px] font-bold uppercase tracking-[1.4px] text-[#1e7a46] block mb-2">
            {uc.cta.eyebrow}
          </span>
          <h3 className="text-[26px] sm:text-[34px] font-serif-display font-normal mb-3 leading-snug">
            {uc.cta.title}
          </h3>
          <p className="text-[14px] sm:text-[15px] text-[#a9b8ad] max-w-lg mx-auto mb-7 leading-relaxed">
            {uc.cta.description}
          </p>
          <a
            href="https://apps.apple.com/app/id6807802664"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full btn-primary text-[14px] font-medium"
          >
            <AppleIcon className="w-4 h-4 fill-current shrink-0" />
            <span>{uc.cta.buttonText}</span>
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
