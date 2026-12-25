"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import LoopVideo from "./LoopVideo";
import { H2, Kicker, WRAP } from "./ui";

const CHAPTERS = [
  { t: 0, time: "0:00", label: "The library", note: "150+ photographed recipes" },
  { t: 4.2, time: "0:04", label: "The week", note: "21 meals, every day under 20g" },
  { t: 9.2, time: "0:09", label: "Today", note: "The day, already decided" },
  { t: 13, time: "0:13", label: "The list", note: "29 things on one list" },
];

/**
 * The film: Sam's week from the recipe library to the shopping list, made
 * from the app's own data and screens. The frame grows into place as it
 * scrolls up, and the chapters below jump to each part.
 */
export default function Film() {
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement | null>(null);
  const cleanupRef = useRef<(() => void) | null>(null);
  const [chapter, setChapter] = useState(0);

  useEffect(() => {
    const el = frame.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let active = false;
    let last = "";

    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.9)));
      const e = 1 - Math.pow(1 - p, 3);
      const next = (0.86 + 0.14 * e).toFixed(4);
      if (next !== last) {
        last = next;
        el.style.transform = `scale(${next})`;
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
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    return () => cleanupRef.current?.();
  }, []);

  const onReady = useCallback((v: HTMLVideoElement) => {
    cleanupRef.current?.();
    video.current = v;
    const tick = () => {
      let i = 0;
      CHAPTERS.forEach((c, k) => {
        if (v.currentTime >= c.t) i = k;
      });
      setChapter((prev) => (prev === i ? prev : i));
    };
    v.addEventListener("timeupdate", tick);
    cleanupRef.current = () => v.removeEventListener("timeupdate", tick);
  }, []);

  const seek = (t: number) => {
    const v = video.current;
    if (!v) return;
    v.currentTime = t;
    v.play().catch(() => {});
  };

  return (
    <section id="film" aria-labelledby="film-title" className="relative scroll-mt-16 bg-forest pb-[clamp(96px,11vw,160px)] pt-[clamp(40px,6vw,80px)] text-cream">
      <div className={`${WRAP} flex flex-col items-center text-center`}>
        <Kicker dark>Sam&apos;s week, start to finish</Kicker>
        <H2 id="film-title" className="mt-6 max-w-[16ch]">
          Watch a week <span className="accent text-zest">get planned.</span>
        </H2>
        <p className="m-0 mt-7 max-w-[54ch] text-[clamp(17px,1.4vw,20px)] leading-relaxed text-cream/68">
          From a library of photographed recipes to 21 meals that fit, every day under the cap, and one list to shop
          it. The meals, numbers and screens are the app&apos;s own.
        </p>
      </div>

      <div className={`${WRAP} mt-[clamp(40px,6vw,72px)]`}>
        <div
          ref={frame}
          className="relative mx-auto aspect-video w-full max-w-[1280px] origin-top overflow-hidden rounded-[28px] bg-forest-2 shadow-[0_80px_140px_-60px_rgba(0,0,0,0.9)] ring-1 ring-white/10 will-change-transform"
        >
          <LoopVideo
            src="/media/film-1080.mp4"
            small="/media/film-720.mp4"
            poster="/media/film-poster.webp"
            label="Film: Ketoplate picks 21 meals for Sam from its recipe library, keeps every day of the week under 20 grams of net carbs, shows today's plan in the app and builds one shopping list"
            onReady={onReady}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

        <ol className="m-0 mx-auto mt-8 grid max-w-[1280px] list-none grid-cols-2 gap-3 p-0 md:grid-cols-4">
          {CHAPTERS.map((c, i) => (
            <li key={c.label}>
              <button
                type="button"
                onClick={() => seek(c.t)}
                aria-current={chapter === i ? "step" : undefined}
                className={`group relative flex w-full flex-col items-start gap-1 overflow-hidden rounded-2xl border px-5 py-4 text-left transition-colors ${
                  chapter === i ? "border-zest/40 bg-white/[0.07]" : "border-white/10 hover:bg-white/[0.04]"
                }`}
              >
                <span className="text-[12px] font-bold tabular-nums tracking-[0.14em] text-zest">{c.time}</span>
                <span className="text-[16px] font-bold text-cream">{c.label}</span>
                <span className="text-[13.5px] text-cream/55">{c.note}</span>
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-[2px] bg-zest transition-[width] duration-500 ${chapter === i ? "w-full" : "w-0"}`}
                />
              </button>
            </li>
          ))}
        </ol>
        <p className="m-0 mt-6 text-center text-[13px] text-cream/45">
          Sam is a sample profile: 34, 168 cm, 78 kg, aiming for 70 kg at a steady pace.
        </p>
      </div>
    </section>
  );
}
