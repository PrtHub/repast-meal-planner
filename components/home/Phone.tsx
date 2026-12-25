import Image from "next/image";
import LoopVideo from "./LoopVideo";

type Clip = { clip: string; label: string };

export type Finish = "natural" | "graphite" | "silver";

const FINISH_CLASS: Record<Finish, { band: string; btn: string }> = {
  natural: { band: "phone-band-natural", btn: "phone-btn-natural" },
  graphite: { band: "phone-band-graphite", btn: "phone-btn-graphite" },
  silver: { band: "phone-band-silver", btn: "phone-btn-silver" },
};

/** Side buttons, in phone widths: action, volume up, volume down; then the side button. */
const BUTTONS: { side: "l" | "r"; top: number; h: number }[] = [
  { side: "l", top: 35.6, h: 9.4 },
  { side: "l", top: 52.3, h: 15.7 },
  { side: "l", top: 72.2, h: 15.7 },
  { side: "r", top: 56.5, h: 24 },
];

/**
 * An iPhone playing a recording of the real app. Built like the real thing: a
 * thin metal band, a black glass border, and a 402 x 874 screen. Every size is
 * in phone widths (cqw), so the frame holds its proportions at any size. The
 * recordings have an empty safe area on top, so the status bar and Dynamic
 * Island are drawn here, laid out as iOS lays them out.
 *
 * Give it one clip, or several plus `active` to crossfade between them in the
 * same phone (only the one showing plays).
 */
export default function Phone({
  clip,
  label = "",
  clips,
  active = 0,
  still,
  priority = false,
  eager = false,
  sizes = "330px",
  className = "",
  tilt = 0,
  finish = "natural",
}: {
  /** Name of a recording in /public/media, e.g. "today". */
  clip?: string;
  label?: string;
  clips?: Clip[];
  active?: number;
  /** A still capture of the app instead of a recording (label is its alt text). */
  still?: string;
  /** Preload + high fetchPriority for the primary above-the-fold LCP phone. */
  priority?: boolean;
  /** Load eagerly at lower priority for secondary above-the-fold phones. */
  eager?: boolean;
  sizes?: string;
  className?: string;
  tilt?: number;
  finish?: Finish;
}) {
  const list: Clip[] = still ? [] : (clips ?? (clip ? [{ clip, label }] : []));
  const f = FINISH_CLASS[finish];
  return (
    <div
      className={`@container relative aspect-[1000/2094] ${className}`}
      style={tilt ? { transform: `rotate(${tilt}deg)` } : undefined}
    >
      {BUTTONS.map((b) => (
        <div
          key={`${b.side}${b.top}`}
          aria-hidden="true"
          className={`absolute w-[1.15cqw] rounded-[0.7cqw] ${f.btn} ${b.side === "l" ? "left-[-0.8cqw]" : "right-[-0.8cqw]"}`}
          style={{ top: `${b.top}cqw`, height: `${b.h}cqw` }}
        />
      ))}

      {/* The band */}
      <div className={`phone-band ${f.band} absolute inset-0 rounded-[17.8cqw] p-[1.3cqw]`}>
        {/* The black glass border, with a dark seam where it meets the band */}
        <div className="h-full rounded-[16.5cqw] bg-[#050606] p-[2.1cqw] shadow-[0_0_0_.22cqw_rgba(0,0,0,.85),inset_0_0_0_.2cqw_rgba(255,255,255,.07)]">
          <div className="@container relative h-full overflow-hidden rounded-[14.4cqw] bg-paper">
            {still ? (
              <Image
                src={still}
                alt={label}
                fill
                preload={priority}
                loading={priority ? undefined : eager ? "eager" : "lazy"}
                fetchPriority={priority ? "high" : eager ? "low" : undefined}
                sizes={sizes}
                className="object-cover object-top"
              />
            ) : null}
            {list.map((c, i) => (
              <LoopVideo
                key={c.clip}
                src={`/media/${c.clip}.mp4`}
                poster={`/media/${c.clip}.webp`}
                label={c.label}
                paused={list.length > 1 && i !== active}
                className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${
                  list.length > 1 && i !== active ? "opacity-0" : "opacity-100"
                }`}
              />
            ))}

            {/* Status bar: time and icons centred in the space either side of the island */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 flex h-[15.1cqw] items-center justify-between text-[4.25cqw] font-bold text-ink"
            >
              <span className="flex w-[34.4cqw] justify-center">9:41</span>
              <span className="flex w-[34.4cqw] items-center justify-center gap-[1.5cqw]">
                <svg
                  viewBox="0 0 20 13"
                  className="w-[4.8cqw]"
                  fill="currentColor"
                >
                  <rect x="0" y="8" width="3.4" height="5" rx="1" />
                  <rect x="5.4" y="5.5" width="3.4" height="7.5" rx="1" />
                  <rect x="10.8" y="3" width="3.4" height="10" rx="1" />
                  <rect x="16.2" y="0" width="3.4" height="13" rx="1" />
                </svg>
                <svg viewBox="0 0 27 13" className="w-[6.6cqw]">
                  <rect
                    x=".5"
                    y=".5"
                    width="23"
                    height="12"
                    rx="3.5"
                    fill="none"
                    stroke="currentColor"
                    opacity=".4"
                  />
                  <rect
                    x="2.5"
                    y="2.5"
                    width="17"
                    height="8"
                    rx="2"
                    fill="currentColor"
                  />
                  <rect
                    x="25"
                    y="4.5"
                    width="1.6"
                    height="4"
                    rx=".8"
                    fill="currentColor"
                    opacity=".4"
                  />
                </svg>
              </span>
            </div>

            {/* Dynamic Island, with its camera lens */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[2.75cqw] h-[9.3cqw] w-[31.3cqw] -translate-x-1/2 rounded-full bg-black"
            >
              <span className="absolute right-[3.2cqw] top-1/2 h-[3.1cqw] w-[3.1cqw] -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_38%_34%,#3b4a6b_0%,#141a2a_38%,#05070c_62%)] shadow-[0_0_0_.35cqw_#0b0c0f]" />
            </div>
          </div>
        </div>
      </div>

      {/* A faint reflection across the glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[1.3cqw] rounded-[16.5cqw] bg-[linear-gradient(118deg,rgba(255,255,255,.13)_0%,rgba(255,255,255,.05)_16%,rgba(255,255,255,0)_30%,rgba(255,255,255,0)_78%,rgba(255,255,255,.04)_100%)]"
      />
    </div>
  );
}
