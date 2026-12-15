type Props = { className?: string; ljus?: boolean };

/** Ordmärket: en gaffel i en äggul cirkel + namnet i gemener. */
export default function Logotyp({ className = "", ljus = false }: Props) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-gul text-blak">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" aria-hidden="true">
          <path d="M7.5 2.5v6.5M12 2.5v6.5M16.5 2.5v6.5M7.5 9c0 3 1.8 4.5 4.5 4.5s4.5-1.5 4.5-4.5M12 13.5v8" />
        </svg>
      </span>
      <span
        className={`text-[1.65rem] leading-none font-extrabold tracking-[-0.04em] ${ljus ? "text-white" : "text-blak"}`}
        style={{ fontStretch: "80%" }}
      >
        gaffla
      </span>
    </span>
  );
}
