import { Avslut, KontaktKnapp, Korthet, PilLank, Sidrubrik } from "@/components/Block";
import { Bock, Grupp, Hus, Klocka, Pil } from "@/components/Ikoner";
import Snabbfakta from "@/components/Snabbfakta";
import { Bild as Image, Lank as Link, T } from "@/components/Sprak";
import { jsonLd, kursSchema, metadataGen, sprakFran, type SidParams } from "@/lib/seo";
import { amnen, utbildning } from "@/lib/site";
import type { Tv } from "@/lib/sprak";

import bildHemma from "@/bilder/hjartstartarpaket-hemma-familj.webp";
import bildSpanien from "@/bilder/hjartstartarpaket-spanien.webp";

const u = utbildning("ehlr-familj");

const BESKRIVNING: Tv = {
  sv: "eHLR-Familj: digital utbildning med enkel praktisk träning i hemmet. Hela familjen lär sig vad man gör om ett barn eller en vuxen sätter i halsen eller drabbas av hjärtstopp.",
  en: "eHLR-Familj: a digital course with simple hands-on practice at home. The whole family learns what to do if a child or an adult chokes or goes into cardiac arrest.",
};

export const generateMetadata = metadataGen({
  titel: {
    sv: "eHLR-Familj - digital HLR-utbildning för hela familjen",
    en: "eHLR-Familj - a digital CPR course for the whole family",
  },
  beskrivning: BESKRIVNING,
  sokvag: "/utbildningar/ehlr-familj",
});

export default async function EhlrFamilj({ params }: SidParams) {
  const sprak = await sprakFran(params);
  return (
    <>
      <Sidrubrik
        sokvag={[
          { namn: { sv: "Utbildningar", en: "Courses" }, href: "/utbildningar" },
          { namn: { sv: "eHLR-Familj", en: "eHLR-Familj" }, href: "/utbildningar/ehlr-familj" },
        ]}
        rubrik={<T sv="eHLR-Familj – skydda dina närmaste" en="eHLR-Familj: protect your loved ones" />}
        ingress={
          <T
            sv="En digital utbildning med enkel praktisk träning för hela familjen. Alla vet då exakt vad man ska göra om ett barn eller en vuxen sätter i halsen eller drabbas av ett hjärtstopp."
            en="A digital CPR course with simple hands-on practice for the whole family. Everyone will know exactly what to do if a child or an adult chokes or goes into cardiac arrest."
          />
        }
      >
        <div className="mt-9">
          {/* Köpet sker tills vidare via mejl: kunden har inte lämnat någon köplänk ännu. */}
          <KontaktKnapp amne={amnen.familj}>
            <T sv="Köp eHLR-Familj" en="Buy eHLR-Familj" />
          </KontaktKnapp>
        </div>
        <Snabbfakta
          className="mt-14"
          rader={[
            { ikon: Grupp, etikett: <T sv="Licens" en="License" />, varde: <T sv="Hela hushållet" en="The whole household" /> },
            { ikon: Klocka, etikett: <T sv="Öppen i" en="Valid for" />, varde: <T sv="3 månader" en="3 months" /> },
            { ikon: Hus, etikett: <T sv="Träning" en="Practice" />, varde: <T sv="Hemma" en="At home" /> },
            { ikon: Bock, etikett: <T sv="Betalning" en="Payment" />, varde: <T sv="Swish" en="Swish (Swedish mobile payment)" /> },
          ]}
        />
      </Sidrubrik>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-28">
          <div className="lg:col-span-6" data-in="sida">
            <h2 className="text-[clamp(2.1rem,4.6vw,3.5rem)] leading-[1.02] font-bold">
              <T sv="Trygghet i vardagen" en="Peace of mind in everyday life" />
            </h2>
            {u.korthet && <Korthet {...u.korthet} className="mt-8 text-lg" />}
          </div>
          <div className="grid grid-cols-5 items-start gap-4 lg:col-span-6">
            <div className="foto relative col-span-3 aspect-[4/5]" data-in="bild">
              <Image
                src={bildHemma}
                alt={{
                  sv: "Familj vid middagsbordet med en hjärtstartare på skänken bredvid",
                  en: "A family at the dinner table with a defibrillator on the sideboard next to them",
                }}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 430px, 75vw"
                className="object-cover object-[76%_50%]"
              />
            </div>
            <div className="foto relative col-span-2 mt-16 aspect-[3/4]" data-in="bild" style={{ ["--i" as string]: 2 }}>
              <Image
                src={bildSpanien}
                alt={{
                  sv: "Hjärtstartare på en bänk i hallen i ett hus i Spanien",
                  en: "Defibrillator on a bench in the hallway of a house in Spain",
                }}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 300px, 54vw"
                className="object-cover object-[100%_50%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* eHLR-Familj som personalförmån, med kundens egen beskrivning från startsidan. */}
      <section className="bg-monitor text-monitor-text">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-24">
          <h2 className="text-[clamp(2.1rem,4.6vw,3.5rem)] leading-[1.02] font-bold lg:col-span-5" data-in="sida">
            <T sv="Också en förmån till medarbetarna" en="Also a benefit for your employees" />
          </h2>
          <div className="lg:col-span-7" data-in="sida" style={{ ["--i" as string]: 1 }}>
            <p className="text-xl leading-relaxed text-monitor-dampad">
              <T
                sv="eHLR-Familj är en digital kurs som medarbetarna får ta med sig hem som en förmån. Hela familjen lär sig vad man gör när ett barn eller en vuxen sätter något i halsen eller drabbas av hjärtstopp, och de tränar hemma med en vanlig kudde."
                en="eHLR-Familj is a digital course that employees can take home as a benefit. The whole family learns what to do when a child or an adult chokes or goes into cardiac arrest, and they practice at home using an ordinary pillow."
              />
            </p>
            <p className="mt-7">
              <Link
                href="/utbildningar/ehlr-och-eforstahjalpen"
                className="inline-flex items-center gap-2 font-semibold text-white underline decoration-white/30 underline-offset-[0.2em] hover:decoration-white"
              >
                <T
                  sv="Så fungerar eHLR och eFörstaHjälpen på arbetsplatsen"
                  en="How eHLR and eFörstaHjälpen work in the workplace"
                />
                <Pil className="size-5 shrink-0" />
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-black/10 bg-papper">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-14 md:flex-row md:items-center md:justify-between lg:px-8" data-in="">
          <p className="max-w-2xl text-xl">
            <T
              sv="Vill ni också ha en hjärtstartare hemma eller i huset i Spanien?"
              en="Would you also like a defibrillator at home or in your house in Spain?"
            />
          </p>
          <PilLank href="/kop-hjartstartare" className="text-lg">
            <T sv="Se hjärtstartarpaketen" en="See the defibrillator packages" />
          </PilLank>
        </div>
      </section>

      <Avslut
        rubrik={<T sv="Vill du köpa eHLR-Familj?" en="Would you like to buy eHLR-Familj?" />}
        text={
          <T
            sv="Hör av dig så får du din utbildningslicens. Den gäller för hela hushållet och är öppen i 3 månader."
            en="Get in touch and we will send you your course license. It covers the whole household and is valid for 3 months."
          />
        }
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(kursSchema("ehlr-familj", BESKRIVNING, sprak))} />
    </>
  );
}
