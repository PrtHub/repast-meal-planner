import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AppIcon from "@/components/AppIcon";

export const metadata = {
  title: "Page Not Found",
  description:
    "The page you're looking for doesn't exist or has been moved. Explore Ketoplate's free keto planning tools, guides, and blog.",
};

export default function NotFoundPage() {
  const suggestions = [
    {
      href: "/tools",
      label: "Interactive Planning Tools",
      description: "6 free calculators for carb ceilings, electrolytes, net carbs, fasting windows, and more.",
    },
    {
      href: "/guides",
      label: "Keto & Low-Carb Guides",
      description: "14 reference guides on macro math, electrolyte targets, grocery logistics, and kitchen workflow.",
    },
    {
      href: "/blog",
      label: "Engineering Blog",
      description: "Essays on keto, why food logging fails, and planning a week that fits your carb cap.",
    },
    {
      href: "/for",
      label: "Who Ketoplate Is For",
      description: "14 persona blueprints with verified meal plans for busy professionals, athletes, GLP-1 patients, and more.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f7f2] text-[#14281d]">
      <Navbar />

      <main className="max-w-3xl mx-auto px-6 py-20 sm:py-28">
        {/* Header */}
        <div className="text-center mb-14">
          <AppIcon className="w-14 h-14 rounded-[14px] shadow-sm mx-auto mb-5" />
          <span className="text-[11px] font-bold uppercase tracking-[1.4px] text-[#1e7a46] block mb-3">
            PAGE NOT FOUND
          </span>
          <h1 className="text-[48px] sm:text-[64px] font-serif-display font-normal tracking-[-1.5px] leading-[1.02] text-[#14281d] mb-4">
            404
          </h1>
          <p className="text-[17px] sm:text-[18px] leading-[28px] text-[#4a5b50] max-w-lg mx-auto">
            The page you&apos;re looking for doesn&apos;t exist or has been moved. Here are some
            places you might find useful.
          </p>
        </div>

        {/* Suggestion Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-14">
          {suggestions.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group p-6 rounded-[20px] bg-white border border-[#dfe6da] shadow-sm hover:shadow-md hover:border-[#1e7a46]/40 transition-all"
            >
              <h2 className="text-[18px] font-serif-display font-normal text-[#14281d] mb-2 group-hover:text-[#1e7a46] transition-colors">
                {item.label}
              </h2>
              <p className="text-[13px] leading-[20px] text-[#4a5b50] mb-3">
                {item.description}
              </p>
              <span className="text-[12px] font-bold text-[#1e7a46] group-hover:text-[#17613a] transition-colors">
                Explore →
              </span>
            </Link>
          ))}
        </div>

        {/* Back Home CTA */}
        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#14281d] text-[#f5f7f2] text-[14px] font-semibold hover:bg-black active:scale-[0.98] shadow-sm hover:shadow transition-all"
          >
            ← Back to Ketoplate Home
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
