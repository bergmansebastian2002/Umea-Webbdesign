"use client";

import { useState } from "react";

import { meny } from "@/lib/data";

export default function MenyInnehall() {
  const [baraVeg, setBaraVeg] = useState(false);

  const sektioner = meny
    .map((s) => ({ ...s, ratter: baraVeg ? s.ratter.filter((r) => r.veg) : s.ratter }))
    .filter((s) => s.ratter.length > 0);

  return (
    <>
      {/* Sticky kategorirad under sidhuvudet */}
      <div className="sticky top-[4.5rem] z-30 border-b border-linje bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[90rem] items-center gap-4 px-5 sm:px-8">
          <nav aria-label="Menykategorier" className="-mx-1 min-w-0 flex-1 overflow-x-auto [scrollbar-width:none]">
            <ul className="flex gap-1 py-3">
              {sektioner.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="inline-flex min-h-11 items-center rounded-full px-4 font-semibold whitespace-nowrap transition-colors hover:bg-dimma"
                  >
                    {s.rubrik}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <label className="flex min-h-11 shrink-0 cursor-pointer items-center gap-3 font-semibold">
            <span className="hidden sm:inline">Bara vegetariskt</span>
            <span className="sm:hidden">Veg</span>
            <input
              type="checkbox"
              checked={baraVeg}
              onChange={(e) => setBaraVeg(e.target.checked)}
              className="peer sr-only"
            />
            <span
              aria-hidden="true"
              className="relative h-7 w-12 rounded-full bg-linje transition-colors peer-checked:bg-basilika peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gul after:absolute after:top-1 after:left-1 after:size-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:after:translate-x-5"
            />
          </label>
        </div>
      </div>

      <div className="mx-auto max-w-[90rem] px-5 pb-24 sm:px-8">
        {sektioner.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-40 border-b border-linje py-14 last:border-0 sm:py-18">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,2fr)] lg:gap-16">
              <div>
                <h2 className="rubrik text-[clamp(2.4rem,4.4vw,3.6rem)]">{s.rubrik}</h2>
                {s.ingress && <p className="mt-4 max-w-[38ch] text-gra">{s.ingress}</p>}
              </div>
              <ul className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
                {s.ratter.map((r) => (
                  <li key={r.namn} className="flex items-baseline justify-between gap-6 border-b border-linje py-4">
                    <div>
                      <p className="text-lg font-bold">
                        {r.namn}
                        {r.veg && (
                          <span className="ml-2 align-middle text-sm font-semibold text-basilika">vegetarisk</span>
                        )}
                      </p>
                      <p className="text-gra">{r.besk}</p>
                    </div>
                    <p className="siffror text-lg font-bold whitespace-nowrap">{r.pris} kr</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
