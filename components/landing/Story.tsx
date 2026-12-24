"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { STEPS } from "./data";
import s from "./landing.module.css";

/**
 * The tour. On a wide screen the screenshot stays pinned and changes to
 * whichever step crosses the middle of the window; on a phone each step
 * carries its own screenshot.
 */
export default function Story() {
  const [active, setActive] = useState(STEPS[0].key);
  const [live, setLive] = useState(false);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = list.current?.querySelectorAll<HTMLElement>("[data-key]");
    if (!items || !("IntersectionObserver" in window)) return;
    setLive(true);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.getAttribute("data-key") ?? STEPS[0].key);
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className={`${s.story} ${live ? s.live : ""}`}>
      <ol className={s.steps} ref={list}>
        {STEPS.map((step) => (
          <li key={step.key} className={s.step} data-key={step.key} data-active={active === step.key}>
            <p className="m-0 text-[12px] font-bold uppercase tracking-[0.14em] text-leaf">{step.cap}</p>
            <h3 className="font-display m-0 text-[clamp(30px,3.4vw,46px)] leading-[1.04]">{step.title}</h3>
            <p className="m-0 max-w-[38ch] text-[19px] leading-relaxed text-ink-2">{step.body}</p>
            <figure className={s.stepFigure}>
              <Image src={step.img} alt={step.alt} width={720} height={1195} sizes="(max-width: 920px) 90vw, 1px" />
            </figure>
          </li>
        ))}
      </ol>
      <div className={s.stage} aria-hidden="true">
        <div className={s.shots}>
          {STEPS.map((step, i) => (
            <Image
              key={step.key}
              src={step.img}
              alt=""
              width={720}
              height={1195}
              sizes="420px"
              loading={i === 0 ? "eager" : "lazy"}
              data-active={active === step.key}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
