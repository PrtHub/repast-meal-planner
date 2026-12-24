import AppStoreBadge from "@/components/AppStoreBadge";
import { FACTS } from "@/lib/site";
import HeroStage from "./HeroStage";
import { WRAP } from "./ui";

export default function Hero() {
  return (
    <section className="relative isolate -mt-[68px] overflow-hidden bg-forest pt-[68px] text-cream">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-38%] h-[1100px] w-[1500px] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(30,122,70,0.5),transparent)]" />
        <div className="grain absolute inset-0" />
      </div>

      <div className={`${WRAP} flex flex-col items-center pt-[clamp(28px,5.5vh,64px)] text-center`}>
        <p className="m-0 inline-flex animate-rise items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.06] px-4 py-2 text-[12px] font-bold uppercase tracking-[0.18em] text-zest">
          <span className="h-1.5 w-1.5 rounded-full bg-zest shadow-[0_0_12px_2px_rgba(198,224,107,0.8)]" />
          Keto meal planner for iPhone
        </p>
        <h1 className="font-display m-0 mt-6 max-w-[9.6em] animate-rise text-[clamp(52px,7vw,116px)] leading-[0.92] [animation-delay:80ms]">
          Your keto week, <span className="accent text-zest">planned.</span>
        </h1>
        <p className="m-0 mt-6 max-w-[46ch] animate-rise text-[clamp(17px,1.45vw,21px)] leading-[1.5] text-cream/72 [animation-delay:160ms]">
          Tell Avo how you eat. Get seven days of photographed meals, every one under your carb cap, and one list to
          shop them.
        </p>
        <div className="mt-8 animate-rise [animation-delay:240ms]">
          <AppStoreBadge tone="light" className="justify-center" />
        </div>
        <ul className="m-0 mt-6 flex animate-rise list-none flex-wrap justify-center gap-x-5 gap-y-1.5 p-0 text-[13.5px] font-medium text-cream/55 [animation-delay:300ms]">
          <li>{FACTS.recipes} photographed recipes</li>
          <li aria-hidden="true" className="hidden text-cream/25 sm:block">•</li>
          <li>{FACTS.defaultCapG}g net carb cap by default</li>
          <li aria-hidden="true" className="hidden text-cream/25 sm:block">•</li>
          <li>No account to make</li>
        </ul>
      </div>

      <div className="relative mt-[clamp(40px,6vh,72px)] px-[clamp(12px,3vw,40px)]">
        <HeroStage />
        {/* The phones dissolve into the film section below. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-[38%] bg-gradient-to-b from-transparent to-forest" />
      </div>
    </section>
  );
}
