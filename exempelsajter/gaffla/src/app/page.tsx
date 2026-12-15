import Link from "next/link";

import BuffeVecka from "@/components/BuffeVecka";
import DagensBiljett from "@/components/DagensBiljett";
import DagensTider from "@/components/DagensTider";
import Foto from "@/components/Foto";
import { TelefonIkon } from "@/components/Header";
import OppetStatus from "@/components/OppetStatus";
import OppettiderLista from "@/components/OppettiderLista";
import { buffe, foton, meny, restaurang, type Ratt } from "@/lib/data";

const ratt = (sektion: string, namn: string) =>
  meny.find((s) => s.id === sektion)!.ratter.find((r) => r.namn === namn)!;

const PIZZOR = ["Margherita", "Diavola", "Burrata", "Gaffla"].map((n) => ratt("pizza", n));
const PASTA = ["Carbonara", "Penne arrabbiata", "Lasagne", "Frutti di mare"].map((n) => ratt("pasta", n));

const INRE = "mx-auto max-w-[90rem] px-5 sm:px-8";

export default function Startsida() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="bg-kobolt text-white">
        <div className="grid grid-cols-1 lg:min-h-[min(calc(100svh-4.5rem),54rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)]">
          <div className="flex flex-col justify-center gap-10 px-5 pt-10 pb-14 sm:px-8 lg:py-16 lg:pr-24 lg:pl-[max(2rem,calc((100vw-90rem)/2+2rem))]">
            <OppetStatus className="self-start" />
            <div>
              <h1 className="rubrik text-[clamp(3.1rem,7.2vw,6.75rem)]">
                Buffé till lunch. Pizza och pasta till kvällen.
              </h1>
              <p className="mt-7 max-w-[36ch] text-lg/relaxed text-white/85 sm:text-xl/relaxed">
                Hemlagad lunchbuffé på vardagar, stenugnspizza och färsk pasta hela dagen. Sätt dig
                här eller ring och hämta.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  href="/meny"
                  className="inline-flex min-h-13 items-center rounded-full bg-gul px-7 text-lg font-bold text-blak transition-transform hover:-translate-y-0.5"
                >
                  Se menyn
                </Link>
                <a
                  href={`tel:${restaurang.telefonLank}`}
                  className="siffror inline-flex min-h-13 items-center gap-2 rounded-full px-7 text-lg font-bold ring-2 ring-white/70 ring-inset transition-colors hover:bg-white hover:text-kobolt"
                >
                  <TelefonIkon />
                  Ring och beställ
                </a>
              </div>
            </div>
          </div>

          <div className="relative min-h-[42rem] sm:min-h-[44rem] lg:min-h-0">
            <Foto
              id={foton.hero}
              alt="Nygräddad margherita med färsk basilika på ett mjölat bakbord"
              sizes="(min-width: 1024px) 53vw, 100vw"
              className="absolute inset-0 size-full object-cover"
              prioritet
            />
            <DagensBiljett className="absolute bottom-8 left-5 sm:left-8 lg:bottom-16 lg:-left-20" />
          </div>
        </div>
      </section>

      {/* ---------- Dagen hos oss ---------- */}
      <section className={`${INRE} py-20 sm:py-28`}>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] lg:items-center">
          <div>
            <h2 className="rubrik text-[clamp(2.4rem,4.6vw,3.75rem)]">Öppet från förmiddag till kväll</h2>
            <p className="mt-5 max-w-[42ch] text-lg/relaxed text-gra">
              Buffén står framme mitt på dagen. Köket lagar pizza, pasta och grillrätter så länge vi har
              öppet, både till bordet och för avhämtning.
            </p>
          </div>
          <DagensTider />
        </div>
      </section>

      {/* ---------- Lunchbuffén ---------- */}
      <section id="buffe" className="bg-dimma py-20 sm:py-28">
        <div className={`${INRE} grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20`}>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="rubrik text-[clamp(2.6rem,5.4vw,4.5rem)]">Lunchbuffén</h2>
            <p className="mt-5 max-w-[44ch] text-lg/relaxed text-gra">
              Tre varmrätter varje dag, en av dem vegetarisk. Husmanskost, något från andra sidan
              jorden och på fredagar pizza direkt ur ugnen. {buffe.ingar}
            </p>
            <div className="mt-8 overflow-hidden rounded-[2rem]">
              <Foto
                id={foton.buffe}
                alt="Buffébord med varmrätter i serveringskärl och salladsbord"
                sizes="(min-width: 1024px) 45vw, 100vw"
                forhallande={3 / 2}
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
            <dl className="siffror mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-linje sm:grid-cols-4">
              {buffe.priser.map((p) => (
                <div key={p.namn} className="flex flex-col-reverse justify-end gap-1 bg-white p-5">
                  <dt className="text-sm leading-snug text-gra">{p.namn}</dt>
                  <dd className="text-3xl font-extrabold tracking-tight">
                    {p.pris}
                    <span className="ml-0.5 text-base">kr</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h3 className="mb-2 text-2xl font-extrabold">Veckans buffé</h3>
            <p className="mb-6 text-gra">{buffe.tider}. Helger serverar vi bara från menyn.</p>
            <BuffeVecka />
          </div>
        </div>
      </section>

      {/* ---------- Pizza och pasta ---------- */}
      <section className={`${INRE} py-20 sm:py-28`}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="rubrik max-w-[14ch] text-[clamp(2.6rem,5.4vw,4.5rem)]">Från stenugnen och pastapannan</h2>
          <Link
            href="/meny"
            className="inline-flex min-h-12 items-center rounded-full bg-blak px-6 font-bold text-white transition-colors hover:bg-kobolt"
          >
            Hela menyn
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-14 md:grid-cols-2 md:gap-10 lg:gap-16">
          <Favoriter
            rubrik="Pizza"
            text="Degen jäser i två dygn och gräddas på sten i 400 grader."
            fotoId={foton.pizza}
            alt="Nygräddad pizza framför en glödande ugn"
            ratter={PIZZOR}
          />
          <Favoriter
            rubrik="Pasta"
            text="Färsk pasta från vår egen maskin, såser som kokat sedan morgonen."
            fotoId={foton.pasta}
            alt="Penne i tomatsås med riven parmesan"
            ratter={PASTA}
            forskjuten
          />
        </div>
      </section>

      {/* ---------- Ring och hämta ---------- */}
      <section className="bg-blak text-white">
        <div className={`${INRE} grid grid-cols-1 gap-10 py-20 sm:py-24 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end`}>
          <div>
            <h2 className="rubrik text-[clamp(2.4rem,4.6vw,3.75rem)]">Ring, beställ, hämta</h2>
            <p className="mt-5 max-w-[46ch] text-lg/relaxed text-white/75">
              Pizzan är klar på ungefär femton minuter. Till klockan 14 kan du också ta med buffén i
              matlåda för {buffe.priser[3].pris} kr.
            </p>
          </div>
          <a
            href={`tel:${restaurang.telefonLank}`}
            className="siffror group inline-flex items-center gap-4 py-2 text-[clamp(2.4rem,7vw,5.5rem)] leading-none font-extrabold tracking-[-0.03em] text-gul"
            style={{ fontStretch: "85%" }}
          >
            <span className="grid size-[0.85em] shrink-0 place-items-center rounded-full bg-gul text-blak transition-transform group-hover:rotate-12">
              <TelefonIkon className="size-[0.45em]" />
            </span>
            <span className="underline-offset-[0.12em] group-hover:underline">{restaurang.telefon}</span>
          </a>
        </div>
      </section>

      {/* ---------- Hitta hit ---------- */}
      <section className={`${INRE} py-20 sm:py-28`}>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-20">
          <div className="overflow-hidden rounded-[2rem]">
            <Foto
              id={foton.lokal}
              alt="Matsalen med träbord och varmt ljus från taklamporna"
              sizes="(min-width: 1024px) 52vw, 100vw"
              forhallande={4 / 3}
              className="aspect-[4/3] size-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center">
            <h2 className="rubrik text-[clamp(2.4rem,4.6vw,3.75rem)]">Hitta hit</h2>
            <address className="mt-5 text-xl/relaxed not-italic">
              {restaurang.gata}, {restaurang.postort}
            </address>
            <p className="mt-2 text-gra">Gratis parkering på gården, busshållplats 100 meter bort.</p>
            <div className="mt-8">
              <OppettiderLista />
            </div>
            <Link
              href="/kontakt"
              className="mt-8 inline-flex min-h-12 items-center self-start rounded-full bg-kobolt px-6 font-bold text-white transition-colors hover:bg-kobolt-djup"
            >
              Karta och kontakt
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Favoriter({
  rubrik,
  text,
  fotoId,
  alt,
  ratter,
  forskjuten = false,
}: {
  rubrik: string;
  text: string;
  fotoId: string;
  alt: string;
  ratter: Ratt[];
  forskjuten?: boolean;
}) {
  return (
    <article className={forskjuten ? "md:mt-28" : ""}>
      <div className="overflow-hidden rounded-[2rem]">
        <Foto
          id={fotoId}
          alt={alt}
          sizes="(min-width: 768px) 46vw, 100vw"
          forhallande={4 / 5}
          className="aspect-[4/5] w-full object-cover"
        />
      </div>
      <h3 className="rubrik mt-8 text-[2.4rem]">{rubrik}</h3>
      <p className="mt-2 text-gra">{text}</p>
      <ul className="mt-6 divide-y divide-linje border-t border-linje">
        {ratter.map((r) => (
          <li key={r.namn} className="flex items-baseline justify-between gap-6 py-4">
            <div>
              <p className="text-lg font-bold">{r.namn}</p>
              <p className="text-gra">{r.besk}</p>
            </div>
            <p className="siffror text-lg font-bold whitespace-nowrap">{r.pris} kr</p>
          </li>
        ))}
      </ul>
    </article>
  );
}
