import { Avslut, KontaktKnapp, Sidrubrik } from "@/components/Block";
import { Droppe, Pil, Skold, Sprak, Grupp } from "@/components/Ikoner";
import { Bild as Image, Lank as Link, T } from "@/components/Sprak";
import { modeller, paket, varforPrimedic } from "@/lib/hjartstartare";
import { metadataGen } from "@/lib/seo";
import { amnen } from "@/lib/site";

import bildHand from "@/bilder/hjartstartare-i-hand.webp";

export const generateMetadata = metadataGen({
  titel: {
    sv: "Köp hjärtstartare - färdiga paket med Primedic",
    en: "Buy a defibrillator - ready-made Primedic packages",
  },
  beskrivning: {
    sv: "Köp hjärtstartare i färdiga paket för kontor, utomhus, hemmet och Spanien. Vi har valt ut Primedic Y och Primedic MyPAD: 10 års garanti, för både vuxna och barn.",
    en: "Buy a defibrillator (AED) in a ready-made package for the office, outdoors, the home or Spain. We have selected Primedic Y and Primedic MyPAD: 10-year warranty, for both adults and children.",
  },
  sokvag: "/kop-hjartstartare",
});

const ikoner = [Skold, Grupp, Sprak, Droppe];

const jamforelse = [
  { etikett: { sv: "Mått", en: "Dimensions" }, nyckel: "matt" },
  { etikett: { sv: "Vikt", en: "Weight" }, nyckel: "vikt" },
  { etikett: { sv: "IP-klass", en: "IP rating" }, nyckel: "ip" },
] as const;

// Var i fotot paketkortets 4:3-utsnitt hamnar, så att hjärtstartaren syns.
const UTSNITT: Record<string, string> = {
  spanien: "object-[80%_60%]",
  hemma: "object-[55%_62%]",
  utomhus: "object-[50%_35%]",
};

