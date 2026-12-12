import { Avslut, KontaktKnapp, Sidrubrik } from "@/components/Block";
import { Bild as Image, T } from "@/components/Sprak";
import { jsonLd, kursSchema, metadataGen, sprakFran, type SidParams } from "@/lib/seo";
import { amnen } from "@/lib/site";
import type { Tv } from "@/lib/sprak";

import bildInstruktor from "@/bilder/instruktorsutbildning-utan-logga.webp";

const BESKRIVNING: Tv = {
  sv: "Bli instruktör i HLR och första hjälpen. Instruktörsutbildningar i vuxen-HLR, barn-HLR och första hjälpen enligt HLR-rådets riktlinjer, som öppna utbildningar i Stockholmsområdet eller hos er.",
  en: "Become a CPR and first aid instructor. Instructor training in adult CPR, child CPR and first aid, following the guidelines of the Swedish Resuscitation Council, as open courses in the Stockholm area or at your workplace.",
};

export const generateMetadata = metadataGen({
  titel: {
    sv: "Instruktörsutbildning - bli instruktör i HLR och första hjälpen",
    en: "Instructor training - become a CPR and first aid instructor",
  },
  beskrivning: BESKRIVNING,
  sokvag: "/utbildningar/instruktorskurser",
});

// Kurstyper och priser enligt kundens underlag 2026-11-19 (exkl. moms).
// Priserna står i svenska kronor även på engelska: samma belopp, bara skrivsättet byts.
const kurser: { namn: Tv; text: Tv; pris: Tv }[] = [
  {
    namn: { sv: "Instruktör Vuxen-HLR", en: "Adult CPR instructor" },
    text: {
      sv: "Ger behörighet att utbilda och hålla kurser i HLR för vuxna.",
      en: "Certifies you to teach and run courses in adult CPR.",
    },
    pris: { sv: "3 900 kr", en: "SEK 3,900" },
  },
  {
    namn: { sv: "Instruktör Barn-HLR", en: "Child CPR instructor" },
    text: {
      sv: "Inriktad på hjärt-lungräddning samt olycksfall för barn (0–18 år).",
      en: "Focused on CPR and accident care for children (ages 0–18).",
    },
    pris: { sv: "3 900 kr", en: "SEK 3,900" },
  },
  {
    namn: { sv: "Instruktör Första hjälpen", en: "First aid instructor" },
    text: {
      sv: "Fördjupning för att kunna lära ut livräddande första hjälpen-insatser.",
      en: "An in-depth course that prepares you to teach life-saving first aid.",
    },
    pris: { sv: "4 900 kr", en: "SEK 4,900" },
  },
  {
    namn: { sv: "Huvudinstruktör", en: "Lead instructor" },
    text: {
      sv: "Vidareutbildning till huvudinstruktör i både vuxen- och barn-HLR.",
      en: "Advanced training to become a lead instructor in both adult and child CPR.",
    },
    pris: { sv: "Pris vid förfrågan", en: "Price on request" },
  },
];

