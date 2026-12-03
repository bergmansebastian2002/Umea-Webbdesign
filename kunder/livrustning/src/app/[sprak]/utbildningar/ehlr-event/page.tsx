import { Avslut, Korthet, OffertKnapp, Sidrubrik } from "@/components/Block";
import { Grupp, Intyg, Klocka, Plats } from "@/components/Ikoner";
import Snabbfakta from "@/components/Snabbfakta";
import { Bild as Image, T } from "@/components/Sprak";
import { jsonLd, kursSchema, metadataGen, sprakFran, type SidParams } from "@/lib/seo";
import { utbildning } from "@/lib/site";
import type { Tv } from "@/lib/sprak";

import bildEvent from "@/bilder/ehlr-event-sal-stor.webp";

const u = utbildning("ehlr-event");

const BESKRIVNING: Tv = {
  sv: "eHLR-Event: utbilda hela personalen i HLR med hjärtstartare på två timmar, hos er. Obegränsat antal deltagare och intyg till alla.",
  en: "eHLR-Event: train your whole staff in CPR with a defibrillator in two hours, at your workplace. Unlimited participants and a certificate for everyone.",
};

export const generateMetadata = metadataGen({
  titel: {
    sv: "eHLR-Event - utbilda alla i HLR på 2 timmar",
    en: "eHLR-Event - train everyone in CPR in 2 hours",
  },
  beskrivning: BESKRIVNING,
  sokvag: "/utbildningar/ehlr-event",
});

// Minuter per moment enligt kundens upplägg. Summan är 110; resten är byten.
const moment: { minuter: number; namn: Tv; text: Tv; ton: string }[] = [
  {
    minuter: 50,
    namn: { sv: "Gemensam start", en: "Everyone together" },
    text: {
      sv: "Hela personalen samlas. Två instruktörer leder en interaktiv genomgång på storskärm med eHLR-metoden, och alla svarar tillsammans på kunskapsfrågor mellan momenten.",
      en: "The whole staff gathers. Two instructors lead an interactive walkthrough on a big screen using the eHLR method, and everyone answers quiz questions together between the sections.",
    },
    ton: "bg-black",
  },
  {
    minuter: 25,
    namn: { sv: "Praktisk träning, del 1", en: "Hands-on practice, part 1" },
    text: {
      sv: "Mindre grupper övar med instruktör. Ena halvan tränar HLR och hjärtstartare på avancerade övningsdockor med LED-feedback.",
      en: "Smaller groups practice with an instructor. One half practices CPR and using a defibrillator on advanced manikins with LED feedback.",
    },
    ton: "bg-grafit",
  },
  {
    minuter: 25,
    namn: { sv: "Praktisk träning, del 2", en: "Hands-on practice, part 2" },
    text: {
      sv: "Andra halvan övar luftvägsstopp och kontroll av medvetande och andning. Efter 25 minuter byter grupperna plats.",
      en: "The other half practices what to do when someone is choking, and how to check responsiveness and breathing. After 25 minutes the groups switch places.",
    },
    ton: "bg-grafit/60",
  },
  {
    minuter: 10,
    namn: { sv: "Avslutning och frågor", en: "Wrap-up and questions" },
    text: {
      sv: "Alla samlas igen för sammanfattning och frågestund.",
      en: "Everyone gathers again for a summary and a Q&A.",
    },
    ton: "bg-rut-grov",
  },
];

