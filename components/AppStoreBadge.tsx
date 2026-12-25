"use client";

import { useSyncExternalStore } from "react";
import { PRICING, SITE } from "@/lib/site";

interface AppStoreBadgeProps {
  className?: string;
  /** Show the trial and price line next to the badge. */
  showPlatformNote?: boolean;
  /** White badge for dark grounds. */
  tone?: "dark" | "light";
  note?: string;
  /** Set true for above-the-fold hero badges; below-the-fold badges stay lazy. */
  priority?: boolean;
}

const noSubscribe = () => () => {};

function useIsAndroid() {
  return useSyncExternalStore(
    noSubscribe,
    () => /Android/i.test(navigator.userAgent),
    () => false,
  );
}

/**
 * The official App Store badge, the price line under it, and, for someone
 * reading on Android, a plain note that there is no Android app instead of a
 * badge they can't use.
 */
export default function AppStoreBadge({
  className = "",
  showPlatformNote = true,
  tone = "dark",
  note = PRICING.ctaNote,
  priority = false,
}: AppStoreBadgeProps) {
  const android = useIsAndroid();

  if (android) {
    return (
      <p
        className={`max-w-[34ch] rounded-2xl px-4 py-3 text-[15px] font-semibold ${
          tone === "light" ? "bg-white/15 text-white" : "bg-wash text-leaf-press"
        } ${className}`}
      >
        {SITE.name} is an iPhone app. There is no Android version yet.
      </p>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-2 ${className}`}>
      <a
        href={SITE.appStoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block rounded-[12px] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
        aria-label={`Download ${SITE.name} on the App Store`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- static export, SVG badge */}
        <img
          src={tone === "light" ? "/assets/app-store-badge-white.svg" : "/assets/app-store-badge.svg"}
          alt="Download on the App Store"
          width={162}
          height={54}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="h-[54px] w-auto"
        />
      </a>
      {showPlatformNote ? (
        <p className={`m-0 text-[15px] ${tone === "light" ? "text-white/85" : "text-ink-2"}`}>{note}</p>
      ) : null}
    </div>
  );
}
