/** Small pieces shared by the landing sections. */

export const WRAP = "mx-auto w-full max-w-[1220px] px-[clamp(16px,4.4vw,48px)]";
export const SECTION = "py-[clamp(80px,11vw,150px)]";

export function Kicker({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p
      className={`m-0 inline-flex w-fit items-center rounded-full px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] ${
        dark ? "bg-white/12 text-avocado" : "bg-wash text-leaf-press"
      }`}
    >
      {children}
    </p>
  );
}

export function H2({ id, children, className = "" }: { id: string; children: React.ReactNode; className?: string }) {
  return (
    <h2 id={id} className={`font-display m-0 text-[clamp(38px,5.6vw,76px)] leading-[1.0] ${className}`}>
      {children}
    </h2>
  );
}

export function Tick({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}