export default async function EhlrEvent({ params }: SidParams) {
  const sprak = await sprakFran(params);
  return (
    <>
      <Sidrubrik
        sokvag={[
          { namn: { sv: "Utbildningar", en: "Courses" }, href: "/utbildningar" },
          { namn: { sv: "eHLR-Event", en: "eHLR-Event" }, href: "/utbildningar/ehlr-event" },
        ]}
        rubrik={<T sv="Utbilda alla i HLR på 2 timmar" en="Train everyone in CPR in 2 hours" />}
        ingress={
          <T
            sv="Ge företaget en gemensam livförsäkring. Med eHLR-Event utbildar ni hela personalen i HLR med hjärtstartare, perfekt på nästa kick-off eller planeringsdag. Efteråt kan alla rädda liv."
            en="Give your company shared life insurance. With eHLR-Event, you train your whole staff in CPR with a defibrillator. It is perfect for your next kickoff or planning day. Afterward, everyone can save a life."
          />
        }
      >
        <div className="mt-9">
          <OffertKnapp galler="ehlr-event" />
        </div>
        <Snabbfakta
          className="mt-14"
          rader={[
            { ikon: Klocka, etikett: <T sv="Tid" en="Duration" />, varde: <T sv="2 timmar" en="2 hours" /> },
            { ikon: Grupp, etikett: <T sv="Deltagare" en="Participants" />, varde: <T sv="Obegränsat" en="Unlimited" /> },
            {
              ikon: Plats,
              etikett: <T sv="Plats och datum" en="Location and date" />,
              varde: <T sv="Hos er, när ni vill" en="At your workplace, whenever you like" />,
            },
            {
              ikon: Intyg,
              etikett: <T sv="Intyg" en="Certificate" />,
              varde: <T sv="Till alla deltagare" en="For every participant" />,
            },
          ]}
        />
      </Sidrubrik>

      {/* En stor bild av hur det ser ut, med de tre svaren bredvid. */}
      <section className="border-b border-black/10 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 py-16 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-24">
          <figure className="lg:col-span-8">
            <div className="foto relative aspect-[1024/559]" data-in="bild">
              <Image
                src={bildEvent}
                alt={{
                  sv: "eHLR-Event i en fullsatt hörsal: två instruktörer leder utbildningen i HLR med hjärtstartare på storskärm",
                  en: "eHLR-Event in a packed auditorium: two instructors lead the training in CPR with a defibrillator on a big screen",
                }}
                fill
                placeholder="blur"
                sizes="(min-width: 1280px) 800px, (min-width: 1024px) 66vw, 100vw"
                className="object-cover"
              />
            </div>
          </figure>
          <div className="lg:col-span-4" data-in="sida-hoger">
            <h2 className="text-3xl leading-tight font-bold lg:text-[2.25rem]">
              <T sv="Hela företaget, samma dag" en="The whole company, on the same day" />
            </h2>
            {u.korthet && <Korthet {...u.korthet} staplad className="mt-6" />}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
          <div className="max-w-3xl" data-in="sida">
            <h2 className="text-[clamp(2.1rem,4.6vw,3.5rem)] leading-[1.02] font-bold">
              <T sv="Två timmar. Så används de." en="Two hours. Here is how they are spent." />
            </h2>
            <p className="mt-5 text-xl text-grafit">
              <T
                sv="Utbildningen är effektiv, interaktiv och byggd för stora grupper. Antalet instruktörer anpassas efter hur många ni är."
                en="The training is efficient, interactive and built for large groups. The number of instructors is matched to the size of your group."
              />
            </p>
          </div>

          {/* Tidslinjen i proportion: varje del är lika bred som sin andel av tiden. */}
          <div className="mt-14" aria-hidden="true">
            <div className="flex h-4 gap-1">
              {moment.map((m, i) => (
                <div
                  key={m.namn.sv}
                  className={`rounded-full ${m.ton}`}
                  style={{ flexGrow: m.minuter, ["--i" as string]: i * 2 }}
                  data-in="vax"
                />
              ))}
            </div>
            <div className="siffror mt-3 flex justify-between text-sm text-grafit">
              <span>0 min</span>
              <span>
                <T sv="2 timmar" en="2 hours" />
              </span>
            </div>
          </div>

          <ol className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
            {moment.map((m, i) => (
              <li key={m.namn.sv} className="border-t-2 border-black/10 pt-5" data-in="" style={{ ["--i" as string]: i }}>
                <p className="flex items-center gap-2.5">
                  <span className={`size-3 rounded-full ${m.ton}`} aria-hidden="true" />
                  <span className="siffror text-3xl font-bold">{m.minuter} min</span>
                </p>
                <h3 className="mt-3 text-xl font-bold">
                  <T {...m.namn} />
                </h3>
                <p className="mt-2 text-grafit">
                  <T {...m.text} />
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-monitor text-monitor-text">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-24">
          <h2 className="text-[clamp(2.1rem,4.6vw,3.5rem)] leading-[1.02] font-bold lg:col-span-5" data-in="sida">
            <T sv="Efteråt: intyg till alla" en="Afterward: a certificate for everyone" />
          </h2>
          <div
            className="space-y-5 text-xl leading-relaxed text-monitor-dampad lg:col-span-7"
            data-in="sida"
            style={{ ["--i" as string]: 1 }}
          >
            <p>
              <T
                sv="Efter utbildningen får deltagarna en länk till ett digitalt slutprov via e-post. När provet är godkänt laddar var och en ner sitt personliga utbildningsintyg."
                en="After the training, participants receive an email with a link to a digital final test. Once they have passed the test, each person downloads their personal training certificate."
              />
            </p>
            <p>
              <T
                sv="Företaget får ett intyg som visar att man har utbildat sin personal."
                en="The company receives a certificate showing that it has trained its staff."
              />
            </p>
          </div>
        </div>
      </section>

      <Avslut
        rubrik={<T sv="Vill ni boka ett eHLR-Event?" en="Would you like to book an eHLR-Event?" />}
        text={
          <T
            sv="Priset utgår från antalet deltagare. Berätta hur många ni är och när det passar, så skickar vi en offert."
            en="The price is based on the number of participants. Tell us how many of you there are and when it suits you, and we will send you a quote."
          />
        }
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(kursSchema("ehlr-event", BESKRIVNING, sprak))} />
    </>
  );
}
