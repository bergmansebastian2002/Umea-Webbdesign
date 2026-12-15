"use client";

import { oppettider } from "@/lib/data";
import { klockslag } from "@/lib/tid";
import { useNu } from "@/lib/useNu";

export default function OppettiderLista({ mork = false }: { mork?: boolean }) {
  const nu = useNu();
  return (
    <dl className="siffror">
      {oppettider.map((d, i) => {
        const idag = nu?.dag === i;
        return (
          <div
            key={d.namn}
            className={`flex justify-between gap-6 border-b py-2.5 ${mork ? "border-white/15" : "border-linje"} ${idag ? "font-bold" : ""}`}
          >
            <dt className="flex items-center gap-2">
              {d.namn}
              {idag && (
                <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${mork ? "bg-gul text-blak" : "bg-kobolt text-white"}`}>idag</span>
              )}
            </dt>
            <dd>
              {klockslag(d.oppnar)}–{klockslag(d.stanger)}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
