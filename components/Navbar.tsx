"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AppleIcon from "./AppleIcon";
import AppIcon from "./AppIcon";
import { SITE } from "@/lib/site";

const LINKS = [
  { href: "/#how", label: "How it works" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/tools", label: "Tools" },
  { href: "/guides", label: "Guides" },
  { href: "/blog", label: "Blog" },
];

/**
 * One bar for every page: transparent over the top of the page, sage glass
 * with a hairline once you scroll. On phones the links fold into a sheet.
 */
export default function Navbar({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let last = false;
    const onScroll = () => {
      const next = window.scrollY > 8;
      if (next !== last) {
        last = next;
        setScrolled(next);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const active = (href: string) => !href.startsWith("/#") && (pathname === href || pathname.startsWith(`${href}/`));
  const solid = scrolled || open;

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        dark
          ? solid
            ? "bg-forest/90 shadow-[0_1px_0_rgba(243,241,232,0.08)] backdrop-blur-xl backdrop-saturate-150"
            : "bg-transparent"
          : solid
            ? "bg-paper/90 shadow-[0_1px_0_var(--color-hair)] backdrop-blur-xl backdrop-saturate-150"
            : "bg-transparent"
      }`}
    >
      <a
        href="#main"
        className="absolute -left-[9999px] top-3 z-[100] rounded-xl bg-ink px-3.5 py-2.5 text-white focus:left-4"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-[68px] w-full max-w-[1220px] items-center gap-7 px-[clamp(16px,4.4vw,48px)]">
        <Link href="/" className="flex items-center gap-2.5 rounded-lg no-underline" aria-label={`${SITE.name} home`}>
          <AppIcon className="h-9 w-9 shrink-0" />
          <span className={`font-display text-[22px] leading-none ${dark ? "text-cream" : "text-ink"}`}>{SITE.name}</span>
        </Link>

        <nav className="ml-auto hidden items-center gap-1 whitespace-nowrap lg:flex" aria-label="Main">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={active(l.href) ? "page" : undefined}
              className={`rounded-full px-3.5 py-2 text-[15px] font-semibold transition-colors ${
                dark
                  ? "text-cream/75 hover:bg-white/10 hover:text-cream"
                  : active(l.href)
                    ? "bg-wash text-leaf-press"
                    : "text-ink-2 hover:bg-sunken hover:text-ink"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <a
          href={SITE.appStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto hidden h-10 items-center gap-2 rounded-full bg-leaf px-[18px] text-[15px] font-bold text-white shadow-[0_8px_18px_-10px_rgba(30,122,70,0.7)] transition-[background-color,transform] duration-200 hover:-translate-y-px hover:bg-leaf-press sm:inline-flex lg:ml-0"
        >
          <AppleIcon className="h-3.5 w-3.5 shrink-0 fill-current" />
          Get the app
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={`ml-auto inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors sm:ml-0 lg:hidden ${dark ? "text-cream hover:bg-white/10" : "text-ink hover:bg-sunken"}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" viewBox="0 0 24 24" aria-hidden="true">
            {open ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-b border-hair bg-paper px-[clamp(16px,4.4vw,48px)] pb-6 pt-2 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Main">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-4 py-3 text-[16px] font-semibold ${
                  active(l.href) ? "bg-wash text-leaf-press" : "text-ink-2 hover:bg-sunken"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <a
            href={SITE.appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-4 flex h-12 items-center justify-center gap-2 rounded-full bg-leaf text-[16px] font-bold text-white"
          >
            <AppleIcon className="h-4 w-4 shrink-0 fill-current" />
            Get {SITE.name} for iPhone
          </a>
        </div>
      ) : null}
    </header>
  );
}
