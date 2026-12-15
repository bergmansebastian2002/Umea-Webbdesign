import Link from "next/link";

import Logotyp from "./Logotyp";
import { oppettider, restaurang } from "@/lib/data";
import { klockslag } from "@/lib/tid";

export default function Footer() {
  return (
    <footer className="bg-blak text-white">
      <div className="mx-auto grid max-w-[90rem] grid-cols-1 gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Logotyp ljus />
          <p className="mt-5 max-w-xs text-white/75">
            Kvarterskrogen med lunchbuffé på vardagar och pizza och pasta hela dagen.
          </p>
        </div>

        <div>
          <h2 className="font-bold text-gul">Hitta hit</h2>
          <address className="mt-3 leading-relaxed text-white/85 not-italic">
            {restaurang.gata}
            <br />
            {restaurang.postort}
            <br />
            <a href={`tel:${restaurang.telefonLank}`} className="siffror inline-flex min-h-11 items-center underline-offset-4 hover:underline">
              {restaurang.telefon}
            </a>
          </address>
        </div>

        <div>
          <h2 className="font-bold text-gul">Öppet</h2>
          <dl className="siffror mt-3 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-white/85">
            <dt>Mån–tor</dt>
            <dd>
              {klockslag(oppettider[0].oppnar)}–{klockslag(oppettider[0].stanger)}
            </dd>
            <dt>Fredag</dt>
            <dd>
              {klockslag(oppettider[4].oppnar)}–{klockslag(oppettider[4].stanger)}
            </dd>
            <dt>Lördag</dt>
            <dd>
              {klockslag(oppettider[5].oppnar)}–{klockslag(oppettider[5].stanger)}
            </dd>
            <dt>Söndag</dt>
            <dd>
              {klockslag(oppettider[6].oppnar)}–{klockslag(oppettider[6].stanger)}
            </dd>
          </dl>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[90rem] flex-col gap-2 px-5 py-6 text-sm text-white/60 sm:flex-row sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} Gaffla</p>
          <p>
            <Link href="/meny" className="underline-offset-4 hover:underline">
              Meny
            </Link>
            <span className="mx-3" aria-hidden="true">
              /
            </span>
            Hemsida av Umeå Webbdesign
          </p>
        </div>
      </div>
    </footer>
  );
}
