import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import AskAvo from "@/components/home/AskAvo";
import { Details, Faq, FinalCta, Pricing, Privacy } from "@/components/home/Closing";
import { FAQ } from "@/components/home/faq";
import Film from "@/components/home/Film";
import Hero from "@/components/home/Hero";
import RealFood from "@/components/home/RealFood";
import Setup from "@/components/home/Setup";
import Story from "@/components/home/Story";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${SITE.name}: keto meal plans and shopping lists for iPhone` },
  alternates: { canonical: "/" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

/*
 * The home page runs night, day, night: a dark cinematic opening (hero and
 * film), the light middle where the app explains itself, a dark tour, and so
 * on to a dark close. Every phone plays a recording of the real app, and the
 * film is made from the app's own recipes, numbers and screens.
 */
export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar tone="dark" />
      <main id="main" className="bg-forest">
        <Hero />
        <Film />
        <Setup />
        <RealFood />
        <Story />
        <AskAvo />
        <Details />
        <Privacy />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