export default function KopHjartstartare() {
  return (
    <>
      <Sidrubrik
        rubrik={
          <T
            sv="Rätt utrustad för att rädda liv – vi har gjort valet åt dig"
            en="Properly equipped to save lives: we have made the choice for you"
          />
        }
        ingress={
          <T
            sv="Det finns mängder av hjärtstartare på marknaden för dig som ska köpa hjärtstartare. För att spara din tid har vi valt ut de absolut bästa modellerna för en trygg och enkel användning: Primedic Y eller Primedic MyPAD."
            en="If you are looking to buy a defibrillator (AED), there are countless models on the market. To save you time, we have selected the very best models for safe and simple use: Primedic Y or Primedic MyPAD."
          />
        }
      >
        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
          <KontaktKnapp amne={amnen.hjartstartare}>
            <T sv="Fråga oss eller be om offert" en="Ask us or request a quote" />
          </KontaktKnapp>
          <a href="#paket" className="textlank inline-flex items-center gap-2 text-lg no-underline">
            <span className="underline decoration-magenta/35 underline-offset-[0.2em]">
              <T sv="Se hjärtstartarpaketen" en="See the defibrillator packages" />
            </span>
            <Pil className="size-5" />
          </a>
        </div>
      </Sidrubrik>

      {/* Varför Primedic, med produkten i handen. */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-28">
          <div className="lg:col-span-5">
            <div className="foto relative mx-auto aspect-square max-w-md lg:max-w-none" data-in="bild">
              <Image
                src={bildHand}
                alt={{
                  sv: "Primedic MyPAD, en kompakt hjärtstartare som ryms i en hand, framför en hjärtstartarskylt",
                  en: "Primedic MyPAD, a compact defibrillator that fits in one hand, in front of a defibrillator sign",
                }}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 480px, (min-width: 640px) 448px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(2.1rem,4.6vw,3.5rem)] leading-[1.02] font-bold" data-in="sida">
              <T sv="Varför välja Primedic?" en="Why choose Primedic?" />
            </h2>
            <ul className="mt-8 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
              {varforPrimedic.map((v, i) => {
                const Ikon = ikoner[i];
                return (
                  <li key={v.rubrik.sv} className="border-t border-black/10 py-6" data-in="" style={{ ["--i" as string]: i }}>
                    <Ikon className="size-6 text-grafit" />
                    <h3 className="mt-3 text-2xl font-bold">
                      <T {...v.rubrik} />
                    </h3>
                    <p className="mt-1.5 text-lg text-grafit">
                      <T {...v.text} />
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* De två modellerna sida vid sida, som en avläsning på monitorn. */}
      <section className="bg-monitor text-monitor-text">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
          <div className="max-w-3xl" data-in="sida">
            <h2 className="text-[clamp(2.1rem,4.6vw,3.5rem)] leading-[1.02] font-bold">
              <T sv="Två modeller. Det här skiljer dem åt." en="Two models. Here is how they differ." />
            </h2>
            <p className="mt-5 text-xl text-monitor-dampad">
              <T
                sv="Det som framförallt skiljer de två hjärtstartarmodellerna åt är storlek, vikt och tålighet."
                en="The main differences between the two defibrillator models are size, weight and durability."
              />
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {modeller.map((m, i) => (
              <div
                key={m.namn}
                className="rounded-2xl border border-white/12 bg-white/[0.035] p-6 lg:p-9"
                data-in=""
                style={{ ["--i" as string]: i }}
              >
                <h3 className="text-[1.75rem] leading-tight font-bold lg:text-[2rem]">{m.namn}</h3>
                <p className="mt-2 text-lg text-monitor-dampad">
                  <T {...m.karaktar} />
                </p>
                <dl className="mt-7">
                  {jamforelse.map((j) => (
                    <div key={j.nyckel} className="flex items-baseline justify-between gap-6 border-t border-white/12 py-4">
                      <dt className="text-monitor-dampad">
                        <T {...j.etikett} />
                      </dt>
                      <dd className="siffror text-right text-xl font-bold lg:text-2xl">
                        <T {...m[j.nyckel]} />
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="border-t border-white/12 pt-4 text-monitor-dampad">
                  <T {...m.talighet} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Paketen: fyra ingångar till var sin sida. */}
      <section id="paket" className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
          <div className="max-w-3xl" data-in="sida">
            <h2 className="text-[clamp(2.1rem,4.6vw,3.5rem)] leading-[1.02] font-bold">
              <T sv="Välj ditt hjärtstartarpaket" en="Choose your defibrillator package" />
            </h2>
            <p className="mt-5 text-xl text-grafit">
              <T
                sv="För mer information – klicka på det hjärtstartarpaket som du är intresserad av."
                en="For more information, click the defibrillator package you are interested in."
              />
            </p>
          </div>
          <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
            {paket.map((p, i) => {
              const bild = p.bilder[0];
              return (
                <li key={p.slug} data-in="" style={{ ["--i" as string]: i }}>
                  <Link
                    href={`/kop-hjartstartare/${p.slug}`}
                    className="lyft grupp flex h-full flex-col overflow-hidden rounded-2xl border border-black/10 bg-papper hover:border-black/20"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={bild.src}
                        alt=""
                        fill
                        placeholder="blur"
                        sizes="(min-width: 1024px) 290px, (min-width: 640px) 50vw, 100vw"
                        className={`zoom object-cover ${UTSNITT[p.slug] ?? "object-[62%_40%]"}`}
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-2xl leading-tight font-bold">
                        <T {...p.namn} />
                      </h3>
                      <p className="mt-2 text-grafit">
                        <T {...p.ingress} />
                      </p>
                      <p className="mt-auto flex items-center gap-2 pt-6 font-semibold text-magenta-mork">
                        <T sv="Se vad som ingår" en="See what is included" />
                        <Pil className="size-5" />
                      </p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Avslut
        rubrik={<T sv="Frågor eller offertförfrågan?" en="Questions, or would you like a quote?" />}
        text={
          <T
            sv="Välkommen att kontakta oss så hjälper vi dig direkt."
            en="Feel free to contact us, and we will help you right away."
          />
        }
      />
    </>
  );
}
