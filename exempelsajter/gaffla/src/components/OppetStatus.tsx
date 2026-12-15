"use client";

import { oppetStatus } from "@/lib/tid";
import { useNu } from "@/lib/useNu";

/** "Öppet nu till 21:00" med pulsprick. Tom rad under serverrendering. */
export default function OppetStatus({ className = "" }: { className?: string }) {
  const nu = useNu();
  const status = nu ? oppetStatus(nu) : null;
  return (
    <p className={`inline-flex min-h-9 items-center gap-2.5 rounded-full bg-white/12 px-4 text-[0.95rem] font-semibold ${className}`} aria-live="polite">
      <span
        className={`size-2.5 rounded-full ${status ? (status.oppet ? "bg-[#5ee39a]" : "bg-gul") : "bg-white/40"}`}
        aria-hidden="true"
      />
      <span className="siffror">{status ? status.text : "Öppet alla dagar"}</span>
    </p>
  );
}
