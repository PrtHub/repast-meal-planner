/**
 * One place for the facts every page repeats: the name, the domain, the store
 * link and the prices. Change them here, not in the pages.
 *
 * The domain is still getrepast.app: the app's legal links point there and the
 * new domain has not been bought yet. When it moves, change SITE_URL and add a
 * redirect from the old host.
 */
export const SITE = {
  name: "Ketoplate",
  url: "https://getrepast.app",
  tagline: "Your keto week, planned.",
  description:
    "Ketoplate plans a week of keto meals sized to your calories, keeps every day under your carb cap, and gives you one shopping list. 150+ photographed recipes and Avo to answer questions. iPhone.",
  appStoreId: "6807802664",
  appStoreUrl: "https://apps.apple.com/app/id6807802664",
  appScheme: "ketoplate://",
  supportEmailPage: "/support",
} as const;

export const PRICING = {
  proName: "Ketoplate Pro",
  yearly: { price: "$49.99", perMonth: "$4.17", amount: "49.99" },
  monthly: { price: "$12.99", amount: "12.99" },
  trialDays: 7,
  /** The line under every App Store badge. */
  ctaNote: "7 days free, then $49.99 a year.",
} as const;

/** Counts quoted in copy. Verified against the app's recipe data, December 2026. */
export const FACTS = {
  recipes: "150+",
  defaultCapG: 20,
  askAvoPerDay: 20,
} as const;

export const HEALTH_NOTE =
  "Pregnant, breastfeeding, or on medicine for diabetes or blood pressure? Check with your doctor before starting keto.";

/**
 * The share card (app/opengraph-image.png). A page that sets its own
 * `openGraph` replaces the inherited one, image included, so every such
 * page lists this explicitly.
 */
export const OG_IMAGE = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "Ketoplate: your keto week, planned. Seven days of meals under your carb cap and one shopping list, on iPhone.",
};
