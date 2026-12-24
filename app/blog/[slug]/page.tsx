import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AppleIcon from "@/components/AppleIcon";
import { articles, getArticleBySlug } from "@/lib/articles";
import { OG_IMAGE, SITE } from "@/lib/site";

interface ArticlePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: `/blog/${article.slug}`,
    },
    openGraph: {
      images: [OG_IMAGE],
      title: article.title,
      description: article.excerpt,
      url: `${SITE.url}/blog/${article.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
    },
  };
}

export default async function SingleArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const isoDate = new Date(article.publishedDate).toISOString().split("T")[0];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.title,
    "description": article.excerpt,
    "articleSection": article.category,
    "datePublished": isoDate,
    "dateModified": isoDate,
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
      { "@type": "ListItem", "position": 2, "name": "Blog", "item": `${SITE.url}/blog` },
      { "@type": "ListItem", "position": 3, "name": article.title, "item": `${SITE.url}/blog/${article.slug}` },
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
          <Link href="/blog" className="hover:text-[#14281d]">Blog</Link>
          <span>/</span>
          <span className="text-[#14281d] font-medium truncate">{article.title}</span>
        </nav>

        {/* Header */}
        <header className="mb-10">
          <div className="flex items-center gap-2 text-[12px] text-[#4a5b50] mb-3">
            <span className="font-bold text-[#1e7a46] uppercase tracking-[1.4px]">
              {article.category}
            </span>
            <span>·</span>
            <span>{article.readingTime}</span>
            <span>·</span>
            <span>{article.publishedDate}</span>
          </div>

          <h1 className="text-[36px] sm:text-[48px] font-serif-display font-normal tracking-[-1px] leading-[1.08] text-[#14281d] mb-4">
            {article.title}
          </h1>

          <p className="text-[17px] leading-[27px] text-[#4a5b50]">
            {article.excerpt}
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
            {article.content.intro}
          </p>

          {article.content.sections.map((section, idx) => (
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

          {/* Conclusion */}
          <div className="p-6 rounded-[20px] bg-white border border-[#dfe6da] shadow-sm mt-8">
            <span className="text-[10px] font-bold uppercase tracking-[1.4px] text-[#1e7a46] block mb-2">
              THE BOTTOM LINE
            </span>
            <p className="text-[15px] font-bold text-[#14281d] leading-snug">
              {article.content.conclusion}
            </p>
          </div>

          {/* App Bridge Hook - Natural & Contextual per Article */}
          <div className="p-8 sm:p-10 rounded-[28px] bg-[#14281d] text-[#f5f7f2] text-center mt-14 shadow-lg">
            <span className="text-[10px] font-bold uppercase tracking-[1.4px] text-[#1e7a46] block mb-2">
              {article.cta?.eyebrow ?? "ON-DEVICE KETOPLATE APP"}
            </span>
            <h3 className="text-[26px] sm:text-[34px] font-serif-display font-normal mb-3 leading-snug">
              {article.cta?.title ?? "Plan first. Skip the food diary."}
            </h3>
            <p className="text-[14px] sm:text-[15px] text-[#a9b8ad] max-w-lg mx-auto mb-7 leading-relaxed">
              {article.cta?.description ??
                "Ketoplate plans a week of keto meals under your carb cap, with one shopping list. No account to make."}
            </p>
            <a
              href={article.cta?.buttonLink ?? "https://apps.apple.com/app/id6807802664"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full btn-primary text-[14px] font-medium"
            >
              <AppleIcon className="w-4 h-4 fill-current shrink-0" />
              <span>{article.cta?.buttonText ?? "Download Ketoplate for iPhone"}</span>
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
