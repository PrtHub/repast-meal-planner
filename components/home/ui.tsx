export const WRAP = "mx-auto w-full max-w-[1280px] px-[clamp(18px,4.4vw,56px)]";
export const SECTION = "py-[clamp(88px,11vw,160px)]";

export function Kicker({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p
      className={`m-0 inline-flex w-fit items-center gap-2 text-[12.5px] font-bold uppercase tracking-[0.2em] ${
        dark ? "text-zest" : "text-leaf"
      }`}
    >
      <span className={`h-px w-7 ${dark ? "bg-zest/60" : "bg-leaf/50"}`} />
      {children}
    </p>
  );
}

export function H2({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2 id={id} className={`font-display m-0 text-[clamp(42px,5.6vw,84px)] leading-[0.96] ${className}`}>
      {children}
    </h2>
  );
}

export function Tick({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
      <path d="M3.5 8.5l3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
