import Image from "next/image";
import Link from "next/link";
import AppStoreBadge from "@/components/AppStoreBadge";
import Avo from "@/components/Avo";
import { PRICING, SITE } from "@/lib/site";
import DesktopQr from "./DesktopQr";
import { FAQ } from "./faq";
import { H2, Kicker, SECTION, Tick, WRAP } from "./ui";

const CARD = "rounded-[28px] bg-card shadow-[0_30px_60px_-40px_rgba(20,40,29,0.45)] ring-1 ring-black/[0.04]";

/* ---------------------------------------------------------------- details */

const DETAILS: { title: string; body: string; icon: React.ReactNode }[] = [
  {
    title: "Make-ahead, flagged the night before",
    body: "Dishes that need starting the evening before show up that evening, so breakfast is never a surprise.",
    icon: <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />,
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
    title: "Check the kitchen first",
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

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <span className="grid h-12 w-12 place-items-center rounded-[15px] bg-wash text-leaf">
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {children}
      </svg>
    </span>
  );
}

export function Details() {
  return (
    <section aria-labelledby="details-title" className={`cv-auto bg-paper !pt-0 ${SECTION}`}>
      <div className={WRAP}>
        <div className="mb-[clamp(40px,5vw,72px)] flex flex-col gap-6">
          <Kicker>The details</Kicker>
          <H2 id="details-title" className="max-w-[18ch]">
            The small things that <span className="accent text-leaf">keep a week going.</span>
          </H2>
        </div>

        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[auto_auto]">
          <li className={`relative isolate flex min-h-[480px] flex-col justify-end overflow-hidden p-7 text-white sm:min-h-[380px] sm:col-span-2 lg:row-span-2 ${CARD}`}>
            <Image
              src="/assets/recipes/beef-taco-bowl.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 620px, 100vw"
              className="-z-10 object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/55 via-45% to-transparent" />
            <p className="m-0 text-[12.5px] font-bold uppercase tracking-[0.18em] text-zest">Cook once, eat twice</p>
            <h3 className="font-display m-0 mt-3 max-w-[16ch] text-[clamp(30px,3vw,44px)] leading-[1.02]">Leftovers, planned in.</h3>
            <p className="m-0 mt-3 max-w-[42ch] text-[16px] leading-relaxed text-white/80">
              Say yes to leftovers and the week counts whole cooks: a dish you make comes back later in the week,
              marked as leftovers, and the shopping list counts it the same way.
            </p>
          </li>
          {DETAILS.slice(0, 2).map((d) => (
            <li key={d.title} className={`flex flex-col gap-4 p-7 ${CARD}`}>
              <Icon>{d.icon}</Icon>
              <h3 className="m-0 text-[19px] font-bold leading-snug">{d.title}</h3>
              <p className="m-0 text-[15.5px] leading-relaxed text-ink-2">{d.body}</p>
            </li>
          ))}
          <li className={`flex flex-col justify-between gap-6 p-7 sm:col-span-2 ${CARD} bg-[linear-gradient(135deg,#ffffff,#eef6e2)]`}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="m-0 text-[19px] font-bold leading-snug">A weight trend, not daily noise</h3>
                <p className="m-0 mt-2 max-w-[44ch] text-[15.5px] leading-relaxed text-ink-2">
                  Log the scale and watch the smoothed line. After a couple of weeks {SITE.name} can estimate your real
                  maintenance calories and offer to use them.
                </p>
              </div>
              <Avo mood="excited" className="hidden h-16 w-16 flex-none sm:block" />
            </div>
            <svg viewBox="0 0 400 80" preserveAspectRatio="none" className="h-20 w-full text-leaf" fill="none" aria-hidden="true">
              <path
                d="M2 14 L20 26 L40 10 L60 30 L80 18 L100 36 L120 24 L140 42 L160 30 L180 46 L200 34 L220 52 L240 40 L260 56 L280 46 L300 62 L320 50 L340 66 L360 56 L380 70 L398 60"
                stroke="currentColor"
                strokeOpacity=".28"
                strokeWidth="1.6"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M2 18 C 80 24, 160 34, 240 45 S 360 60, 398 63"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </li>
        </ul>
        <ul className="m-0 mt-4 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {DETAILS.slice(2).map((d) => (
            <li key={d.title} className={`flex flex-col gap-4 p-7 ${CARD}`}>
              <Icon>{d.icon}</Icon>
              <h3 className="m-0 text-[19px] font-bold leading-snug">{d.title}</h3>
              <p className="m-0 text-[15.5px] leading-relaxed text-ink-2">{d.body}</p>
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
    <section aria-labelledby="privacy-title" className={`cv-auto relative isolate overflow-hidden bg-forest text-cream ${SECTION}`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[-10%] top-[-20%] h-[900px] w-[900px] rounded-full bg-[radial-gradient(closest-side,rgba(30,122,70,0.38),transparent)]" />
        <div className="grain absolute inset-0" />
      </div>
      <div className={`${WRAP} grid grid-cols-1 items-start gap-[clamp(48px,6vw,96px)] lg:grid-cols-2`}>
        <div className="flex flex-col gap-6">
          <Kicker dark>Privacy</Kicker>
          <H2 id="privacy-title">
            No account. <span className="accent text-zest">Your week stays on your phone.</span>
          </H2>
          <p className="m-0 max-w-[42ch] text-[clamp(17px,1.4vw,20px)] leading-relaxed text-cream/70">
            Your measurements, plans, meal log and weight are stored on your iPhone. There&apos;s no sign-up, so
            there&apos;s nothing to log in to.
          </p>
          <Link href="/privacy" className="w-fit font-semibold text-cream underline decoration-cream/40 underline-offset-4 hover:text-zest">
            Read the privacy policy
          </Link>
        </div>
        <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-[clamp(24px,3vw,40px)] backdrop-blur">
          <p className="m-0 text-[12.5px] font-bold uppercase tracking-[0.18em] text-cream/55">What does leave your phone</p>
          <ul className="m-0 mt-4 list-none p-0">
            {LEAVES.map((l) => (
              <li key={l.title} className="border-t border-white/10 py-5 last:pb-0">
                <h3 className="m-0 text-[18px] font-bold">{l.title}</h3>
                <p className="m-0 mt-1.5 text-[16px] leading-relaxed text-cream/65">{l.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- pricing */

const INCLUDED = ["Every recipe", "The weekly plan", "Shopping list", "Cook mode", "Ask Avo"];

export function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className={`relative z-10 -mt-12 scroll-mt-16 rounded-t-[clamp(32px,4vw,56px)] bg-paper ${SECTION}`}
    >
      <div className={WRAP}>
        <div className="flex flex-col items-center gap-6 text-center">
          <Kicker>Pricing</Kicker>
          <H2 id="pricing-title">
            One subscription. <span className="accent text-leaf">The whole app.</span>
          </H2>
          <ul className="m-0 flex list-none flex-wrap justify-center gap-x-6 gap-y-2.5 p-0">
            {INCLUDED.map((f) => (
              <li key={f} className="flex items-center gap-2 text-[15px] font-semibold text-ink-2">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-wash text-leaf">
                  <Tick className="h-3 w-3" />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto mt-[clamp(40px,5vw,64px)] grid max-w-[900px] grid-cols-1 gap-5 md:grid-cols-[1.1fr_0.9fr]">
          <div className="relative isolate flex flex-col overflow-hidden rounded-[32px] bg-forest p-[clamp(28px,3vw,40px)] text-cream shadow-[0_50px_90px_-40px_rgba(11,25,18,0.8)]">
            <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(198,224,107,0.35),transparent)]" />
            <div className="flex items-center justify-between gap-4">
              <p className="m-0 text-[13px] font-bold uppercase tracking-[0.18em] text-zest">Yearly</p>
              <span className="rounded-full bg-zest px-3 py-1.5 text-[13px] font-bold text-forest">{PRICING.trialDays} days free</span>
            </div>
            <p className="m-0 mt-6 flex items-baseline gap-2">
              <strong className="font-display text-[clamp(56px,6vw,76px)] leading-none">{PRICING.yearly.price}</strong>
              <span className="text-[17px] text-cream/65">/ year</span>
            </p>
            <p className="m-0 mt-2 text-cream/70">{PRICING.yearly.perMonth} a month, billed once a year</p>
            <p className="m-0 mt-auto border-t border-white/12 pt-5 text-[15px] text-cream/70 [margin-top:28px]">
              {PRICING.trialDays} days free, then {PRICING.yearly.price} per year. Ask, and the app reminds you two
              days before the trial ends.
            </p>
          </div>
          <div className={`flex flex-col p-[clamp(28px,3vw,40px)] ${CARD} rounded-[32px]`}>
            <p className="m-0 text-[13px] font-bold uppercase tracking-[0.18em] text-ink-2">Monthly</p>
            <p className="m-0 mt-6 flex items-baseline gap-2">
              <strong className="font-display text-[clamp(56px,6vw,76px)] leading-none">{PRICING.monthly.price}</strong>
              <span className="text-[17px] text-ink-2">/ month</span>
            </p>
            <p className="m-0 mt-2 text-ink-2">Billed every month</p>
            <p className="m-0 mt-auto border-t border-hair pt-5 text-[15px] text-ink-2 [margin-top:28px]">No trial. Cancel any time.</p>
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <AppStoreBadge />
        </div>

        <p className="m-0 mx-auto mt-12 max-w-[72ch] border-t border-hair pt-6 text-center text-[13.5px] leading-relaxed text-ink-3">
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
    <section id="faq" aria-labelledby="faq-title" className={`scroll-mt-16 bg-paper !pt-0 ${SECTION}`}>
      <div className={`${WRAP} grid grid-cols-1 items-start gap-[clamp(36px,6vw,96px)] lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]`}>
        <div className="flex flex-col gap-6 lg:sticky lg:top-28">
          <Kicker>Questions</Kicker>
          <H2 id="faq-title">
            Before <span className="accent text-leaf">you start.</span>
          </H2>
          <Avo mood="think" className="mt-2 hidden h-24 w-24 lg:block" />
        </div>
        <div className="border-t border-hair">
          {FAQ.map((f) => (
            <details key={f.q} className="group border-b border-hair">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 text-[clamp(17px,1.4vw,20px)] font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden="true"
                  className="grid h-9 w-9 flex-none place-items-center rounded-full bg-card text-ink-2 shadow-[0_6px_16px_-8px_rgba(20,40,29,0.3)] transition-transform duration-300 group-open:rotate-45 group-open:bg-leaf group-open:text-white"
                >
                  <svg className="h-3.5 w-3.5" viewBox="0 0 14 14" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                    <path d="M7 1v12M1 7h12" />
                  </svg>
                </span>
              </summary>
              <p className="m-0 max-w-[62ch] pb-7 text-[17px] leading-relaxed text-ink-2">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- final call */

const ORBIT = [
  { src: "/assets/plates/bacon-wrapped-asparagus.webp", cls: "left-[4%] top-[12%] w-[clamp(110px,14vw,210px)]", d: "0s" },
  { src: "/assets/plates/chicken-spinach-lemon-skillet.webp", cls: "right-[5%] top-[8%] w-[clamp(120px,16vw,240px)]", d: "-3s" },
  { src: "/assets/plates/shakshuka-eggs.webp", cls: "left-[10%] bottom-[8%] w-[clamp(90px,11vw,170px)]", d: "-5s" },
  { src: "/assets/plates/parmesan-crisps.webp", cls: "right-[12%] bottom-[10%] w-[clamp(80px,10vw,150px)]", d: "-7s" },
];

export function FinalCta() {
  return (
    <section id="download" aria-labelledby="final-title" className="cv-auto relative isolate overflow-hidden bg-forest text-cream">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[1000px] w-[1000px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(30,122,70,0.55),transparent)]" />
        <div className="grain absolute inset-0" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden md:block">
        {ORBIT.map((p) => (
          <Image
            key={p.src}
            src={p.src}
            alt=""
            width={640}
            height={640}
            sizes="240px"
            className={`absolute aspect-square animate-float rounded-full object-cover opacity-90 shadow-[0_40px_70px_-20px_rgba(0,0,0,0.7)] ${p.cls}`}
            style={{ animationDelay: p.d }}
          />
        ))}
      </div>
      <div className={`${WRAP} flex min-h-[min(820px,92svh)] flex-col items-center justify-center py-[clamp(96px,12vw,160px)] text-center`}>
        <Avo mood="happy" sticker="wave" className="h-24 w-24 drop-shadow-[0_18px_24px_rgba(0,0,0,0.35)]" />
        <H2 id="final-title" className="mt-8 max-w-[12ch] !text-[clamp(52px,7.4vw,116px)] !leading-[0.92]">
          Next week, <span className="accent text-zest">planned tonight.</span>
        </H2>
        <p className="m-0 mt-8 max-w-[38ch] text-[clamp(18px,1.6vw,21px)] leading-normal text-cream/72">
          Answer a few questions and get seven days of meals, every one under your cap, with the list to shop them.
        </p>
        <div className="mt-10 flex flex-col items-center gap-6">
          <AppStoreBadge tone="light" className="justify-center" />
          <DesktopQr />
        </div>
      </div>
    </section>
  );
}
