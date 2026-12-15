import type { Metadata } from "next";
import Link from "next/link";

import Foto from "@/components/Foto";
import MenyInnehall from "@/components/MenyInnehall";
import { buffe, foton } from "@/lib/data";

export const metadata: Metadata = {
  title: "Meny",
  description: "Pizza, pasta, grill, sallader och lunchbuffé. Se hela menyn med priser.",
};

export default function Menysida() {
  return (
    <>
      <section className="bg-kobolt text-white">
        <div className="mx-auto grid max-w-[90rem] grid-cols-1 gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <h1 className="rubrik text-[clamp(3.4rem,9vw,8rem)]">Menyn</h1>
            <p className="mt-6 max-w-[44ch] text-lg/relaxed text-white/85">
              Allt lagas när du beställer. Fråga personalen om allergier, vi byter gärna ut det som
              går.
            </p>
          </div>
          <Link
            href="/#buffe"
            className="group grid grid-cols-[6rem_1fr] items-center gap-5 rounded-3xl bg-white/10 p-3 pr-6 transition-colors hover:bg-white/15"
          >
            <span className="block aspect-square overflow-hidden rounded-2xl">
              <Foto id={foton.carbonara} alt="" sizes="96px" forhallande={1} className="size-full object-cover" />
            </span>
            <span>
              <span className="block text-xl font-extrabold">Lunchbuffé {buffe.priser[0].pris} kr</span>
              <span className="siffror block text-white/80">{buffe.tider}</span>
              <span className="mt-1 block font-semibold text-gul underline-offset-4 group-hover:underline">
                Se veckans buffé
              </span>
            </span>
          </Link>
        </div>
      </section>
      <MenyInnehall />
    </>
  );
}
