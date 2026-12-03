import { Avslut, KorthetBand, OffertKnapp, Sidrubrik } from "@/components/Block";
import { Bild as Image, Lank as Link, T } from "@/components/Sprak";
import { jsonLd, kursSchema, metadataGen, sprakFran, type SidParams } from "@/lib/seo";
import { utbildning } from "@/lib/site";
import type { Tv } from "@/lib/sprak";

import bildInstruktor from "@/bilder/hlr-kurs-instruktor.webp";

const u = utbildning("kurser-pa-plats");

const BESKRIVNING: Tv = {
  sv: "Traditionella kurser i vuxen-HLR, barn-HLR, första hjälpen och brand hos er, var som helst i Sverige. Max 12 deltagare per utbildning, 20 för brand.",
  en: "Traditional courses in adult CPR, child CPR, first aid and fire safety at your workplace, anywhere in Sweden. A maximum of 12 participants per course, 20 for fire safety.",
};

export const generateMetadata = metadataGen({
  titel: {
    sv: "Traditionella kurser på plats i HLR, första hjälpen och brand",
    en: "Traditional on-site courses in CPR, first aid and fire safety",
  },
  beskrivning: BESKRIVNING,
  sokvag: "/utbildningar/kurser-pa-plats",
});

const kurser: { namn: Tv; tid: Tv; max: number }[] = [
  { namn: { sv: "HLR med hjärtstartare", en: "CPR with a defibrillator" }, tid: { sv: "2 tim", en: "2 hrs" }, max: 12 },
  {
    namn: { sv: "HLR med hjärtstartare och första hjälpen", en: "CPR with a defibrillator, plus first aid" },
    tid: { sv: "3 tim", en: "3 hrs" },
    max: 12,
  },
  { namn: { sv: "Brand", en: "Fire safety" }, tid: { sv: "4 tim", en: "4 hrs" }, max: 20 },
];

