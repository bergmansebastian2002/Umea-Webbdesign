"use client";

import { buffeVecka } from "@/lib/data";
import { useNu } from "@/lib/useNu";

/** Veckans buffé, dagens rad markerad. */
export default function BuffeVecka() {
  const nu = useNu();
  const idag = nu && nu.dag < 5 ? nu.dag : -1;

  return (
    <ol className="divide-y divide-linje border-y border-linje">
      {buffeVecka.map((d, i) => {
        const arIdag = i === idag;
        return (
          <li
            key={d.dag}
            aria-current={arIdag ? "date" : undefined}
            className={`grid grid-cols-1 gap-x-6 gap-y-2 py-5 sm:grid-cols-[7.5rem_1fr] ${arIdag ? "relative -mx-4 rounded-2xl border-0 bg-gul-ljus px-4" : ""}`}
          >
            <p className="flex items-center gap-2 font-extrabold">
              {d.dag}
              {arIdag && <span className="rounded-full bg-blak px-2 py-0.5 text-xs font-bold text-white">idag</span>}
            </p>
            <ul className="space-y-1 text-[1.02rem] leading-snug">
              {d.ratter.map((r) => (
                <li key={r.namn}>
                  {r.namn}
                  {r.veg && <span className="ml-2 text-sm font-semibold text-basilika">vegetarisk</span>}
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ol>
  );
}
