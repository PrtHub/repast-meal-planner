import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AppStoreBadge from "@/components/AppStoreBadge";
import Avo from "@/components/Avo";
import { HEALTH_NOTE, OG_IMAGE, SITE } from "@/lib/site";

const description =
  "Why Ketoplate exists: a keto meal planner that decides the week before you shop, keeps every day under your carb cap, and is honest about what it can and can't do.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    images: [OG_IMAGE],
    title: `About ${SITE.name}`,
    description,
    url: `${SITE.url}/about`,
    siteName: SITE.name,
    locale: "en_US",
    type: "website",
  },
};

const PRINCIPLES = [
  {
    title: "Plan first, don't log after",
    body: "A food diary tells you at 9pm that lunch was a mistake. Ketoplate decides the week up front, so every day is already under your carb cap before you cook it. You tick meals off instead of typing them in.",
  },
  {
    title: "Say no out loud",
    body: "If your rules leave too few recipes for a varied week, the app tells you, and names the one rule that would help most. It never slips in a food you said you don't eat to make the numbers work.",
  },
  {
    title: "Real food, really photographed",
    body: "Every recipe has a photo of the actual dish, and its nutrition is worked out from its ingredients. Ordinary supermarket food, written for weeknights.",
  },
  {
    title: "No account to make",
    body: "Your plans, meals and weight live on your iPhone. The privacy policy lists the few things that do leave it, and why.",
  },
];

const IS_NOT = [
  "Not a calorie counter with a barcode scanner",
  "Not a diet for every way of eating: it's built for keto",
  "Not medical advice, and not a replacement for your doctor",
  "Not on Android or the web, yet",
];

export default function AboutPage() {
  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${SITE.name}`,
    url: `${SITE.url}/about`,
    description,
    mainEntity: { "@id": `${SITE.url}/#org` },
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "About", item: `${SITE.url}/about` },
    ],
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <main id="main">
        <section className="mx-auto grid w-full max-w-[1220px] grid-cols-1 items-center gap-12 px-[clamp(16px,4.4vw,48px)] pb-20 pt-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="flex flex-col gap-6">
            <p className="m-0 inline-flex w-fit rounded-full bg-wash px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-leaf-press">
              About {SITE.name}
            </p>
            <h1 className="font-display m-0 text-[clamp(44px,6.4vw,84px)] leading-[0.98]">
              Keto is easy to start. <span className="hl">Hard to plan.</span>
            </h1>
            <p className="m-0 max-w-[52ch] text-[19px] leading-relaxed text-ink-2">
              A lot of keto attempts don&apos;t end because of the food. They end at 6pm on a Wednesday, staring into
              the fridge, doing carb math in your head. {SITE.name} exists to take that moment away: the week is
              decided before you shop, every day is under your cap, and there&apos;s one list for all of it.
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-[440px]">
            <Image
              src="/assets/plates/chicken-spinach-lemon-skillet.webp"
              alt="Lemon chicken with wilted spinach, one of the recipes in Ketoplate"
              width={640}
              height={640}
              preload
              fetchPriority="high"
              sizes="440px"
              className="aspect-square w-full rounded-full object-cover shadow-[0_40px_80px_-30px_rgba(20,40,29,0.5)]"
            />
            <Avo mood="wink" className="absolute -bottom-4 -left-4 h-28 w-28 drop-shadow-[0_14px_20px_rgba(20,40,29,0.25)]" />
          </div>
        </section>

        <section aria-labelledby="principles" className="mx-auto w-full max-w-[1220px] px-[clamp(16px,4.4vw,48px)] pb-24">
          <h2 id="principles" className="font-display m-0 mb-10 text-[clamp(32px,4.4vw,56px)] leading-none">
            What we hold to
          </h2>
          <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2">
            {PRINCIPLES.map((p, i) => (
              <li key={p.title} className="rounded-[28px] bg-card p-7 shadow-[0_24px_50px_-34px_rgba(20,40,29,0.4)]">
                <span className="font-display text-[15px] text-leaf">0{i + 1}</span>
                <h3 className="m-0 mb-2 mt-2 text-[22px] font-bold">{p.title}</h3>
                <p className="m-0 text-[17px] leading-relaxed text-ink-2">{p.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="avo" className="on-dark grain bg-deep py-24 text-white">
          <div className="mx-auto grid w-full max-w-[1220px] grid-cols-1 items-center gap-12 px-[clamp(16px,4.4vw,48px)] md:grid-cols-[auto_minmax(0,1fr)]">
            <Avo mood="chef" className="mx-auto h-40 w-40 md:mx-0" />
            <div className="flex max-w-[60ch] flex-col gap-5">
              <h2 id="avo" className="font-display m-0 text-[clamp(32px,4.4vw,56px)] leading-none">
                And then there&apos;s <span className="hl">Avo.</span>
              </h2>
              <p className="m-0 text-[18px] leading-relaxed text-white/80">
                Setting up a diet app usually feels like filling in a form at the doctor&apos;s. We wanted it to feel like
                talking food with a friend, so setup is a chat with Avo, an avocado with opinions about bacon. Later,
                Avo answers questions about the recipe in front of you: swaps, timing, whether it still fits today.
              </p>
              <p className="m-0 text-[15px] leading-relaxed text-white/65">
                Ask Avo uses AI to answer and is part of Ketoplate Pro, up to 20 questions a day.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="not" className="mx-auto grid w-full max-w-[1220px] grid-cols-1 gap-12 px-[clamp(16px,4.4vw,48px)] py-24 md:grid-cols-2">
          <div className="flex flex-col gap-5">
            <h2 id="not" className="font-display m-0 text-[clamp(32px,4.4vw,56px)] leading-none">
              What it isn&apos;t
            </h2>
            <p className="m-0 max-w-[46ch] text-[17px] leading-relaxed text-ink-2">
              Being clear about the edges is part of being useful. {HEALTH_NOTE}
            </p>
          </div>
          <ul className="m-0 list-none p-0">
            {IS_NOT.map((t) => (
              <li key={t} className="border-t border-hair py-4 text-[18px] font-semibold last:border-b">
                {t}
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto w-full max-w-[1220px] px-[clamp(16px,4.4vw,48px)] pb-24">
          <div className="on-dark grain flex flex-col items-start gap-5 rounded-[36px] bg-[radial-gradient(120%_120%_at_0%_0%,#2a8a52_0%,#1e7a46_45%,#14512f_100%)] p-[clamp(32px,5vw,64px)] text-white">
            <h2 className="font-display m-0 text-[clamp(32px,4.4vw,56px)] leading-none">
              Try a week. <span className="hl">See if it sticks.</span>
            </h2>
            <AppStoreBadge tone="light" />
            <p className="m-0 text-[15px] text-white/75">
              Questions or feedback?{" "}
              <Link href="/support" className="font-semibold text-white underline underline-offset-4">
                Get in touch
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