export default async function KurserPaPlats({ params }: SidParams) {
  const sprak = await sprakFran(params);
  return (
    <>
      <Sidrubrik
        sokvag={[
          { namn: { sv: "Utbildningar", en: "Courses" }, href: "/utbildningar" },
          { namn: { sv: "Kurser på plats", en: "On-site courses" }, href: "/utbildningar/kurser-pa-plats" },
        ]}
        rubrik={<T sv="Traditionell kurs – hos er" en="A traditional course, at your workplace" />}
        ingress={
          <T
            sv="Vill ni ha traditionella kurser? Våra instruktörer kommer gärna till er när det passar er verksamhet, var som helst i Sverige. Vi utbildar i vuxen-HLR, barn-HLR, första hjälpen och brand."
            en="Looking for traditional courses? Our instructors are happy to come to you at a time that suits your business, anywhere in Sweden. We teach adult CPR, child CPR, first aid and fire safety."
          />
        }
      >
        <div className="mt-9">
          <OffertKnapp galler="kurs-pa-plats" />
        </div>
      </Sidrubrik>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-28">
          <div className="lg:col-span-7" data-in="sida">
            <h2 className="text-[clamp(2.1rem,4.6vw,3.5rem)] leading-[1.02] font-bold">
              <T sv="Små grupper" en="Small groups" />
            </h2>
            <div className="mt-6 max-w-2xl space-y-5 text-lg leading-relaxed text-grafit lg:text-xl lg:leading-relaxed">
              <p>
                <T
                  sv="För att garantera bästa möjliga kunskap och förberedelse inför ett allvarligt tillbud följer vi på våra traditionella kurser HLR-rådets kvalitetsriktlinjer med max 12 personer per utbildning. Det gör att alla får gott om tid att träna praktiskt med träningshjärtstartare och en egen halvkroppsdocka (av hög kvalitet, typ Little Anne)."
                  en="To guarantee the best possible skills and preparation for a serious incident, our traditional courses follow the Swedish Resuscitation Council's quality guidelines, with a maximum of 12 people per course. That gives everyone plenty of time for hands-on practice with a training defibrillator and their own torso manikin (a high-quality one, such as Little Anne)."
                />
              </p>
              <p>
                <T
                  sv="Vi använder aldrig uppblåsbara mini-dockor (typ Mini-Anne), eftersom rätt motstånd i bröstkorgen är avgörande för att lära sig rätt teknik."
                  en="We never use inflatable mini manikins (such as Mini Anne), because the right resistance in the chest is essential for learning the correct technique."
                />
              </p>
              <p>
                <T
                  sv="Vid fler än 12 personer kan flera utbildningar genomföras efter varandra under samma dag, eller parallellt med fler instruktörer. Är ni många är ett alternativ att genomföra ett"
                  en="For groups of more than 12, several courses can be held one after another on the same day, or in parallel with more instructors. For large groups, another option is an"
                />{" "}
                <Link href="/utbildningar/ehlr-event" className="textlank">
                  eHLR-Event
                </Link>
                .
              </p>
            </div>
          </div>

          {/* Liggande ruta: hela gruppen syns, så bilden blir större utan att zoomas in. */}
          <div className="lg:col-span-5 lg:self-center">
            <div className="foto relative aspect-[3/2]" data-in="bild">
              <Image
                src={bildInstruktor}
                alt={{
                  sv: "Instruktör med handskar visar hjärtkompressioner på en övningsdocka medan deltagarna tittar på",
                  en: "An instructor wearing gloves demonstrates chest compressions on a manikin while the participants look on",
                }}
                fill
                placeholder="blur"
                // Bilden är bredare än rutan: den visas ~1,25 x rutans bredd.
                sizes="(min-width: 1024px) 620px, 125vw"
                className="object-cover object-right"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Kurserna som tidtabell på mörk botten. */}
      <section className="bg-monitor text-monitor-text">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-24">
          <div className="lg:col-span-4" data-in="sida">
            <h2 className="text-[clamp(2.1rem,4.6vw,3.5rem)] leading-[1.02] font-bold">
              <T sv="Kurs, tid och gruppstorlek" en="Course, duration and group size" />
            </h2>
            <p className="mt-5 text-xl text-monitor-dampad">
              <T
                sv="Allt kursinnehåll följer gällande lagstiftning och Svenska HLR-rådets riktlinjer."
                en="All course content follows current legislation and the guidelines of the Swedish Resuscitation Council."
              />
            </p>
          </div>
          <div className="lg:col-span-8" data-in="sida" style={{ ["--i" as string]: 1 }}>
            <table className="w-full text-left">
              <caption className="sr-only">
                <T
                  sv="Kurser, kurstid och högsta antal deltagare per kurstillfälle"
                  en="Courses, course duration and maximum number of participants per session"
                />
              </caption>
              <thead>
                <tr className="border-b border-white/25 text-sm text-monitor-dampad">
                  <th scope="col" className="py-3 pr-4 font-semibold">
                    <T sv="Kurs" en="Course" />
                  </th>
                  <th scope="col" className="py-3 pr-4 text-right font-semibold">
                    <T sv="Tid" en="Duration" />
                  </th>
                  <th scope="col" className="py-3 text-right font-semibold">
                    <T sv="Max antal deltagare" en="Max. participants" />
                  </th>
                </tr>
              </thead>
              <tbody>
                {kurser.map((k) => (
                  <tr key={k.namn.sv} className="border-b border-white/12">
                    <th scope="row" className="py-5 pr-4 text-lg font-semibold lg:text-xl">
                      <T {...k.namn} />
                    </th>
                    <td className="siffror py-5 pr-4 text-right text-lg whitespace-nowrap text-magenta-ljus lg:text-xl">
                      <T {...k.tid} />
                    </td>
                    <td className="siffror py-5 text-right text-3xl font-bold">{k.max}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {u.korthet && (
        <KorthetBand rubrik={<T sv="Kurser på plats i korthet" en="On-site courses at a glance" />} korthet={u.korthet} />
      )}

      <Avslut
        rubrik={<T sv="Vill ni boka en kurs?" en="Would you like to book a course?" />}
        text={
          <T
            sv="Berätta vilken kurs ni vill ha, hur många ni är och när det passar, så skickar vi en offert."
            en="Tell us which course you would like, how many of you there are and when it suits you, and we will send you a quote."
          />
        }
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(kursSchema("kurser-pa-plats", BESKRIVNING, sprak))} />
    </>
  );
}
