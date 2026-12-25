"use client";

import { useEffect, useRef } from "react";
import Avo from "@/components/Avo";
import WEEK from "@/lib/sample-week.json";
import Phone from "./Phone";

/**
 * Three iPhones rising out of the bottom of the hero: the week, today and a
 * recipe, captured from the app with Sam's plan in it. As the page scrolls
 * they open out a little, like a hand of cards. Two pull-outs sit beside them,
 * never over a screen.
 */
export default function HeroStage() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let active = true;
    let last = "";

    const update = () => {
      raf = 0;
      const next = Math.min(1, Math.max(0, window.scrollY / 640)).toFixed(4);
      if (next !== last) {
        last = next;
        el.style.setProperty("--p", next);
      }
    };
    const onScroll = () => {
      if (active && !raf) raf = requestAnimationFrame(update);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        active = entry.isIntersecting;
        if (active) onScroll();
      },
      { rootMargin: "120px 0px" },
    );
    io.observe(el);
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const max = WEEK.cap;

  return (
    <div
      ref={stage}
      className="relative mx-auto h-[clamp(330px,46vw,600px)] w-full max-w-[1180px] [--p:0] [--w:clamp(200px,23vw,320px)]"
    >
      {/* Glow behind the phones */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[8%] h-[120%] w-[min(1100px,120%)] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(198,224,107,0.26),rgba(30,122,70,0.2)_50%,transparent)] blur-2xl"
      />

      {/* Left: the week */}
      <div
        className="absolute left-1/2 top-[11%] z-10 w-[calc(var(--w)*0.9)] will-change-transform"
        style={{
          transform:
            "translateX(calc(-50% - var(--w) * 0.86 - var(--p) * 34px)) rotate(calc(-7deg - var(--p) * 4deg))",
        }}
      >
        <div className="animate-settle [animation-delay:120ms]">
          <Phone
            still="/media/hero-week.webp"
            label="The Week screen in the app: Thursday at 19.8 of 20g net carbs, with breakfast logged and lunch and dinner to come"
            eager
            sizes="(max-width: 768px) 190px, 290px"
            className="w-full"
          />
        </div>
      </div>

      {/* Right: a recipe */}
      <div
        className="absolute left-1/2 top-[11%] z-10 w-[calc(var(--w)*0.9)] will-change-transform"
        style={{
          transform:
            "translateX(calc(-50% + var(--w) * 0.86 + var(--p) * 34px)) rotate(calc(7deg + var(--p) * 4deg))",
        }}
      >
        <div className="animate-settle [animation-delay:180ms]">
          <Phone
            still="/media/hero-recipe.webp"
            label="A recipe in the app: tofu and avocado bowl, 594 kcal, 7.1g net carbs, 39g protein and 46g fat, ready in 12 minutes"
            eager
            sizes="(max-width: 768px) 190px, 290px"
            className="w-full"
          />
        </div>
      </div>

      {/* Centre: today (LCP element — rendered immediately without opacity:0 delay) */}
      <div
        className="absolute left-1/2 top-0 z-20 w-[var(--w)] will-change-transform"
        style={{ transform: "translateX(-50%) translateY(calc(var(--p) * -28px))" }}
      >
        <Phone
          still="/media/hero-today.webp"
          label="The Today screen in the app: 15.7g of 20g net carbs left, breakfast eaten, and a tofu and avocado bowl up next for lunch"
          priority
          sizes="(max-width: 768px) 210px, 320px"
          className="w-full"
        />
      </div>

      {/* Pull-out: the week's carbs, every day under the cap */}
      <div
        className="absolute z-30 hidden animate-rise rounded-[22px] bg-cream/95 p-4 pb-3.5 text-ink shadow-[0_30px_60px_-24px_rgba(0,0,0,0.65)] backdrop-blur min-[1420px]:block [animation-delay:420ms]"
        style={{ right: "calc(50% + var(--w) * 1.44)", top: "9%" }}
      >
        <p className="m-0 text-[12px] font-bold uppercase tracking-[0.12em] text-leaf">Sam&apos;s week</p>
        <p className="m-0 mt-0.5 text-[15px] font-extrabold leading-tight">Every day under {max}g</p>
        <div className="relative mt-3 flex h-[64px] items-end gap-[7px] pt-2" aria-hidden="true">
          <div className="absolute inset-x-0 top-2 border-t-[1.5px] border-dashed border-carb-over/60" />
          {WEEK.days.map((d) => (
            <div key={d.day} className="flex w-[18px] flex-col items-center gap-1">
              <div
                className={`w-full rounded-[5px] ${d.day === "Thu" ? "bg-leaf" : "bg-avocado"}`}
                style={{ height: `${(d.net / max) * 46}px` }}
              />
              <span className="text-[9.5px] font-bold text-ink-3">{d.day[0]}</span>
            </div>
          ))}
        </div>
        <p className="sr-only">
          Net carbs each day: {WEEK.days.map((d) => `${d.day} ${d.net}g`).join(", ")}, against a {max}g cap.
        </p>
      </div>

      {/* Pull-out: one list for the week */}
      <div
        className="absolute z-30 hidden animate-rise items-center gap-3 rounded-[22px] bg-cream/95 py-3.5 pl-3.5 pr-5 text-ink shadow-[0_30px_60px_-24px_rgba(0,0,0,0.65)] backdrop-blur min-[1420px]:flex [animation-delay:540ms]"
        style={{ left: "calc(50% + var(--w) * 1.42)", top: "24%" }}
      >
        <Avo mood="happy" className="h-11 w-11 flex-none" />
        <p className="m-0 whitespace-nowrap leading-tight">
          <b className="block text-[15px]">One list, 29 things</b>
          <span className="text-[13.5px] text-ink-2">for the week, by aisle</span>
        </p>
      </div>
    </div>
  );
}
