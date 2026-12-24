import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { FAQ } from "@/components/landing/data";
import Hero from "@/components/landing/Hero";
import {
  AskAvo,
  CarbCap,
  Details,
  Faq,
  FinalCta,
  Pricing,
  Privacy,
  Recipes,
  Setup,
  Tour,
} from "@/components/landing/Sections";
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

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <main id="main">
        <Hero />
        <CarbCap />
        <Setup />
        <Tour />
        <Recipes />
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
