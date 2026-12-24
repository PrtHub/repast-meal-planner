/**
 * Avo, the app's host: half an avocado with a face. A web copy of the app's
 * drawing (src/components/onboarding/Avo.tsx in the app repo), same paths and
 * colours, so the site and the app show the same character.
 */

export type AvoMood = "happy" | "wink" | "excited" | "chef" | "think" | "peek";

const INK = "#14281D";
const SKIN = "#2E6B3C";
const HAND = "#3C8A4E";
const FLESH = "#D7EBA6";
const PIT = "#9A6337";
const PIT_SHINE = "#C08A5C";
const BLUSH = "#F29A8E";
const LEAF = "#B8D86B";

export default function Avo({
  mood = "happy",
  sticker,
  className = "w-16 h-16",
  title,
}: {
  mood?: AvoMood;
  sticker?: "wave" | "bacon";
  className?: string;
  /** Give Avo a title only where it carries meaning; otherwise it is decoration. */
  title?: string;
}) {
  const hat = mood === "chef";
  const viewBox = sticker ? "-4 -6 76 74" : "0 -2 64 66";
  return (
    <svg
      className={className}
      viewBox={viewBox}
      xmlns="http://www.w3.org/2000/svg"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path
        d="M32 5C23 5 18.5 14 16.5 23 14 34 9 39.5 9 47c0 9.5 10 14 23 14s23-4.5 23-14c0-7.5-5-13-7.5-24C45.5 14 41 5 32 5Z"
        fill={SKIN}
      />
      <path
        d="M32 9.5c-6.8 0-10.6 7.5-12.3 15.2C17.5 34.5 13.5 39.4 13.5 46c0 7.6 8.2 11 18.5 11s18.5-3.4 18.5-11c0-6.6-4-11.5-6.2-21.3C42.6 17 38.8 9.5 32 9.5Z"
        fill={FLESH}
      />
      <circle cx="32" cy="45.5" r="8.5" fill={PIT} />
      <circle cx="29.4" cy="42.8" r="2.4" fill={PIT_SHINE} />
      <Face mood={mood} />
      {!hat ? <path d="M33 6.6c3.5-4.6 9-4.7 10.6-4.4-.6 4.3-4.4 7.7-9.9 6.7Z" fill={LEAF} /> : null}
      {hat ? (
        <>
          <path
            d="M21.5 13.5a5.2 5.2 0 0 1 4.3-7.4 6.4 6.4 0 0 1 12.4 0 5.2 5.2 0 0 1 4.3 7.4v3.6h-21Z"
            fill="#FFFFFF"
            stroke="#DFE6DA"
            strokeWidth="1"
          />
          <rect x="21.5" y="14.7" width="21" height="1" fill="#DFE6DA" />
        </>
      ) : null}
      {sticker === "wave" ? (
        <>
          <path d="M54 34c3.4-2.4 5.6-6.4 5.8-10" stroke={SKIN} strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <circle cx="60" cy="22.4" r="3.4" fill={HAND} />
          <path d="M63.6 16.6l1.8-1.8M65.4 21h2.4" stroke={LEAF} strokeWidth="1.6" strokeLinecap="round" />
        </>
      ) : null}
      {sticker === "bacon" ? (
        <>
          <path d="M41 55c3-2.6 5.4.6 8.4-1.6s5.2.8 8.2-1.4" stroke="#C0503A" strokeWidth="4.4" fill="none" strokeLinecap="round" />
          <path d="M41.4 54.6c3-2.4 5.4.6 8.4-1.6s5.2.8 8.2-1.4" stroke="#F3D2C1" strokeWidth="1.1" fill="none" strokeLinecap="round" />
        </>
      ) : null}
    </svg>
  );
}

function Eye({ x }: { x: number }) {
  return (
    <>
      <ellipse cx={x} cy="29" rx="2.1" ry="2.6" fill={INK} />
      <circle cx={x + 0.7} cy="28.1" r="0.75" fill="#FFFFFF" />
    </>
  );
}

function Cheeks() {
  return (
    <>
      <circle cx="22.6" cy="33" r="2.1" fill={BLUSH} opacity="0.6" />
      <circle cx="41.4" cy="33" r="2.1" fill={BLUSH} opacity="0.6" />
    </>
  );
}

const SMILE = "M28.8 33.2q3.2 2.8 6.4 0";

function OpenMouth() {
  return (
    <>
      <path d="M28.4 32.4h7.2q-.4 4.8-3.6 4.8t-3.6-4.8Z" fill={INK} />
      <path d="M30.2 35.6q1.8-1.2 3.6 0q-.6 1.3-1.8 1.3t-1.8-1.3Z" fill={BLUSH} />
    </>
  );
}

function Face({ mood }: { mood: AvoMood }) {
  const line = { stroke: INK, strokeWidth: 1.8, fill: "none", strokeLinecap: "round" as const };
  if (mood === "wink") {
    return (
      <>
        <path d="M24.2 29.3q2.2-2 4.4 0" {...line} />
        <Eye x={37.6} />
        <path d={SMILE} {...line} />
        <Cheeks />
      </>
    );
  }
  if (mood === "excited" || mood === "chef") {
    return (
      <>
        <path d="M24.2 29.6q2.2-2.6 4.4 0M35.4 29.6q2.2-2.6 4.4 0" {...line} strokeWidth={1.9} />
        <OpenMouth />
        <Cheeks />
      </>
    );
  }
  if (mood === "think") {
    return (
      <>
        <ellipse cx="27.4" cy="27.8" rx="2.1" ry="2.6" fill={INK} />
        <circle cx="28.3" cy="26.7" r="0.75" fill="#FFFFFF" />
        <ellipse cx="38.6" cy="27.8" rx="2.1" ry="2.6" fill={INK} />
        <circle cx="39.5" cy="26.7" r="0.75" fill="#FFFFFF" />
        <path d="M35.8 23.2q2.4-1.5 4.8-.3" {...line} strokeWidth={1.5} />
        <path d="M29.4 34.3q2.6-1.3 5.4.3" {...line} />
        <circle cx="22.6" cy="33" r="2.1" fill={BLUSH} opacity="0.6" />
        <path d="M51.5 45c-3-1.6-6.2-3.6-8.6-5.6" stroke={SKIN} strokeWidth="3" fill="none" strokeLinecap="round" />
        <ellipse cx="41" cy="38.4" rx="3.4" ry="2.8" fill={HAND} />
      </>
    );
  }
  if (mood === "peek") {
    return (
      <>
        <OpenMouth />
        <Cheeks />
        <ellipse cx="25.6" cy="29.2" rx="5" ry="3.8" fill={HAND} />
        <ellipse cx="38.4" cy="29.2" rx="5" ry="3.8" fill={HAND} />
        <path d="M23.2 28.4h4.6M36 28.4h4.6" stroke={SKIN} strokeWidth="0.9" strokeLinecap="round" />
      </>
    );
  }
  return (
    <>
      <Eye x={26.4} />
      <Eye x={37.6} />
      <path d={SMILE} {...line} />
      <Cheeks />
    </>
  );
}
