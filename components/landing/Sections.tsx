import Image from "next/image";
import Link from "next/link";
import AppStoreBadge from "@/components/AppStoreBadge";
import Avo from "@/components/Avo";
import { FACTS, PRICING, SITE } from "@/lib/site";
import CarbWall from "./CarbWall";
import DesktopQr from "./DesktopQr";
import Story from "./Story";
import { DISHES_A, DISHES_B, FAQ, SETUP_ROWS, type Dish } from "./data";
import s from "./landing.module.css";
import { H2, Kicker, SECTION, Tick, WRAP } from "./ui";

const PROSE = "m-0 max-w-[58ch] text-[17px] leading-relaxed text-ink-2 [text-wrap:pretty]";
const CARD_SHADOW = "shadow-[0_30px_60px_-36px_rgba(20,40,29,0.35)]";

/* ---------------------------------------------------------------- the carb cap */

export function CarbCap() {
  return (
    <section id="how" aria-labelledby="wall-title" className={SECTION}>
      <div className={`${WRAP} grid grid-cols-1 items-center gap-[clamp(36px,6vw,96px)] min-[921px]:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]`}>
        <div className="flex min-w-0 flex-col gap-6">
          <Kicker>The carb cap</Kicker>
          <H2 id="wall-title">
            Every day stops short of <span className="hl">the wall.</span>
          </H2>
          <p className={PROSE}>
            Most trackers add up your carbs after you&apos;ve eaten them, then turn the number red. {SITE.name} works the
            other way round. Each day is built under your cap before you see it, so there&apos;s nothing to undo.
          </p>
          <p className={PROSE}>Here is a sample week at a 20g net cap and 1,690 calories a day.</p>
        </div>
        <CarbWall />
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- setup with Avo */

export function Setup() {
  return (
    <section aria-labelledby="setup-title" className={`${SECTION} pt-0`}>
      <div className={`${WRAP} grid grid-cols-1 items-start gap-[clamp(36px,6vw,96px)] min-[921px]:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]`}>
        <div className="flex min-w-0 flex-col gap-6 min-[921px]:sticky min-[921px]:top-[120px]">
          <Kicker>Meet Avo</Kicker>
          <H2 id="setup-title">
            Tell Avo <span className="hl">how you eat.</span>
          </H2>
          <p className={PROSE}>
            Setup is a short chat, not a form. Avo asks about your body and goal, what you won&apos;t eat, and how long
            you want to cook, then plays a quick game of &ldquo;which would you rather&rdquo; with real dishes to learn
            your taste. Your first week is built while you watch.
          </p>
          <p className={PROSE}>Change any answer later in Settings.</p>
          <div className="flex items-end gap-4">
            <Avo mood="excited" className="h-24 w-24 drop-shadow-[0_12px_18px_rgba(20,40,29,0.2)]" />
            <div className="mb-3 rounded-[20px] rounded-bl-md bg-card px-4 py-3 text-[16px] font-semibold shadow-[0_16px_30px_-20px_rgba(20,40,29,0.4)]">
              Tap what you don&apos;t eat. I&apos;ll never sneak it in.
            </div>
          </div>
        </div>
        <div className={`rounded-[28px] bg-card p-[clamp(20px,3vw,34px)] ${CARD_SHADOW}`} aria-label="The choices your plan is built from">
          <div className="flex items-baseline justify-between border-b border-dashed border-hair pb-4">
            <span className="font-display text-[24px]">Your plan</span>
            <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-ink-3">Built from your answers</span>
          </div>
          {SETUP_ROWS.map((row) => (
            <div
              key={row.cap}
              className="grid grid-cols-1 gap-2.5 border-b border-hair py-[18px] last:border-b-0 last:pb-0 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-4"
            >
              <p className="m-0 pt-0 text-[12px] font-bold uppercase tracking-[0.14em] text-ink-2 sm:pt-[7px]">{row.cap}</p>
              <div className="flex flex-wrap gap-2">
                {row.chips.map((c, i) => (
                  <span
                    key={c}
                    className={`rounded-full px-3 py-1.5 text-[14px] font-semibold ${i === 0 ? "bg-leaf text-white" : "bg-sunken text-ink"}`}
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- the tour */

export function Tour() {
  return (
    <section aria-labelledby="tour-title" className={`${SECTION} pt-0`}>
      <div className={WRAP}>
        <div className="mb-[clamp(16px,3vw,32px)] flex flex-col gap-5">
          <Kicker>Inside the app</Kicker>
          <H2 id="tour-title">
            Less deciding. <span className="hl">More eating.</span>
          </H2>
        </div>
        <Story />
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- recipes */

function DishCard({ dish, hidden = false }: { dish: Dish; hidden?: boolean }) {
  return (
    <figure className="m-0 w-[clamp(220px,22vw,300px)] flex-none" aria-hidden={hidden || undefined}>
      <Image
        src={`/assets/dishes/${dish.id}.webp`}
        alt={hidden ? "" : dish.name}
        width={720}
        height={480}
        sizes="300px"
        className="aspect-[3/2] h-auto w-full rounded-[18px] bg-leaf-deep object-cover"
      />
      <figcaption className="flex flex-col gap-0.5 px-1 pt-3">
        <span className="text-[16px] font-semibold leading-snug text-white">{dish.name}</span>
        <span className="text-[14px] tabular-nums text-white/70">
          {dish.netCarbs}g net carbs · {dish.minutes} min
          {dish.vegetarian ? <b className="font-semibold text-avocado"> · Vegetarian</b> : null}
        </span>
      </figcaption>
    </figure>
  );
}

function Marquee({ dishes, reverse = false }: { dishes: Dish[]; reverse?: boolean }) {
  return (
    <div className={`${s.marquee} ${reverse ? s.reverse : ""}`}>
      <div className={s.track2}>
        {dishes.map((d) => (
          <DishCard key={d.id} dish={d} />
        ))}
        {dishes.map((d) => (
          <DishCard key={`${d.id}-loop`} dish={d} hidden />
        ))}
      </div>
    </div>
  );
}

export function Recipes() {
  return (
    <section
      id="recipes"
      aria-labelledby="recipes-title"
      className={`grain on-dark ${SECTION} bg-[radial-gradient(120%_90%_at_20%_0%,#1e7a46_0%,#14512f_45%,#0f3a23_100%)] text-white`}
    >
      <div className={`${WRAP} mb-[clamp(36px,5vw,64px)] flex flex-col gap-5`}>
        <Kicker dark>The recipes</Kicker>
        <H2 id="recipes-title">
          {FACTS.recipes} keto recipes. <span className="hl">Every one photographed.</span>
        </H2>
        <p className="m-0 max-w-[58ch] text-[17px] leading-relaxed text-white/75">
          Real food you&apos;d cook anyway, written for weeknights. Each one is scaled to your portion, with the
          nutrition worked out from its ingredients.
        </p>
      </div>
      <Marquee dishes={DISHES_A} />
      <Marquee dishes={DISHES_B} reverse />
      <div className={`${WRAP} mt-[clamp(32px,5vw,56px)]`}>
        <p className="m-0 text-[15px] text-white/70">
          Net carbs per serving at the standard portion. Your plan scales each recipe to your calories.
        </p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Ask Avo */

const QUESTIONS = [
  "Can I make this ahead?",
  "Can I use chicken thighs instead?",
  "No cauliflower in the shop. What else works?",
  "Does this still fit today if I had a latte?",
];

export function AskAvo() {
  return (
    <section id="avo" aria-labelledby="avo-title" className={SECTION}>
      <div className={`${WRAP} grid grid-cols-1 items-center gap-[clamp(36px,6vw,96px)] min-[921px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]`}>
        <div className="relative order-2 mx-auto w-full max-w-[420px] min-[921px]:order-1">
          <div className={`overflow-hidden rounded-[32px] ${CARD_SHADOW} ring-1 ring-black/5`}>
            <Image
              src="/assets/app/05-ask-avo-phone.webp"
              alt="Ask Avo on a recipe: asked whether it can be made ahead and whether chicken works instead, Avo answers and notes dinner still fits under 20g."
              width={720}
              height={1195}
              sizes="(max-width: 920px) 90vw, 420px"
              className="block h-auto w-full"
            />
          </div>
          <Avo mood="chef" className="absolute -right-6 -top-10 h-28 w-28 drop-shadow-[0_14px_20px_rgba(20,40,29,0.25)]" />
        </div>
        <div className="order-1 flex min-w-0 flex-col gap-6 min-[921px]:order-2">
          <Kicker>Ask Avo</Kicker>
          <H2 id="avo-title">
            Questions? <span className="hl">Ask Avo.</span>
          </H2>
          <p className={PROSE}>
            Ask about the dish in front of you. Avo answers with the recipe and the carbs you have left today in mind,
            so the answer fits your plan, not just keto in general.
          </p>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
            {QUESTIONS.map((q) => (
              <li key={q} className="w-fit rounded-[18px] rounded-br-md bg-leaf px-4 py-2.5 text-[15px] font-semibold text-white">
                {q}
              </li>
            ))}
          </ul>
          <p className="m-0 max-w-[52ch] text-[14px] leading-relaxed text-ink-3">
            Part of {PRICING.proName}, up to {FACTS.askAvoPerDay} questions a day. Avo uses AI to answer, so check
            anything important, and always read the label if an allergy is serious.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- details */

const DETAILS: { title: string; body: string; icon: React.ReactNode }[] = [
  {
    title: "Make-ahead, flagged the night before",
    body: "Dishes that need starting the evening before show up that evening, so breakfast is never a surprise.",
    icon: <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />,
  },
  {
    title: "Leftovers planned in",
    body: "Cook once, eat twice. The week counts whole cooks, and so does the shopping list.",
    icon: (
      <>
        <path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-6z" />
        <path d="M2 10h20M9 6.5c0-1 .8-1.5 1.5-2.5M13 6.5c0-1 .8-1.5 1.5-2.5" />
      </>
    ),
  },
  {
    title: "Swaps with the carb difference",
    body: "Out of an ingredient? Each substitute shows what it does to the carbs before you use it.",
    icon: <path d="M7 7h11l-3-3M17 17H6l3 3" />,
  },
  {
    title: "Electrolytes, early on",
    body: "Sodium, potassium and magnesium for the day, through your first weeks of keto.",
    icon: <path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z" />,
  },
  {
    title: "A weight trend, not daily noise",
    body: `Log the scale and watch the smoothed line. After a couple of weeks ${SITE.name} can estimate your real maintenance calories and offer to use them.`,
    icon: (
      <>
        <path d="M3 17c4-1 5-6 9-7s5 2 9-4" />
        <path d="M3 21h18" />
      </>
    ),
  },
  {
    title: "Check the kitchen before you shop",
    body: "Walk through the staples once: need it or have it. What you have stays off the list.",
    icon: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="3" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </>
    ),
  },
  {
    title: "Reminders that name the dish",
    body: "An evening nudge with tonight's dinner in it, and one on shopping day. Off until you turn them on.",
    icon: (
      <>
        <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16z" />
        <path d="M10 20.5a2 2 0 0 0 4 0" />
      </>
    ),
  },
  {
    title: "Your cooking time",
    body: "Choose 15, 20 or 30 minutes, an hour, or no limit, and the plan stays inside it.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  },
];

export function Details() {
  return (
    <section aria-labelledby="details-title" className={`${SECTION} pt-0`}>
      <div className={WRAP}>
        <div className="mb-[clamp(36px,5vw,64px)] flex flex-col gap-5">
          <Kicker>The details</Kicker>
          <H2 id="details-title">
            The small things that <span className="hl">keep a week going.</span>
          </H2>
        </div>
        <ul className="m-0 grid list-none grid-cols-1 gap-x-[clamp(32px,5vw,80px)] p-0 md:grid-cols-2">
          {DETAILS.map((d) => (
            <li key={d.title} className="grid grid-cols-[48px_minmax(0,1fr)] gap-4 border-t border-hair py-[26px]">
              <span className="grid h-11 w-11 place-items-center rounded-[14px] bg-wash text-leaf">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {d.icon}
                </svg>
              </span>
              <div>
                <h3 className="m-0 mb-1.5 text-[18px] font-bold leading-snug">{d.title}</h3>
                <p className="m-0 text-[16px] leading-relaxed text-ink-2">{d.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- privacy */

const LEAVES = [
  {
    title: "Your purchase",
    body: "Apple takes the payment. RevenueCat confirms your subscription using an anonymous ID.",
  },
  {
    title: "Anonymous usage data",
    body: "Which screens you finish and how the subscription screen does. Never your measurements, meals or weight, and you can switch it off in Settings.",
  },
  {
    title: "Questions to Avo",
    body: "Only the question you type and the recipe it's about, sent when you ask.",
  },
];

export function Privacy() {
  return (
    <section aria-labelledby="privacy-title" className={`grain on-dark ${SECTION} bg-deep text-white`}>
      <div className={`${WRAP} grid grid-cols-1 items-start gap-[clamp(36px,6vw,96px)] min-[921px]:grid-cols-2`}>
        <div className="flex flex-col gap-6">
          <Kicker dark>Privacy</Kicker>
          <H2 id="privacy-title">
            No account. <span className="hl">Your week stays on your phone.</span>
          </H2>
          <p className="m-0 max-w-[40ch] text-[19px] leading-relaxed text-white/75">
            Your measurements, plans, meal log and weight are stored on your iPhone. There&apos;s no sign-up, so
            there&apos;s nothing to log in to.
          </p>
          <Link href="/privacy" className="w-fit font-semibold text-white underline underline-offset-4 hover:text-avocado">
            Read the privacy policy
          </Link>
        </div>
        <div>
          <p className="m-0 mb-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-white/60">What does leave your phone</p>
          <ul className="m-0 list-none p-0">
            {LEAVES.map((l) => (
              <li key={l.title} className="border-t border-white/15 py-5">
                <h3 className="m-0 mb-1 text-[18px] font-bold">{l.title}</h3>
                <p className="m-0 text-[16px] leading-relaxed text-white/70">{l.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- pricing */

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className={SECTION}>
      <div className={WRAP}>
        <div className="grid grid-cols-1 items-center gap-[clamp(36px,5vw,64px)] xl:grid-cols-[minmax(0,1fr)_420px]">
          <div className="flex flex-col items-start gap-5">
            <Kicker>Pricing</Kicker>
            <H2 id="pricing-title">
              One subscription. <span className="hl">The whole app.</span>
            </H2>
            <ul className="m-0 mt-2 flex list-none flex-wrap gap-x-6 gap-y-2.5 p-0">
              {["Every recipe", "The weekly plan", "Shopping list", "Cook mode", "Ask Avo"].map((f) => (
                <li key={f} className="flex items-center gap-2 text-[15px] font-semibold text-ink-2">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-wash text-leaf">
                    <Tick className="h-3 w-3" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-3">
              <AppStoreBadge />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 xl:grid-cols-1">
            <div className="relative flex flex-col gap-3 rounded-[28px] bg-[radial-gradient(120%_120%_at_0%_0%,#2a8a52_0%,#1e7a46_40%,#14512f_100%)] p-[30px] text-white shadow-[0_30px_60px_-30px_rgba(30,122,70,0.6)]">
              <span className="absolute right-[26px] top-[26px] rounded-full bg-avocado px-3 py-1.5 text-[13px] font-bold text-ink">
                {PRICING.trialDays} days free
              </span>
              <p className="m-0 text-[12px] font-bold uppercase tracking-[0.14em]">Yearly</p>
              <p className="m-0 mt-1.5 flex items-baseline gap-1.5">
                <strong className="font-display text-[clamp(52px,6vw,68px)] leading-none">{PRICING.yearly.price}</strong>
                <span className="text-[17px] opacity-75">/ year</span>
              </p>
              <p className="m-0 text-white/80">{PRICING.yearly.perMonth} a month, billed once a year</p>
              <p className="m-0 mt-2 border-t border-white/20 pt-4 text-[15px] text-white/80">
                {PRICING.trialDays} days free, then {PRICING.yearly.price} per year.
              </p>
            </div>
            <div className={`flex flex-col gap-3 rounded-[28px] bg-card p-[30px] ${CARD_SHADOW}`}>
              <p className="m-0 text-[12px] font-bold uppercase tracking-[0.14em]">Monthly</p>
              <p className="m-0 mt-1.5 flex items-baseline gap-1.5">
                <strong className="font-display text-[clamp(52px,6vw,68px)] leading-none">{PRICING.monthly.price}</strong>
                <span className="text-[17px] text-ink-2">/ month</span>
              </p>
              <p className="m-0 text-ink-2">Billed every month</p>
              <p className="m-0 mt-2 border-t border-hair pt-4 text-[15px] text-ink-2">No trial. Cancel any time.</p>
            </div>
          </div>
        </div>
        <p className="m-0 mt-12 max-w-[72ch] border-t border-hair pt-6 text-[14px] leading-relaxed text-ink-2">
          Prices in US dollars; the App Store shows the price in your currency before you buy. Payment is charged to
          your Apple ID. Subscriptions renew automatically unless cancelled at least 24 hours before the end of the
          current period, and can be managed or cancelled in your App Store account settings.{" "}
          <Link href="/terms" className="font-semibold text-ink underline underline-offset-2">
            Terms of use
          </Link>{" "}
          ·{" "}
          <Link href="/privacy" className="font-semibold text-ink underline underline-offset-2">
            Privacy policy
          </Link>
        </p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- questions */

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className={`${SECTION} pt-0`}>
      <div className={`${WRAP} grid grid-cols-1 items-start gap-[clamp(36px,6vw,96px)] min-[921px]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]`}>
        <div className="flex flex-col gap-5">
          <Kicker>Questions</Kicker>
          <H2 id="faq-title">
            Before <span className="hl">you start.</span>
          </H2>
          <Avo mood="think" className="mt-2 hidden h-24 w-24 min-[921px]:block" />
        </div>
        <div className="border-t border-hair">
          {FAQ.map((f) => (
            <details key={f.q} className="group border-b border-hair">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-[22px] text-[19px] font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden="true"
                  className="grid h-8 w-8 flex-none place-items-center rounded-full bg-sunken text-ink-2 transition-transform duration-300 group-open:rotate-45"
                >
                  <svg className="h-3.5 w-3.5" viewBox="0 0 14 14" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                    <path d="M7 1v12M1 7h12" />
                  </svg>
                </span>
              </summary>
              <p className="m-0 max-w-[60ch] pb-6 text-[17px] leading-relaxed text-ink-2">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- final call */

export function FinalCta() {
  return (
    <section id="download" aria-labelledby="final-title" className="pb-[clamp(64px,9vw,120px)]">
      <div className={WRAP}>
        <div className="grain on-dark relative grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[clamp(28px,4vw,44px)] bg-[radial-gradient(120%_120%_at_0%_0%,#2a8a52_0%,#1e7a46_45%,#14512f_100%)] p-[clamp(36px,6vw,84px)] text-white min-[861px]:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div className="relative z-10 flex flex-col gap-5">
            <H2 id="final-title">
              Next week, <span className="hl">planned tonight.</span>
            </H2>
            <p className="m-0 max-w-[36ch] text-[clamp(18px,1.6vw,21px)] leading-normal text-white/85">
              Answer a few questions and get seven days of meals, every one under your cap, with the list to shop them.
            </p>
            <AppStoreBadge tone="light" />
            <DesktopQr />
          </div>
          <div aria-hidden="true" className="relative h-[clamp(200px,46vw,260px)] min-[861px]:h-auto min-[861px]:min-h-[320px]">
            <Image
              src="/assets/plates/bacon-wrapped-asparagus.webp"
              alt=""
              width={640}
              height={640}
              sizes="300px"
              className="absolute right-[-4%] top-0 aspect-square w-[58%] rounded-full object-cover shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)] min-[861px]:top-[-6%] min-[861px]:w-[64%]"
            />
            <Image
              src="/assets/plates/parmesan-crisps.webp"
              alt=""
              width={640}
              height={640}
              sizes="240px"
              className="absolute bottom-[-4%] left-[4%] aspect-square w-[44%] rounded-full object-cover shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]"
            />
            <Avo mood="happy" sticker="bacon" className="absolute bottom-[8%] right-[6%] h-28 w-28 drop-shadow-[0_14px_20px_rgba(0,0,0,0.3)]" />
          </div>
        </div>
      </div>
    </section>
  );
}
