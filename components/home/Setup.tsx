import Avo from "@/components/Avo";
import Phone from "./Phone";
import { H2, Kicker, SECTION, WRAP } from "./ui";

const STEPS = [
  {
    clip: "chat",
    n: "01",
    title: "A chat, not a form",
    body: "Avo asks one thing at a time: your name, your goal, your height and weight, how active you are. Then it does the maths.",
    label: "Recording of the app: the setup chat with Avo, answering name, experience, goal and body questions",
  },
  {
    clip: "taste",
    n: "02",
    title: "A quick taste game",
    body: "Five rounds of this or that with real dishes, then tap anything you never want. It stays off your plate.",
    label: "Recording of the app: picking between two dishes five times, then marking mushrooms and anchovies as a hard no",
  },
  {
    clip: "reveal",
    n: "03",
    title: "Your numbers, then your week",
    body: "Calories, carbs and protein worked out for you, Day 1 with photos, and one tap to build the other six days.",
    label: "Recording of the app: Avo reveals daily targets and Day 1, then builds the week",
  },
];

export default function Setup() {
  return (
    <section
      id="how"
      aria-labelledby="setup-title"
      className={`relative z-10 -mt-12 scroll-mt-16 rounded-t-[clamp(32px,4vw,56px)] bg-paper ${SECTION}`}
    >
      <div className={`${WRAP}`}>
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="flex flex-col gap-6">
            <Kicker>Meet Avo</Kicker>
            <H2 id="setup-title">
              Setup is a <span className="accent text-leaf">conversation.</span>
            </H2>
            <p className="m-0 max-w-[52ch] text-[clamp(17px,1.4vw,20px)] leading-relaxed text-ink-2">
              No forms. Avo, the app&apos;s avocado host, asks a few questions, learns your taste with real dishes, and
              builds your week while you watch. You can change any answer later in Settings.
            </p>
          </div>
          <div className="hidden items-center gap-4 rounded-[26px] bg-card p-4 pr-6 shadow-[0_30px_60px_-36px_rgba(20,40,29,0.45)] lg:flex">
            <Avo mood="wink" sticker="bacon" className="h-20 w-20" />
            <p className="m-0 max-w-[24ch] text-[16px] font-semibold leading-snug">
              &ldquo;Love it. We&apos;ll do it with bacon, not boredom.&rdquo;
              <span className="mt-1 block text-[13px] font-medium text-ink-3">Avo, after you pick a goal</span>
            </p>
          </div>
        </div>

        <ol className="m-0 mt-[clamp(48px,6vw,88px)] flex snap-x snap-mandatory list-none gap-5 overflow-x-auto p-0 pb-4 [scrollbar-width:none] lg:grid lg:grid-cols-3 lg:gap-[clamp(24px,3vw,48px)] lg:overflow-visible lg:pb-0">
          {STEPS.map((s, i) => (
            <li key={s.clip} className={`w-[78%] shrink-0 snap-center sm:w-[46%] lg:w-auto ${i === 1 ? "lg:-translate-y-14" : ""}`}>
              <Phone clip={s.clip} label={s.label} className="mx-auto w-full max-w-[330px]" />
              <div className="mx-auto mt-9 max-w-[330px]">
                <span className="font-display text-[15px] tracking-[0.08em] text-leaf">{s.n}</span>
                <h3 className="m-0 mt-2 text-[24px] font-extrabold tracking-[-0.02em]">{s.title}</h3>
                <p className="m-0 mt-2.5 text-[16px] leading-relaxed text-ink-2">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
