import Avo from "@/components/Avo";
import { FACTS, PRICING } from "@/lib/site";
import Phone from "./Phone";
import { H2, Kicker, SECTION, WRAP } from "./ui";

export default function AskAvo() {
  return (
    <section
      id="avo"
      aria-labelledby="avo-title"
      className={`relative z-10 -mt-12 scroll-mt-16 overflow-hidden rounded-t-[clamp(32px,4vw,56px)] bg-paper ${SECTION}`}
    >
      <div className={WRAP}>
        <div className="flex flex-col items-center gap-6 text-center">
          <Avo mood="chef" className="h-24 w-24 drop-shadow-[0_18px_24px_rgba(20,40,29,0.25)]" />
          <Kicker>Avo, on hand</Kicker>
          <H2 id="avo-title" className="max-w-[15ch]">
            Questions? Off plan? <span className="accent text-leaf">Avo&apos;s got it.</span>
          </H2>
          <p className="m-0 max-w-[54ch] text-[clamp(17px,1.4vw,20px)] leading-relaxed text-ink-2">
            Ask about the dish in front of you, or tell it you ate something else. Either way the answer starts from
            your plan and the carbs you have left today.
          </p>
        </div>

        <div className="mx-auto mt-[clamp(56px,7vw,96px)] grid max-w-[1080px] grid-cols-1 gap-[clamp(56px,7vw,96px)] md:grid-cols-2 md:gap-[clamp(32px,5vw,72px)]">
          <article className="flex flex-col items-center">
            <div className="relative w-[min(80%,340px)]">
              <div aria-hidden="true" className="absolute -inset-[12%] -z-10 rounded-full bg-[radial-gradient(closest-side,#e2efd3,transparent)]" />
              <Phone
                clip="ask"
                label="Recording of the app: on a turkey and avocado salad, asking Avo whether it can be made ahead and why it has so much fat"
                className="w-full"
              />
            </div>
            <div className="mt-10 max-w-[400px] text-center">
              <h3 className="m-0 text-[clamp(24px,2.2vw,30px)] font-extrabold tracking-[-0.02em]">Ask about any recipe</h3>
              <p className="m-0 mt-3 text-[17px] leading-relaxed text-ink-2">
                Make it ahead? Swap the chicken? Avo answers with the recipe and today&apos;s carbs in mind, so the answer
                fits your plan, not just keto in general.
              </p>
              <p className="m-0 mt-4 text-[13.5px] leading-relaxed text-ink-3">
                Part of {PRICING.proName}, up to {FACTS.askAvoPerDay} questions a day. Avo uses AI, so its answers vary
                and the ones in this recording are examples. Check anything important, and always read the label if an
                allergy is serious.
              </p>
            </div>
          </article>

          <article className="flex flex-col items-center md:mt-28">
            <div className="relative w-[min(80%,340px)]">
              <div aria-hidden="true" className="absolute -inset-[12%] -z-10 rounded-full bg-[radial-gradient(closest-side,#eef4d8,transparent)]" />
              <Phone
                clip="ateout"
                label="Recording of the app: logging lunch as something else at about 9g of net carbs; the rest of today keeps the same dinner, resized from a 1.5x to a 1x portion"
                className="w-full"
              />
            </div>
            <div className="mt-10 max-w-[400px] text-center">
              <h3 className="m-0 text-[clamp(24px,2.2vw,30px)] font-extrabold tracking-[-0.02em]">Ate something else?</h3>
              <p className="m-0 mt-3 text-[17px] leading-relaxed text-ink-2">
                Pick a rough guess at the carbs and log it. The rest of the day keeps the same dishes, resized to fit
                what&apos;s left. No food diary to keep.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
