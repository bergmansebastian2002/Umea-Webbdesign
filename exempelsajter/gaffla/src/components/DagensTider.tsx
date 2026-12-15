"use client";

import { buffe, oppettider } from "@/lib/data";
import { klockslag } from "@/lib/tid";
import { useNu } from "@/lib/useNu";

// Tidslinjen går 10:00–22:00.
const START = 10 * 60;
const SLUT = 22 * 60;
const pos = (min: number) => ((min - START) / (SLUT - START)) * 100;
const TIMMAR = [10, 12, 14, 16, 18, 20, 22];

/** Dagen hos oss som ett tidsschema för idag (vardag eller helg). */
export default function DagensTider() {
  const nu = useNu();
  const dagIndex = nu?.dag ?? 0;
  const dag = oppettider[dagIndex];
  const vardag = dagIndex < 5;

  const rader = [
    ...(vardag ? [{ namn: "Lunchbuffé", fran: buffe.start, till: buffe.slut, stil: "bg-gul text-blak" }] : []),
    { namn: "Pizza, pasta och grill", fran: dag.oppnar, till: dag.stanger, stil: "bg-kobolt text-white" },
    { namn: "Ring och hämta", fran: dag.oppnar, till: dag.stanger, stil: "bg-white text-blak ring-2 ring-inset ring-blak" },
  ];

  const nuPos = nu && nu.minut >= START && nu.minut <= SLUT ? pos(nu.minut) : null;

  return (
    <figure>
      <figcaption className="mb-10 text-gra">
        {nu ? (
          <>
            Så ser det ut idag, <span className="font-semibold text-blak">{dag.namn.toLowerCase()}</span>.
            {!vardag && " Buffén är öppen måndag till fredag."}
          </>
        ) : (
          "Så ser en vardag ut."
        )}
      </figcaption>

      <div className="relative">
        <ul className="space-y-3">
          {rader.map((r) => (
            <li key={r.namn} className="relative h-14 rounded-full bg-dimma">
              <div
                className={`absolute inset-y-0 flex items-center justify-between gap-3 rounded-full px-5 font-semibold ${r.stil}`}
                style={{ left: `${pos(r.fran)}%`, width: `${pos(r.till) - pos(r.fran)}%`, minWidth: "fit-content" }}
              >
                <span className="truncate">{r.namn}</span>
                <span className="siffror hidden text-sm font-normal opacity-80 sm:inline">
                  {klockslag(r.fran)}–{klockslag(r.till)}
                </span>
              </div>
            </li>
          ))}
        </ul>

        {nuPos !== null && (
          <div className="pointer-events-none absolute -top-3 -bottom-3 w-0.5 bg-blak" style={{ left: `${nuPos}%` }} aria-hidden="true">
            <span className="siffror absolute -top-6 left-1/2 -translate-x-1/2 rounded-full bg-blak px-2 py-0.5 text-xs font-bold whitespace-nowrap text-white">
              nu {klockslag(nu!.minut)}
            </span>
          </div>
        )}
      </div>

      <div className="siffror relative mt-3 h-5 text-sm text-gra" aria-hidden="true">
        {TIMMAR.map((h, i) => (
          <span
            key={h}
            className={`absolute ${i === 0 ? "" : i === TIMMAR.length - 1 ? "-translate-x-full" : "-translate-x-1/2"}`}
            style={{ left: `${pos(h * 60)}%` }}
          >
            {h}
          </span>
        ))}
      </div>
    </figure>
  );
}
