import Image from "next/image";
import AppStoreBadge from "@/components/AppStoreBadge";
import Avo from "@/components/Avo";
import Drift from "./Drift";
import { Kicker, Tick, WRAP } from "./ui";

const PLATE_SHADOW = "shadow-[0_30px_60px_-18px_rgba(20,40,29,0.45),0_10px_18px_-10px_rgba(20,40,29,0.3)]";

function Plate({ src, className, depth, delay }: { src: string; className: string; depth: number; delay: string }) {
  return (
    <Drift depth={depth} className={`absolute aspect-square ${className}`}>
      <Image
        src={src}
        alt=""
        width={640}
        height={640}
        sizes="(max-width: 920px) 40vw, 260px"
        className={`h-full w-full animate-float rounded-full object-cover ${PLATE_SHADOW}`}
        style={{ animationDelay: delay }}
      />
    </Drift>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_45%_at_78%_30%,#e2efd3_0%,transparent_100%),radial-gradient(40%_35%_at_10%_0%,#eaf2e2_0%,transparent_100%)]"
      />
      <div
        className={`${WRAP} grid grid-cols-1 items-center gap-[clamp(24px,4vw,64px)] pb-[clamp(56px,7vw,110px)] pt-[clamp(20px,4vw,56px)] min-[921px]:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]`}
      >
        <div className="flex min-w-0 flex-col gap-6">
          <div className="animate-rise">
            <Kicker>Keto meal planner for iPhone</Kicker>
          </div>
          <h1 className="font-display m-0 animate-rise text-[clamp(54px,7.8vw,112px)] leading-[0.95] [animation-delay:80ms]">
            Your keto week, <span className="hl">planned.</span>
          </h1>
          <p className="m-0 max-w-[36ch] animate-rise text-[clamp(18px,1.6vw,21px)] leading-normal text-ink-2 [animation-delay:160ms]">
            Seven days of meals sized to your calories, every day under your carb cap, and one shopping list for
            all of it.
          </p>
          <div className="animate-rise [animation-delay:240ms]">
            <AppStoreBadge />
          </div>
          <ul
            aria-label="At a glance"
            className="m-0 mt-1 grid max-w-[560px] list-none grid-cols-3 gap-4 border-t border-hair p-0 pt-5 animate-rise [animation-delay:320ms]"
          >
            {[
              ["150+", "photographed recipes"],
              ["20g", "net carb cap by default"],
              ["0", "accounts to make"],
            ].map(([n, label]) => (
              <li key={label} className="flex flex-col gap-1.5 text-[14px] leading-snug text-ink-2">
                <b className="font-display text-[28px] leading-none text-ink">{n}</b>
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto grid w-full max-w-[560px] animate-settle place-items-center py-6 min-[921px]:min-h-[620px]">
          <Plate src="/assets/plates/cobb-salad.webp" className="-left-[8%] top-[2%] z-0 w-[40%]" depth={-0.05} delay="0s" />
          <Plate src="/assets/plates/shakshuka-eggs.webp" className="right-[-4%] top-[-2%] z-0 w-[26%]" depth={-0.09} delay="-1.5s" />
          <div className="relative z-10 w-[min(74%,380px)] rotate-[-2deg] overflow-hidden rounded-[34px] bg-sunken shadow-[0_50px_90px_-30px_rgba(20,40,29,0.5),0_24px_40px_-24px_rgba(20,40,29,0.35)] ring-1 ring-black/5">
            <Image
              src="/assets/app/01-today-phone.webp"
              alt="The Today screen in Ketoplate: 15.7g of net carbs left out of 20, with a tofu and avocado bowl up next for lunch."
              width={720}
              height={1195}
              sizes="(max-width: 920px) 74vw, 380px"
              loading="eager"
              fetchPriority="high"
              className="block h-auto w-full"
            />
          </div>
          <Plate src="/assets/plates/salmon-lemon-asparagus.webp" className="bottom-[2%] left-[-2%] z-20 w-[30%]" depth={-0.08} delay="-6s" />
          <div className="absolute left-[2%] top-[34%] z-20 hidden sm:block">
            <Avo mood="happy" sticker="wave" className="h-[96px] w-[96px] drop-shadow-[0_12px_18px_rgba(20,40,29,0.25)]" />
          </div>
          <div className="absolute bottom-[12%] right-[-2%] z-30 flex items-center gap-3 whitespace-nowrap rounded-[18px] bg-card py-3 pl-3 pr-4 shadow-[0_20px_40px_-18px_rgba(20,40,29,0.4)]">
            <span className="grid h-[30px] w-[30px] flex-none place-items-center rounded-full bg-leaf text-white">
              <Tick />
            </span>
            <span>
              <strong className="block text-[15px] leading-tight">7 of 7 days under 20g</strong>
              <span className="block text-[13px] text-ink-2">Planned before you see them</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
