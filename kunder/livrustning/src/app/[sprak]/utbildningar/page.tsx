import type { StaticImageData } from "next/image";

import Bildspel from "@/components/Bildspel";
import { Avslut, Korthet, Sidrubrik } from "@/components/Block";
import { Pil } from "@/components/Ikoner";
import { Bild as Image, Lank as Link, T } from "@/components/Sprak";
import { metadataGen } from "@/lib/seo";
import { utbildningar } from "@/lib/site";
import type { Tv } from "@/lib/sprak";

import bildEvent from "@/bilder/ehlr-event-sal.webp";
import bildFamilj from "@/bilder/hjartstartarpaket-hemma-familj.webp";
import bildDigitalt from "@/bilder/ehlr-traning-kontor-utan-logga.webp";
import bildInstruktor from "@/bilder/instruktorsutbildning-utan-logga.webp";
import bildKurs from "@/bilder/hlr-kurs-hjartstartare.webp";

export const generateMetadata = metadataGen({
  titel: {
    sv: "Utbildningar i HLR, första hjälpen och brand",
    en: "Courses in CPR, first aid and fire safety",
  },
  beskrivning: {
    sv: "Välj rätt utbildning: Säkerhetsdag, traditionella kurser på plats, eHLR-Event på 2 timmar, eHLR och eFörstaHjälpen, eHLR-Familj eller instruktörsutbildning.",
    en: "Choose the right course: Safety Day, traditional on-site courses, the 2-hour eHLR-Event, eHLR and eFörstaHjälpen, eHLR-Familj or instructor training.",
  },
  sokvag: "/utbildningar",
});

const STORLEK = "(min-width: 1280px) 600px, (min-width: 768px) 50vw, 125vw";

// Säkerhetsdag visar ett bildspel (components/Bildspel.tsx) i stället för en bild.
const bilder: Record<string, { bild: StaticImageData; alt: Tv; lage?: string }> = {
  "kurser-pa-plats": {
    bild: bildKurs,
    alt: {
      sv: "Instruktören visar en deltagare som gör hjärtkompressioner på en övningsdocka, med en hjärtstartare bredvid",
      en: "The instructor guides a participant performing chest compressions on a manikin, with a defibrillator beside them",
    },
    lage: "object-[52%_50%]",
  },
  "ehlr-event": {
    bild: bildEvent,
    alt: {
      sv: "eHLR-Event i en fullsatt hörsal med två instruktörer framför storskärm",
      en: "eHLR-Event in a packed auditorium with two instructors in front of a big screen",
    },
    lage: "object-[62%_50%]",
  },
  "ehlr-och-eforstahjalpen": {
    bild: bildDigitalt,
    alt: {
      sv: "Tre kollegor övar HLR med träningshjärtstartare på en övningsdocka medan instruktören tittar på",
      en: "Three colleagues practice CPR with a training defibrillator on a manikin while the instructor looks on",
    },
  },
  "ehlr-familj": {
    bild: bildFamilj,
    alt: {
      sv: "Familj vid middagsbordet med en hjärtstartare på skänken bredvid",
      en: "A family at the dinner table with a defibrillator on the sideboard next to them",
    },
    lage: "object-[50%_50%]",
  },
  instruktorskurser: {
    bild: bildInstruktor,
    alt: {
      sv: "Blivande instruktörer tränar HLR under en instruktörsutbildning",
      en: "Future instructors practice CPR during an instructor training course",
    },
  },
};

export default function Utbildningar() {
  return (
    <>
      <Sidrubrik
        rubrik={<T sv="Välj rätt utbildning" en="Choose the right course" />}
        ingress={
          <T
            sv="Vi kommer till er, eller så lär ni er digitalt. Allt följer Svenska HLR-rådets riktlinjer. Välj efter hur många ni är och hur mycket tid ni har."
            en="We come to you, or you learn digitally. Everything follows the guidelines of the Swedish Resuscitation Council. Choose based on the size of your group and how much time you have."
          />
        }
      />

      <section className="bg-white">
        <ul className="mx-auto max-w-7xl divide-y divide-black/10 px-5 lg:px-8">
          {utbildningar.map((u) => {
            const b = bilder[u.slug];
            return (
              <li
                key={u.slug}
                id={u.slug}
                className="grupp relative grid grid-cols-1 gap-7 py-12 md:grid-cols-12 md:items-start md:gap-12 lg:py-16"
                // Rörelsen ligger på raden (som är relative), så att länkens klickyta
                // inte byter storlek medan texten glider in.
                data-in="sida"
              >
                <div className="foto relative aspect-[3/2] md:sticky md:top-28 md:col-span-5">
                  {u.slug === "sakerhetsdag" ? (
                    <Bildspel sizes={STORLEK} />
                  ) : (
                    <Image
                      src={b.bild}
                      alt={b.alt}
                      fill
                      placeholder="blur"
                      sizes={STORLEK}
                      className={`object-cover ${b.lage ?? ""}`}
                    />
                  )}
                </div>
                <div className="md:col-span-7">
                  <h2 className="text-3xl leading-tight font-bold lg:text-[2.5rem] lg:leading-[1.08]">
                    <Link href={u.href} className="after:absolute after:inset-0 focus-visible:outline-none">
                      <T {...u.namn} />
                    </Link>
                  </h2>
                  {u.korthet ? (
                    <Korthet {...u.korthet} className="mt-6" />
                  ) : (
                    <p className="mt-4 max-w-2xl text-lg text-grafit">
                      <T {...u.pitch} />
                    </p>
                  )}
                  <p className="mt-6 flex items-center gap-2 font-semibold text-magenta-mork">
                    <T {...u.lanktext} />
                    <Pil className="size-5 shrink-0" />
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <Avslut />
    </>
  );
}
