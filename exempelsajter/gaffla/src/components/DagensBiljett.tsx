"use client";

import { buffe, buffeVecka } from "@/lib/data";
import type { Nu } from "@/lib/tid";
import { useNu } from "@/lib/useNu";

/** Vilken buffédag kvittot ska visa: idag före 14, annars nästa vardag. */
function valjDag(nu: Nu) {
  if (nu.dag < 5 && nu.minut < buffe.slut) return { index: nu.dag, rubrik: "Dagens buffé" };
  const nasta = nu.dag < 4 ? nu.dag + 1 : 0;
  return { index: nasta, rubrik: nasta === 0 ? "Buffé på måndag" : "Buffé imorgon" };
}

export default function DagensBiljett({ className = "" }: { className?: string }) {
  const nu = useNu();
  const val = nu ? valjDag(nu) : null;
  const dag = val ? buffeVecka[val.index] : null;

  return (
    <article
      aria-label="Lunchbuffén"
      className={`biljett biljett-in w-[min(21.5rem,calc(100vw-2.5rem))] -rotate-[2.5deg] bg-gul px-7 pt-6 pb-5 text-blak shadow-[0_24px_50px_-18px_rgb(18_22_56/0.55)] ${className}`}
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-xl font-extrabold tracking-tight">{val ? val.rubrik : "Lunchbuffé"}</h2>
        <p className="font-semibold">{dag ? dag.dag.toLowerCase() : "vardagar"}</p>
      </div>
      <div className="perforering my-4" aria-hidden="true" />
      <ul className="min-h-[7.5rem] space-y-2.5 leading-snug">
        {dag
          ? dag.ratter.map((r) => (
              <li key={r.namn} className="flex gap-2.5">
                <span aria-hidden="true" className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-blak" />
                <span>
                  {r.namn}
                  {r.veg && <span className="ml-1.5 rounded-full bg-blak/10 px-1.5 py-px text-[0.8rem] font-semibold whitespace-nowrap">vegetarisk</span>}
                </span>
              </li>
            ))
          : [0, 1, 2].map((i) => (
              <li key={i} className="h-5 rounded bg-blak/10" aria-hidden="true" />
            ))}
      </ul>
      <div className="perforering my-4" aria-hidden="true" />
      <div className="flex items-end justify-between gap-4">
        <p className="siffror text-[0.95rem] leading-tight font-semibold">
          {buffe.tider}
          <br />
          <span className="font-normal">salladsbord och kaffe ingår</span>
        </p>
        <p className="siffror text-[2.1rem] leading-none font-extrabold tracking-tight">
          {buffe.priser[0].pris}
          <span className="ml-1 text-lg">kr</span>
        </p>
      </div>
    </article>
  );
}
