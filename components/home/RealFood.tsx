import Image from "next/image";
import RECIPES from "@/lib/recipes.json";
import WEEK from "@/lib/sample-week.json";
import { FACTS } from "@/lib/site";
import { H2, Kicker, SECTION, WRAP } from "./ui";

type Recipe = { id: string; title: string; net: number; min: number; kcal: number; slots: string[]; cuisine: string; veg: boolean };
const IN_WEEK = new Set(WEEK.days.flatMap((d) => d.meals.map((m) => m.id)));
const MORE = (RECIPES as Recipe[]).filter((r) => !IN_WEEK.has(r.id));

const SLOT: Record<string, string> = { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner" };

export default function RealFood() {
  return (
    <section id="recipes" aria-labelledby="food-title" className={`cv-auto scroll-mt-16 overflow-hidden bg-paper !pt-0 ${SECTION}`}>
      <div className={WRAP}>
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div className="flex flex-col gap-6">
            <Kicker>Real food</Kicker>
            <H2 id="food-title">
              Every meal <span className="accent text-leaf">photographed.</span> Every day under the cap.
            </H2>
          </div>
          <dl className="m-0 grid grid-cols-3 gap-4">
            {[
              [FACTS.recipes, "keto recipes"],
              ["60+", "vegetarian"],
              ["50+", "in 15 minutes or less"],
            ].map(([n, l]) => (
              <div key={l} className="rounded-[22px] bg-card p-5 shadow-[0_24px_50px_-36px_rgba(20,40,29,0.45)]">
                <dt className="font-display order-1 text-[clamp(28px,2.8vw,40px)] leading-none text-leaf">{n}</dt>
                <dd className="m-0 mt-2 text-[14px] leading-snug text-ink-2">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-[clamp(40px,5vw,64px)] rounded-[clamp(28px,3vw,40px)] bg-card p-[clamp(14px,2vw,28px)] shadow-[0_50px_100px_-60px_rgba(20,40,29,0.5)]">
          <div className="flex flex-wrap items-baseline justify-between gap-3 px-2 pb-5 pt-1">
            <p className="m-0 text-[15px] font-bold">
              Sam&apos;s week <span className="font-medium text-ink-3">· {WEEK.kcal.toLocaleString("en-US")} kcal and {WEEK.cap}g net carbs a day</span>
            </p>
            <p className="m-0 text-[13px] text-ink-3">The planner&apos;s own output, not a mock-up.</p>
          </div>
          <ol className="m-0 flex snap-x snap-mandatory list-none gap-3 overflow-x-auto p-0 pb-2 [scrollbar-width:none] md:grid md:grid-cols-7 md:overflow-visible md:pb-0">
            {WEEK.days.map((d) => (
              <li key={d.day} className="flex w-[44%] shrink-0 snap-start flex-col gap-2.5 sm:w-[30%] md:w-auto">
                <p className="m-0 flex items-baseline justify-between px-1 text-[13px] font-bold uppercase tracking-[0.12em]">
                  {d.day}
                  <span className="font-semibold normal-case tracking-normal text-ink-3">Dec {d.date}</span>
                </p>
                {d.meals.map((m) => (
                  <figure key={m.slot} className="group relative m-0 overflow-hidden rounded-[16px] bg-sunken">
                    <Image
                      src={`/assets/recipes/${m.id}.webp`}
                      alt={m.title}
                      width={720}
                      height={480}
                      sizes="(min-width: 768px) 170px, 44vw"
                      className="aspect-[3/2] h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-2.5 pb-2 pt-6 text-[11.5px] font-semibold leading-tight text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 max-md:opacity-100">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-zest">{SLOT[m.slot] ?? m.slot}</span>
                      {m.title}
                    </figcaption>
                  </figure>
                ))}
                <div className="mt-1 px-1">
                  <div className="relative h-2 overflow-hidden rounded-full bg-sunken">
                    <div className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-leaf to-avocado" style={{ width: `${(d.net / WEEK.cap) * 100}%` }} />
                  </div>
                  <p className="m-0 mt-2 text-[14px] font-extrabold tabular-nums">
                    {d.net}g <span className="text-[12px] font-semibold text-ink-3">of {WEEK.cap}g</span>
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mt-[clamp(56px,7vw,96px)]" aria-label="More recipes from the library">
        <ul className="m-0 flex w-max animate-marquee list-none gap-[22px] p-0 hover:[animation-play-state:paused]">
          {[...MORE, ...MORE].map((r, i) => (
            <li key={`${r.id}-${i}`} aria-hidden={i >= MORE.length ? true : undefined} className="w-[300px] shrink-0">
              <figure className="m-0">
                <Image
                  src={`/assets/recipes/${r.id}.webp`}
                  alt={i >= MORE.length ? "" : r.title}
                  width={720}
                  height={480}
                  sizes="300px"
                  className="aspect-[3/2] h-auto w-full rounded-[22px] object-cover shadow-[0_30px_50px_-34px_rgba(20,40,29,0.6)]"
                />
                <figcaption className="mt-3.5 px-1">
                  <span className="block text-[16px] font-bold leading-snug">{r.title}</span>
                  <span className="mt-1 block text-[13.5px] text-ink-3">
                    {r.net}g net carbs · {r.min} min{r.veg ? " · Vegetarian" : ""}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
