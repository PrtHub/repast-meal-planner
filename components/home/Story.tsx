"use client";

import { useEffect, useRef, useState } from "react";
import Phone from "./Phone";
import { H2, Kicker, SECTION, WRAP } from "./ui";

const STEPS = [
  {
    clip: "today",
    cap: "Today",
    title: "Open it and the day is already decided.",
    body: "Net carbs left, protein and fat against your targets, and the next meal with its photo and portion. Eat it, tap Ate it, and the day keeps count.",
    label: "Recording of the app: Thursday's Today screen. Lunch is ticked off and the net carbs left drop to 8.6g of 20g, with dinner up next",
  },
  {
    clip: "week",
    cap: "Your week",
    title: "Seven days, each under your cap.",
    body: "Flick through the days. Swap any meal and every alternative offered already fits the rest of that day. Lock the ones you love; leftovers are planned in.",
    label: "Recording of the app: tapping through the days of the week, then swapping a dinner from a list of alternatives that all fit under the 20g cap",
  },
  {
    clip: "recipe",
    cap: "Recipes",
    title: "Every recipe sized to you.",
    body: "Amounts follow your portion, so the numbers on the plan are the numbers on the plate. Not for you? Ban it, and it never comes back.",
    label: "Recording of the app: a tofu and avocado bowl recipe with its photo, scaled ingredients and method",
  },
  {
    clip: "cook",
    cap: "Cook mode",
    title: "One step at a time, timers included.",
    body: "Large type you can read from the stove. Tap a time in a step to start a timer, and it keeps running while you move on.",
    label: "Recording of the app: cook mode for pork chops with sauerkraut, starting a 6 minute and a 4 minute timer that run side by side",
  },
  {
    clip: "shop",
    cap: "Shopping",
    title: "One list for the whole week.",
    body: "Sorted by aisle and rounded to the packs you'll actually buy, with what's spare shown. Staples you already have stay off it.",
    label: "Recording of the app: the shopping list, ticking off spinach, bok choy, parsley and lemons, then scrolling through dairy and pantry",
  },
];

/**
 * The tour. On a wide screen the phone stays pinned and plays the clip for
 * whichever step is in the middle of the window; on a phone each step carries
 * its own.
 */
export default function Story() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = list.current?.querySelectorAll<HTMLElement>("[data-i]");
    if (!items) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number(e.target.getAttribute("data-i")));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="tour" aria-labelledby="tour-title" className={`relative isolate scroll-mt-16 bg-forest text-cream ${SECTION}`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute right-[-10%] top-[10%] h-[900px] w-[900px] rounded-full bg-[radial-gradient(closest-side,rgba(30,122,70,0.4),transparent)]" />
        <div className="grain absolute inset-0" />
      </div>

      <div className={WRAP}>
        <div className="flex max-w-[860px] flex-col gap-6">
          <Kicker dark>Every day after</Kicker>
          <H2 id="tour-title">
            Then it simply <span className="accent text-zest">runs your week.</span>
          </H2>
          <p className="m-0 max-w-[50ch] text-[clamp(17px,1.4vw,20px)] leading-relaxed text-cream/68">
            Today, the week, recipes, cook mode and the list, shown in recordings of the app with Sam&apos;s plan in it.
          </p>
        </div>

        <div className="mt-[clamp(48px,7vw,96px)] grid grid-cols-1 gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
          <ol ref={list} className="m-0 flex list-none flex-col p-0">
            {STEPS.map((s, i) => (
              <li
                key={s.clip}
                data-i={i}
                className={`flex flex-col gap-5 py-12 transition-opacity duration-500 lg:min-h-[78vh] lg:justify-center lg:py-0 ${
                  active === i ? "lg:opacity-100" : "lg:opacity-30"
                }`}
              >
                <p className="m-0 flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.18em] text-zest">
                  <span className="font-display tabular-nums text-cream/40">0{i + 1}</span>
                  {s.cap}
                </p>
                <h3 className="font-display m-0 max-w-[16ch] text-[clamp(32px,3.6vw,54px)] leading-[1.02]">{s.title}</h3>
                <p className="m-0 max-w-[40ch] text-[clamp(17px,1.35vw,19px)] leading-relaxed text-cream/68">{s.body}</p>
                <Phone clip={s.clip} label={s.label} className="mx-auto mt-6 w-[min(78%,320px)] lg:hidden" />
              </li>
            ))}
          </ol>

          <div className="hidden lg:block">
            <div className="sticky top-[calc(50vh-min(41vh,400px)+20px)]">
              <div className="relative mx-auto" style={{ width: "min(100%, calc(min(82vh, 800px) * 1000 / 2094))" }}>
                <div
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 h-[70%] w-[140%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(198,224,107,0.22),transparent)] blur-2xl"
                />
                <Phone clips={STEPS.map(({ clip, label }) => ({ clip, label }))} active={active} className="relative" />
                <div aria-hidden="true" className="absolute -right-14 top-1/2 flex -translate-y-1/2 flex-col gap-2.5">
                  {STEPS.map((s, i) => (
                    <span
                      key={s.clip}
                      className={`block w-1.5 rounded-full transition-all duration-500 ${active === i ? "h-8 bg-zest" : "h-1.5 bg-cream/25"}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
