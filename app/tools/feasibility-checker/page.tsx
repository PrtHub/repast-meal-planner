"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AppStoreBadge from "@/components/AppStoreBadge";
import TABLE from "@/lib/feasibility.json";

/*
 * Every answer here comes from the app itself: lib/feasibility.json is the
 * output of the app's own filterPool and assertViable (src/core/planner/
 * viability.ts in the app repo) run over every combination of these inputs,
 * against the app's recipe library, December 2026. Keto at 20g net, three
 * meals a day, stove and oven. Re-export it when the library changes.
 */
type Row = [number, number, number, number] | [number, number, number, number, string];
const DATA = TABLE as unknown as Record<string, Row>;

const COOK = [
  { minutes: 15, label: "15 min" },
  { minutes: 25, label: "20 min" },
  { minutes: 40, label: "30 min" },
  { minutes: 60, label: "1 hour" },
  { minutes: 999, label: "No limit" },
];

const RULES = [
  { value: "none", label: "I eat everything" },
  { value: "noRedMeat", label: "No red meat" },
  { value: "pescatarian", label: "Pescatarian" },
  { value: "vegetarian", label: "Vegetarian" },
];

const TOGGLES = [
  { bit: 1, label: "Leave out eggs" },
  { bit: 2, label: "Leave out dairy" },
  { bit: 4, label: "Leave out tree nuts" },
  { bit: 8, label: "Never mushrooms" },
];

const chip = (on: boolean) =>
  `rounded-full px-3.5 py-2 text-[14px] font-semibold transition-colors ${
    on ? "bg-leaf text-white" : "bg-sunken text-ink hover:bg-hair"
  }`;

export default function FeasibilityCheckerPage() {
  const [cook, setCook] = useState(15);
  const [rule, setRule] = useState("pescatarian");
  const [mask, setMask] = useState(1);
  const [leftovers, setLeftovers] = useState(true);

  const row = DATA[`${cook}|${rule}|${mask}|${leftovers ? 1 : 0}`];
  const [total, breakfast, lunch, dinner] = row;
  const blocked = row.length > 4;
  const fix = blocked ? (row[4] as string) : "";

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />

      <main id="main" className="mx-auto max-w-5xl px-6 py-16">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-[13px] text-ink-2">
          <Link href="/" className="hover:text-ink">Home</Link>
          <span>/</span>
          <Link href="/tools" className="hover:text-ink">Tools</Link>
          <span>/</span>
          <span className="font-medium text-ink">Feasibility checker</span>
        </nav>

        <div className="mb-10 max-w-2xl">
          <p className="mb-3 inline-flex rounded-full bg-wash px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-leaf-press">
            Can it plan my week?
          </p>
          <h1 className="font-display mb-4 text-[40px] leading-[1.05] sm:text-[52px]">Will my rules leave enough recipes?</h1>
          <p className="text-[17px] leading-relaxed text-ink-2">
            Pick your cooking time, what you eat and what you leave out. This runs the same check the Ketoplate app runs
            before it plans a week, against its real recipe library. If there aren&apos;t enough recipes for a varied
            week, it tells you which one rule to loosen.
          </p>
        </div>

        <div className="mb-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-7 rounded-[24px] bg-card p-6 shadow-[0_24px_50px_-34px_rgba(20,40,29,0.4)] sm:p-7 lg:col-span-6">
            <fieldset>
              <legend className="mb-2.5 text-[14px] font-bold">Cooking time</legend>
              <div className="flex flex-wrap gap-2">
                {COOK.map((c) => (
                  <button key={c.minutes} type="button" aria-pressed={cook === c.minutes} onClick={() => setCook(c.minutes)} className={chip(cook === c.minutes)}>
                    {c.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-2.5 text-[14px] font-bold">You eat</legend>
              <div className="flex flex-wrap gap-2">
                {RULES.map((r) => (
                  <button key={r.value} type="button" aria-pressed={rule === r.value} onClick={() => setRule(r.value)} className={chip(rule === r.value)}>
                    {r.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-2.5 text-[14px] font-bold">Leave out</legend>
              <div className="flex flex-wrap gap-2">
                {TOGGLES.map((t) => {
                  const on = (mask & t.bit) !== 0;
                  return (
                    <button key={t.bit} type="button" aria-pressed={on} onClick={() => setMask(mask ^ t.bit)} className={chip(on)}>
                      {t.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-2.5 text-[14px] font-bold">Leftovers</legend>
              <div className="flex flex-wrap gap-2">
                <button type="button" aria-pressed={leftovers} onClick={() => setLeftovers(true)} className={chip(leftovers)}>
                  Cook once, eat twice
                </button>
                <button type="button" aria-pressed={!leftovers} onClick={() => setLeftovers(false)} className={chip(!leftovers)}>
                  Something new each meal
                </button>
              </div>
            </fieldset>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="rounded-[24px] bg-card p-6 shadow-[0_24px_50px_-34px_rgba(20,40,29,0.4)] sm:p-7" aria-live="polite">
              <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.14em] text-ink-3">The answer</p>
              {blocked ? (
                <>
                  <p className="mb-3 flex items-center gap-2 text-[20px] font-bold text-carb-over">
                    <span className="h-3 w-3 rounded-full bg-carb-over" aria-hidden="true" />
                    Not enough recipes for a varied week
                  </p>
                  <p className="mb-4 text-[16px] leading-relaxed text-ink-2">
                    The app would say so instead of repeating dishes or breaking a rule, and suggest the change that helps most:
                  </p>
                  <p className="rounded-[16px] bg-wash px-4 py-3 text-[17px] font-bold text-leaf-press first-letter:uppercase">{fix}</p>
                </>
              ) : (
                <>
                  <p className="mb-3 flex items-center gap-2 text-[20px] font-bold text-leaf">
                    <span className="h-3 w-3 rounded-full bg-leaf" aria-hidden="true" />
                    Yes, there&apos;s enough for a full week
                  </p>
                  <p className="text-[16px] leading-relaxed text-ink-2">
                    Every planned day stays under 20g net carbs and inside your rules.
                  </p>
                </>
              )}
              <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-hair pt-5 sm:grid-cols-4">
                {[
                  ["Recipes that fit", total],
                  ["Breakfasts", breakfast],
                  ["Lunches", lunch],
                  ["Dinners", dinner],
                ].map(([label, n]) => (
                  <div key={label as string}>
                    <dt className="text-[12px] font-semibold text-ink-3">{label}</dt>
                    <dd className="font-display m-0 text-[28px] tabular-nums">{n}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-[13px] leading-relaxed text-ink-3">
                Keto at 20g net carbs, three meals a day, with a stove and oven. A recipe can count as both a lunch and a dinner.
              </p>
            </div>

            <div className="on-dark rounded-[24px] bg-deep p-6 text-white sm:p-7">
              <h2 className="font-display mb-2 text-[24px]">Get the week, not just the answer.</h2>
              <p className="mb-5 text-[15px] leading-relaxed text-white/75">
                Ketoplate plans seven days of keto meals inside your rules, with one shopping list for all of it.
              </p>
              <AppStoreBadge tone="light" />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
