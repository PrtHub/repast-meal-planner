"use client";

import { useSyncExternalStore } from "react";

const noSubscribe = () => () => {};

function isDesktop() {
  const ua = navigator.userAgent;
  const touchMac = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  return !/Android|iPhone|iPad|iPod/i.test(ua) && !touchMac;
}

/** On a computer, a code to open the App Store page on your phone. */
export default function DesktopQr() {
  const show = useSyncExternalStore(noSubscribe, isDesktop, () => false);
  if (!show) return null;
  return (
    <div className="mt-1 flex items-center gap-3.5">
      {/* eslint-disable-next-line @next/next/no-img-element -- static SVG */}
      <img
        src="/assets/app-store-qr.svg"
        alt="QR code for Ketoplate on the App Store"
        width={92}
        height={92}
        loading="lazy"
        decoding="async"
        className="h-[92px] w-[92px] rounded-[14px] bg-white p-2"
      />
      <p className="m-0 max-w-[18ch] text-[14px] text-white/85">Or scan with your iPhone camera to open it there.</p>
    </div>
  );
}