export default async function Instruktorskurser({ params }: SidParams) {
  const sprak = await sprakFran(params);
  return (
    <>
      <Sidrubrik
        sokvag={[
          { namn: { sv: "Utbildningar", en: "Courses" }, href: "/utbildningar" },
          { namn: { sv: "Instruktörsutbildningar", en: "Instructor training" }, href: "/utbildningar/instruktorskurser" },
        ]}
        rubrik={<T sv="Bli instruktör i HLR och första hjälpen" en="Become a CPR and first aid instructor" />}
        ingress={
          <T
            sv="Instruktörsutbildning – utbilda på företag, skola eller förening."
            en="Instructor training: teach at your company, school or organization."
          />
        }
      >
        <div className="mt-9">
          <KontaktKnapp amne={amnen.instruktor}>
            <T sv="Fråga om datum och anmälan" en="Ask about dates and registration" />
          </KontaktKnapp>
        </div>
      </Sidrubrik>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-28">
          <div className="lg:col-span-5" data-in="sida">
            <h2 className="text-[clamp(2.1rem,4.6vw,3.5rem)] leading-[1.02] font-bold">
              <T sv="Redo att lära ut HLR" en="Ready to teach CPR" />
            </h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-grafit lg:text-xl lg:leading-relaxed">
              <p>
                <T
                  sv="Vi samarbetar med Brandfast AB vid instruktörskurser i HLR och första hjälpen. Du får behörighet och kunskap som gör dig redo att lära ut HLR och öva dina kollegor, elever eller medlemmar."
                  en="We work with Brandfast AB on our instructor courses in CPR and first aid. You gain the certification and knowledge you need to teach CPR and train your colleagues, students or members."
                />
              </p>
              <p>
                <T
                  sv="Alla utbildningar följer HLR-rådets riktlinjer och leds av certifierade huvudinstruktörer. Instruktörskurser arrangeras som öppna utbildningar i Stockholmsområdet eller egna företagsutbildningar."
                  en="All courses follow the guidelines of the Swedish Resuscitation Council and are led by certified lead instructors. Instructor courses are held as open courses in the Stockholm area, or as private courses for your company."
                />
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="foto relative aspect-[1408/768]" data-in="bild">
              <Image
                src={bildInstruktor}
                alt={{
                  sv: "Blivande instruktörer tränar HLR på övningsdockor under en instruktörsutbildning",
                  en: "Future instructors practice CPR on manikins during an instructor training course",
                }}
                fill
                placeholder="blur"
                sizes="(min-width: 1280px) 690px, (min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Kurstyperna som prislista på mörk botten. */}
      <section className="bg-monitor text-monitor-text">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end" data-in="sida">
            <h2 className="text-[clamp(2.1rem,4.6vw,3.5rem)] leading-[1.02] font-bold">
              <T sv="Fyra instruktörsutbildningar" en="Four instructor courses" />
            </h2>
            <p className="text-monitor-dampad">
              <T sv="Priser exkl. moms." en="Prices in Swedish kronor (SEK), excl. VAT." />
            </p>
          </div>
          <table className="mt-10 w-full text-left">
            <caption className="sr-only">
              <T
                sv="Instruktörsutbildningar: kurstyp, beskrivning och pris exklusive moms"
                en="Instructor courses: course type, description and price excluding VAT"
              />
            </caption>
            <thead className="hidden md:table-header-group">
              <tr className="border-b border-white/25 text-sm text-monitor-dampad">
                <th scope="col" className="py-3 pr-6 font-semibold">
                  <T sv="Kurstyp" en="Course type" />
                </th>
                <th scope="col" className="py-3 pr-6 font-semibold">
                  <T sv="Beskrivning" en="Description" />
                </th>
                <th scope="col" className="py-3 text-right font-semibold">
                  <T sv="Pris (exkl. moms)" en="Price (excl. VAT)" />
                </th>
              </tr>
            </thead>
            <tbody>
              {kurser.map((k, i) => (
                <tr
                  key={k.namn.sv}
                  className="grid grid-cols-1 gap-y-1.5 border-b border-white/12 py-6 md:table-row md:py-0"
                  data-in=""
                  style={{ ["--i" as string]: i }}
                >
                  <th scope="row" className="text-xl font-bold md:w-[17rem] md:py-6 md:pr-6 md:align-top lg:text-2xl">
                    <T {...k.namn} />
                  </th>
                  <td className="text-lg text-monitor-dampad md:py-6 md:pr-6 md:align-top">
                    <T {...k.text} />
                  </td>
                  <td className="siffror text-xl font-bold whitespace-nowrap text-magenta-ljus md:py-6 md:text-right md:align-top lg:text-2xl">
                    <T {...k.pris} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Avslut
        rubrik={
          <T
            sv="För datum och anmälan till öppna utbildningar – kontakta oss!"
            en="For dates and registration for our open courses, contact us!"
          />
        }
        text={
          <T
            sv="Berätta vilken instruktörsutbildning du är intresserad av, så återkommer vi med datum och hur du anmäler dig."
            en="Tell us which instructor course you are interested in, and we will get back to you with dates and how to register."
          />
        }
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(kursSchema("instruktorskurser", BESKRIVNING, sprak))} />
    </>
  );
}
