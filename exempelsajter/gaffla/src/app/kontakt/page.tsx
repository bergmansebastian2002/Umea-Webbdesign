import type { Metadata } from "next";

import { TelefonIkon } from "@/components/Header";
import OppettiderLista from "@/components/OppettiderLista";
import { restaurang } from "@/lib/data";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Ring för bordsbokning, avhämtning och catering. Adress, öppettider och karta.",
};

export default function Kontaktsida() {
  return (
    <>
      <section className="mx-auto max-w-[90rem] px-5 pt-14 pb-16 sm:px-8 sm:pt-20">
        <h1 className="rubrik text-[clamp(3.4rem,9vw,8rem)]">Kontakt</h1>
        <p className="mt-6 max-w-[46ch] text-lg/relaxed text-gra">
          Snabbast når du oss på telefon, både för att boka bord och beställa mat att hämta.
        </p>

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
          <a
            href={`tel:${restaurang.telefonLank}`}
            className="group flex min-h-64 flex-col justify-between rounded-[2rem] bg-kobolt p-8 text-white transition-colors hover:bg-kobolt-djup"
          >
            <span className="grid size-14 place-items-center rounded-full bg-gul text-blak">
              <TelefonIkon className="size-6" />
            </span>
            <span>
              <span className="block text-white/80">Ring oss</span>
              <span className="siffror block text-[clamp(2rem,3.4vw,2.75rem)] leading-tight font-extrabold tracking-tight group-hover:underline">
                {restaurang.telefon}
              </span>
            </span>
          </a>

          <div className="flex min-h-64 flex-col justify-between rounded-[2rem] bg-dimma p-8">
            <h2 className="text-2xl font-extrabold">Besök oss</h2>
            <div>
              <address className="text-xl/relaxed not-italic">
                {restaurang.gata}
                <br />
                {restaurang.postort}
              </address>
              <p className="mt-2 text-gra">Gratis parkering på gården. Busshållplats 100 meter bort.</p>
            </div>
          </div>

          <div className="flex min-h-64 flex-col justify-between rounded-[2rem] bg-gul p-8 text-blak">
            <h2 className="text-2xl font-extrabold">Catering och sällskap</h2>
            <p className="text-lg/relaxed">
              Vi lagar buffé för 15 till 150 personer och tar emot sällskap upp till 40 i matsalen.
              Ring och berätta vad ni behöver.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-blak text-white">
        <div className="mx-auto grid max-w-[90rem] grid-cols-1 gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
          <div>
            <h2 className="rubrik text-[clamp(2.4rem,4.6vw,3.75rem)]">Öppettider</h2>
            <p className="mt-4 text-white/75">Lunchbuffé vardagar 10:30–14:00.</p>
            <div className="mt-8">
              <OppettiderLista mork />
            </div>
          </div>
          <div className="min-h-[24rem] overflow-hidden rounded-[2rem] bg-white/5">
            <iframe
              title="Karta över centrala Umeå"
              src={restaurang.karta.embed}
              className="size-full min-h-[24rem] border-0 grayscale-[35%]"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>
    </>
  );
}
