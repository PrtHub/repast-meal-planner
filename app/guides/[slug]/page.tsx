import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AppleIcon from "@/components/AppleIcon";
import { guides, getGuideBySlug } from "@/lib/guides";
import { OG_IMAGE, SITE } from "@/lib/site";

interface GuidePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return guides.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    return {
      title: "Guide Not Found",
    };
  }

  return {
    title: guide.title,
    description: guide.description,
    alternates: {
      canonical: `/guides/${guide.slug}`,
    },
    openGraph: {
      images: [OG_IMAGE],
      title: guide.title,
      description: guide.description,
      url: `${SITE.url}/guides/${guide.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: guide.title,
      description: guide.description,
    },
  };
}

export default async function SingleGuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": guide.title,
    "description": guide.description,
    "articleSection": guide.category,
    "datePublished": "2026-09-01",
    "dateModified": "2026-09-25",
    "author": {
      "@type": "Organization",
      "name": "Ketoplate",
      "url": `${SITE.url}`,
    },
    "publisher": {
      "@type": "Organization",
      "name": "Ketoplate",
      "url": `${SITE.url}`,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE.url}` },
      { "@type": "ListItem", "position": 2, "name": "Guides", "item": `${SITE.url}/guides` },
      { "@type": "ListItem", "position": 3, "name": guide.title, "item": `${SITE.url}/guides/${guide.slug}` },
    ],
  };

  return (
    <div className="min-h-screen bg-[#f5f7f2] text-[#14281d]">
      <Navbar />

      <main className="max-w-3xl mx-auto px-6 py-14 sm:py-20">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[12px] text-[#4a5b50] mb-6">
          <Link href="/" className="hover:text-[#14281d]">Home</Link>
          <span>/</span>
          <Link href="/guides" className="hover:text-[#14281d]">Guides</Link>
          <span>/</span>
          <span className="text-[#14281d] font-medium truncate">{guide.title}</span>
        </nav>

        {/* Header */}
        <header className="mb-10">
          <div className="flex items-center gap-2 text-[12px] text-[#4a5b50] mb-3">
            <span className="font-bold text-[#1e7a46] uppercase tracking-[1.4px]">
              {guide.category}
            </span>
            <span>·</span>
            <span>{guide.readingTime}</span>
            <span>·</span>
            <span>{guide.publishedDate}</span>
          </div>

          <h1 className="text-[38px] sm:text-[50px] font-serif-display font-normal tracking-[-1px] leading-[1.06] text-[#14281d] mb-4">
            {guide.title}
          </h1>

          <p className="text-[17px] sm:text-[18px] leading-[28px] text-[#4a5b50]">
            {guide.subtitle}
          </p>
        </header>

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />

        {/* Content */}
        <div className="space-y-8 text-[16px] leading-[26px] text-[#14281d]">
          <p className="text-[17px] leading-[27px] font-medium text-[#14281d] pb-2 border-b border-[#dfe6da]">
            {guide.content.intro}
          </p>

          {guide.content.sections.map((section, idx) => (
            <section key={idx} className="space-y-3">
              <h2 className="text-[24px] font-serif-display font-normal text-[#14281d] pt-2">
                {section.heading}
              </h2>
              {section.body.map((paragraph, pIdx) => (
                <p key={pIdx} className="text-[#4a5b50]">
                  {paragraph}
                </p>
              ))}
              {section.highlight && (
                <div className="my-4 p-4 rounded-[14px] bg-[#e6f1da] border-l-4 border-[#1e7a46] text-[14px] font-medium text-[#17613a]">
                  {section.highlight}
                </div>
              )}
            </section>
          ))}

          {/* Key Takeaway Box */}
          <div className="p-6 rounded-[20px] bg-white border border-[#dfe6da] shadow-sm mt-8">
            <span className="text-[10px] font-bold uppercase tracking-[1.4px] text-[#1e7a46] block mb-2">
              KEY TAKEAWAY
            </span>
            <p className="text-[15px] font-bold text-[#14281d] leading-snug">
              {guide.content.takeaway}
            </p>
          </div>

          {/* App Bridge Hook - Natural & Contextual per Guide */}
          <div className="p-8 sm:p-10 rounded-[28px] bg-[#14281d] text-[#f5f7f2] text-center mt-14 shadow-lg">
            <span className="text-[10px] font-bold uppercase tracking-[1.4px] text-[#1e7a46] block mb-2">
              {guide.cta?.eyebrow ?? "AUTOMATE YOUR PLANNING"}
            </span>
            <h3 className="text-[26px] sm:text-[34px] font-serif-display font-normal mb-3 leading-snug">
              {guide.cta?.title ?? "Put these principles on autopilot."}
            </h3>
            <p className="text-[14px] sm:text-[15px] text-[#a9b8ad] max-w-lg mx-auto mb-7 leading-relaxed">
              {guide.cta?.description ??
                "Ketoplate plans your week under your carb cap, plans leftovers in, and sorts one shopping list by aisle. No account to make."}
            </p>
            <a
              href={guide.cta?.buttonLink ?? "https://apps.apple.com/app/id6807802664"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full btn-primary text-[14px] font-medium"
            >
              <AppleIcon className="w-4 h-4 fill-current shrink-0" />
              <span>{guide.cta?.buttonText ?? "Download Ketoplate for iPhone"}</span>
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
