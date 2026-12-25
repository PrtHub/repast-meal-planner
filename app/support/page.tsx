import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AppIcon from "@/components/AppIcon";
import { OG_IMAGE, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support & Help Center",
  description:
    "Get help with Ketoplate for iPhone. Quick answers about subscriptions, the meal plan, privacy, and how to contact us.",
  alternates: {
    canonical: "/support",
  },
  openGraph: {
    images: [OG_IMAGE],
    title: "Support & Help Center — Ketoplate",
    description:
      "Get help with Ketoplate for iPhone. Quick answers about subscriptions, the meal plan, privacy, and how to contact us.",
    url: `${SITE.url}/support`,
    siteName: "Ketoplate",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Support & Help Center — Ketoplate",
    description:
      "Get help with Ketoplate for iPhone. Quick answers about subscriptions, the meal plan, privacy, and how to contact us.",
  },
};

export default function SupportPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}` },
      { "@type": "ListItem", position: 2, name: "Support", item: `${SITE.url}/support` },
    ],
  };

  const contactPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Ketoplate Customer Support",
    url: `${SITE.url}/support`,
    description: "Support and help documentation for the Ketoplate iOS meal planning application.",
    mainEntity: {
      "@type": "Organization",
      name: "Ketoplate",
      url: `${SITE.url}`,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "pritamfinds@gmail.com",
        availableLanguage: ["English"],
      },
    },
  };

  const faqItems = [
    {
      category: "Subscription & Billing",
      questions: [
        {
          q: "How do I cancel or manage my subscription?",
          a: "All payments and subscriptions are processed directly through Apple. You can cancel or change your plan at any time in your iPhone Settings: tap your Apple ID (top profile icon) → Subscriptions → Ketoplate. If you cancel at least 24 hours before your trial or billing period ends, you will not be charged again.",
        },
        {
          q: "How does the 7-day free trial work?",
          a: "The yearly subscription starts with a 7-day free trial: every recipe, the weekly plan, the shopping list, cook mode and Ask Avo. If Ketoplate isn't for you, cancel in your Apple ID settings at least 24 hours before the trial ends and you won't be charged. The monthly plan has no trial.",
        },
        {
          q: "How do I restore my purchase on a new or second iPhone?",
          a: "Your subscription belongs to your Apple ID. On the new iPhone, open Ketoplate and tap 'Restore my subscription' on the subscription screen; it unlocks without charging you again. Because there's no account, your plans and history stay on the old phone and don't move across.",
        },
      ],
    },
    {
      category: "Meal Planning & Features",
      questions: [
        {
          q: "How does Ketoplate prevent carb creep?",
          a: "Most calorie trackers let you eat first, add up the numbers after the fact, and turn red when you go over. Ketoplate works the other way round: every day of your week is planned under your carb cap before you see it. If you eat something off-plan, log a rough guess and the rest of the day is resized to fit.",
        },
        {
          q: "Can I customize allergies, food dislikes, or cooking times?",
          a: "Yes. In onboarding or Settings, you can specify dietary restrictions (vegetarian, pescatarian, no red meat), leave out allergens (dairy, eggs, tree nuts, peanuts, gluten, soy, fish, shellfish, pork, beef), name ingredients you never want, and set your cooking time (15, 20 or 30 minutes, an hour, or no limit).",
        },
        {
          q: "How does the grocery shopping list handle leftovers?",
          a: "Leftovers are planned in. If a dish is cooked once and eaten twice, the shopping list counts the cook once instead of buying the ingredients twice. Set how many people you cook for (1 to 8) and the list scales to match.",
        },
      ],
    },
    {
      category: "Privacy & Data",
      questions: [
        {
          q: "Where is my personal health and meal data stored?",
          a: "On your iPhone. There's no account. Your measurements, plans, meal log and weight history are stored on the device. Three things do leave it: your purchase (Apple, with RevenueCat confirming it using an anonymous ID), anonymous usage data (which you can switch off in Settings), and questions you send to Ask Avo. The privacy policy has the details.",
        },
        {
          q: "Does Ketoplate work without an internet connection?",
          a: "Mostly, yes. Your plan, recipes, shopping list and cook mode are on your phone and work without a connection. Ask Avo needs a connection, and so do buying or restoring a subscription.",
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f7f2] text-[#14281d]">
      <Navbar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageJsonLd) }}
      />

      <main className="max-w-4xl mx-auto px-6 py-14 sm:py-20">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[12px] text-[#4a5b50] mb-6">
          <Link href="/" className="hover:text-[#14281d]">Home</Link>
          <span>/</span>
          <span className="text-[#14281d] font-medium">Support</span>
        </nav>

        {/* Header */}
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-3">
            <AppIcon className="w-10 h-10 rounded-[10px] shadow-sm shrink-0" />
            <span className="text-[11px] font-bold uppercase tracking-[1.4px] text-[#1e7a46]">
              HELP &amp; SUPPORT
            </span>
          </div>
          <h1 className="text-[40px] sm:text-[54px] font-serif-display font-normal tracking-[-1px] leading-[1.05] mb-4 text-[#14281d]">
            How can we help?
          </h1>
          <p className="text-[16px] sm:text-[18px] leading-[28px] text-[#4a5b50] max-w-2xl">
            Find quick answers to common questions about managing your subscription, planning
            rules, or write directly to our team.
          </p>
        </header>

        {/* Direct Contact Highlight Card */}
        {/* #contact: where the app's Settings › Send feedback lands. */}
        <section id="contact" className="mb-16 scroll-mt-24 p-8 sm:p-10 rounded-[28px] bg-white border border-[#dfe6da] shadow-[0_4px_24px_rgba(20,40,29,0.04)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[1.3px] text-[#1e7a46] block mb-1">
                DIRECT ASSISTANCE
              </span>
              <h2 className="text-[24px] sm:text-[28px] font-serif-display text-[#14281d] mb-2">
                Email Customer Support
              </h2>
              <p className="text-[14px] sm:text-[15px] text-[#4a5b50] max-w-md">
                Have an inquiry or experiencing a technical issue? Write directly to our support inbox.
                We typically respond within 24 hours on business days.
              </p>
            </div>
            <a
              href="mailto:pritamfinds@gmail.com"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#14281d] text-[#f5f7f2] text-[14px] font-semibold hover:bg-[#1e7a46] active:scale-[0.98] transition-all shrink-0 shadow-sm"
            >
              <span>pritamfinds@gmail.com</span>
              <span>→</span>
            </a>
          </div>

          <div className="mt-6 pt-6 border-t border-[#eef2ea] flex flex-wrap items-center gap-4 text-[12px] text-[#5b6b61]">
            <span>💡 <strong>Tip:</strong> Mention your iPhone model and iOS version for faster diagnostics.</span>
          </div>
        </section>

        {/* FAQ Categories */}
        <div className="space-y-12">
          {faqItems.map((category) => (
            <section key={category.category} className="space-y-5">
              <h2 className="text-[20px] font-bold tracking-tight text-[#14281d] border-b border-[#dfe6da] pb-2.5">
                {category.category}
              </h2>
              <div className="grid grid-cols-1 gap-4">
                {category.questions.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-[20px] bg-white border border-[#dfe6da] shadow-xs"
                  >
                    <h3 className="text-[16px] font-semibold text-[#14281d] mb-2">
                      {item.q}
                    </h3>
                    <p className="text-[14px] leading-[24px] text-[#4a5b50]">
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Explore More Helpful Resources */}
        <section className="mt-16 pt-10 border-t border-[#dfe6da]">
          <h2 className="text-[20px] font-bold text-[#14281d] mb-4">
            Additional Resources
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-[14px]">
            <Link
              href="/guides"
              className="p-4 rounded-[16px] bg-white border border-[#dfe6da] hover:border-[#1e7a46] transition-colors font-medium text-[#14281d] block"
            >
              Planning Guides →
            </Link>
            <Link
              href="/tools"
              className="p-4 rounded-[16px] bg-white border border-[#dfe6da] hover:border-[#1e7a46] transition-colors font-medium text-[#14281d] block"
            >
              Interactive Tools →
            </Link>
            <Link
              href="/privacy"
              className="p-4 rounded-[16px] bg-white border border-[#dfe6da] hover:border-[#1e7a46] transition-colors font-medium text-[#14281d] block"
            >
              Privacy Policy →
            </Link>
            <Link
              href="/terms"
              className="p-4 rounded-[16px] bg-white border border-[#dfe6da] hover:border-[#1e7a46] transition-colors font-medium text-[#14281d] block"
            >
              Terms of Use →
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
