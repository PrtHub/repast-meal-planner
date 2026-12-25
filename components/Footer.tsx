import Link from "next/link";
import AppIcon from "./AppIcon";
import { HEALTH_NOTE, SITE } from "@/lib/site";

const COLUMNS = [
  {
    title: "The app",
    links: [
      { href: "/#how", label: "How it works" },
      { href: "/#recipes", label: "Recipes" },
      { href: "/#avo", label: "Ask Avo" },
      { href: "/#pricing", label: "Pricing" },
      { href: "/#faq", label: "Questions" },
    ],
  },
  {
    title: "Learn",
    links: [
      { href: "/guides", label: "Guides" },
      { href: "/blog", label: "Blog" },
      { href: "/tools", label: "Free tools" },
      { href: "/for", label: "Who it's for" },
    ],
  },
  {
    title: SITE.name,
    links: [
      { href: "/about", label: "About" },
      { href: "/support", label: "Support" },
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="cv-auto border-t border-hair bg-paper pb-[calc(44px+env(safe-area-inset-bottom,0px))] pt-14">
      <div className="mx-auto flex w-full max-w-[1220px] flex-col gap-10 px-[clamp(16px,4.4vw,48px)]">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,1fr))]">
          <div className="col-span-2 flex max-w-[44ch] flex-col gap-3 sm:col-span-3 md:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5 no-underline">
              <AppIcon className="h-8 w-8 shrink-0" />
              <span className="font-display text-[20px] leading-none text-ink">{SITE.name}</span>
            </Link>
            <p className="m-0 text-[14px] leading-relaxed text-ink-2">
              Keto meal plans and one shopping list for the week, on iPhone. No account to make.
            </p>
            <p className="m-0 text-[13px] leading-relaxed text-ink-3">
              {SITE.name} is a meal planning tool, not medical advice. {HEALTH_NOTE}
            </p>
          </div>
          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="m-0 mb-3 text-[12px] font-bold uppercase tracking-[0.14em] text-ink-3">{col.title}</p>
              <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-[15px] font-medium text-ink-2 no-underline transition-colors hover:text-leaf hover:underline hover:underline-offset-4"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="flex flex-col gap-3 border-t border-hair pt-5 text-[13px] text-ink-3 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {SITE.name}. iPhone and App Store are trademarks of Apple Inc.
          </span>
          <span>Made for iPhone. Prices shown in US dollars.</span>
        </div>
      </div>
    </footer>
  );
}
