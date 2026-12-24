import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import { PRICING, SITE } from "@/lib/site";
import "./globals.css";

// Self-hosted at build time by next/font: no request to Google from the browser.
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

// Editorial accent for a word or two in the big headlines, always italic.
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif-accent",
  display: "swap",
});

const title = `${SITE.name}: keto meal plans for iPhone`;

export const metadata: Metadata = {
  title: {
    default: title,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  metadataBase: new URL(SITE.url),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/assets/favicon.png", type: "image/png", sizes: "64x64" },
      { url: "/favicon.ico" },
    ],
    apple: [{ url: "/assets/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  keywords: [
    "keto meal planner",
    "keto meal plan app",
    "keto shopping list",
    "keto recipes",
    "net carb tracker",
    "iPhone keto app",
    "low carb meal planner",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  applicationName: SITE.name,
  category: "Health & Fitness",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: SITE.description,
  },
  appleWebApp: {
    capable: true,
    title: SITE.name,
    statusBarStyle: "default",
  },
  other: {
    "apple-itunes-app": `app-id=${SITE.appStoreId}, app-argument=${SITE.appScheme}`,
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f7f2",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/**
 * Site-wide structured data. Only what is true of the shipping app: the
 * claims here are read by search engines and shown as rich results.
 */
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      description: SITE.description,
      publisher: { "@id": `${SITE.url}/#org` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#org`,
      name: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}/assets/icon-512.png`,
    },
    {
      "@type": "MobileApplication",
      "@id": `${SITE.url}/#app`,
      name: SITE.name,
      operatingSystem: "iOS",
      applicationCategory: "HealthApplication",
      applicationSubCategory: "Diet & Nutrition",
      description: SITE.description,
      downloadUrl: SITE.appStoreUrl,
      installUrl: SITE.appStoreUrl,
      featureList: [
        "Seven days of keto meals sized to your calories",
        "Every planned day kept under your net carb cap (20g by default)",
        "150+ photographed keto recipes, scaled to your portion",
        "One shopping list for the week, sorted by aisle",
        "Cook mode with built-in timers",
        "Ask Avo: answers about the recipe in front of you",
        "No account; plans, meals and weight stay on your iPhone",
      ],
      offers: [
        {
          "@type": "Offer",
          name: `${PRICING.proName}, yearly (${PRICING.trialDays}-day free trial)`,
          price: PRICING.yearly.amount,
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
        {
          "@type": "Offer",
          name: `${PRICING.proName}, monthly`,
          price: PRICING.monthly.amount,
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${serif.variable} h-full`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-paper text-ink">{children}</body>
    </html>
  );
}
