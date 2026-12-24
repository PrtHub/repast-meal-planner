"use client";

import { useEffect, useRef, useState } from "react";
import { SAMPLE_WEEK } from "./data";
import s from "./landing.module.css";

const AXIS_G = 24;

/**
 * One week of planned net carbs running at a wall drawn at 20g. The bars fill
 * when the chart scrolls into view, but only if it started below the fold:
 * anyone who lands on it, or runs without script, sees it complete.
 */
export default function CarbWall() {
  const ref = useRef<HTMLElement>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top <= window.innerHeight) return;
    setPending(true);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setPending(false);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure
      ref={ref}
      className={`${s.chart} ${pending ? s.pending : ""}`}
      aria-label="Planned net carbs per day for one week, every day below the 20 gram cap"
    >
      <span className={s.wallLabel}>20g cap</span>
      <span className={s.over} aria-hidden="true" />
      <span className={s.wall} aria-hidden="true" />
      <ol className={s.bars}>
        {SAMPLE_WEEK.map((d, i) => (
          <li
            key={d.day}
            className={s.row}
            style={{ "--v": `${((d.g / AXIS_G) * 100).toFixed(2)}%`, "--i": i } as React.CSSProperties}
          >
            <span className={s.day}>{d.day}</span>
            <span className={s.track}>
              <span className={s.fill}>
                <span className={s.val}>{d.g}g</span>
              </span>
            </span>
          </li>
        ))}
      </ol>
      <span className={s.overLabel}>Past the cap: never planned</span>
      <figcaption className={`${s.caption} mt-[22px] text-[14px] text-ink-2`}>
        Net carbs per day, as planned. Keto, three meals and two snacks.
      </figcaption>
    </figure>
  );
}
