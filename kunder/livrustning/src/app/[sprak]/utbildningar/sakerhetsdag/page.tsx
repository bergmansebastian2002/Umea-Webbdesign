import Bildspel from "@/components/Bildspel";
import { Avslut, KorthetBand, OffertKnapp, Sidrubrik } from "@/components/Block";
import { Grupp, Kalender, Klocka, Plats } from "@/components/Ikoner";
import Snabbfakta from "@/components/Snabbfakta";
import { Bild as Image, T } from "@/components/Sprak";
import { jsonLd, kursSchema, metadataGen, sprakFran, type SidParams } from "@/lib/seo";
import { utbildning } from "@/lib/site";
import type { Tv } from "@/lib/sprak";

import bildKontor from "@/bilder/kurs-kontor.webp";

const u = utbildning("sakerhetsdag");

const BESKRIVNING: Tv = {
  sv: "Säkerhetsdag för företag: brand, HLR med hjärtstartare och första hjälpen på fyra timmar, i ett stationsupplägg hos er.",
  en: "Safety Day for companies: fire safety, CPR with a defibrillator and first aid in four hours, run as a set of stations at your workplace.",
};

export const generateMetadata = metadataGen({
  titel: {
    sv: "Säkerhetsdag (halvdag) - säker arbetsplats på 4 timmar",
    en: "Safety Day (half day) - a safe workplace in 4 hours",
  },
  beskrivning: BESKRIVNING,
  sokvag: "/utbildningar/sakerhetsdag",
});

const stationer: { namn: Tv; text: Tv }[] = [
  {
    namn: { sv: "Brand, teori", en: "Fire safety, theory" },
    text: {
      sv: "Arbetsplatsens vanligaste brandrisker och hur ni förebygger dem. Hur en brand utvecklas, riskerna med rök och brandgaser, och hur ni agerar rätt vid brandlarm och olika typer av bränder.",
      en: "The most common fire hazards in the workplace and how to prevent them. How a fire develops, the dangers of smoke and toxic gases, and how to respond correctly to a fire alarm and to different types of fires.",
    },
  },
  {
    namn: { sv: "Brand, praktik", en: "Fire safety, practice" },
    text: {
      sv: "Praktisk släckövning inomhus med modern och avancerad övningsutrustning.",
      en: "A hands-on fire extinguishing drill indoors, using modern, advanced training equipment.",
    },
  },
  {
    namn: { sv: "HLR med hjärtstartare", en: "CPR with a defibrillator" },
    text: {
      sv: "Kontroll av medvetande, larmning och andningskontroll, utföra HLR och använda en hjärtstartare. Praktisk träning på övningsdockor och träningshjärtstartare.",
      en: "Checking for responsiveness, calling emergency services and checking breathing, performing CPR and using a defibrillator. Hands-on practice on manikins and with training defibrillators.",
    },
  },
  {
    namn: { sv: "Första hjälpen", en: "First aid" },
    text: {
      sv: "Agera som första person på en olycksplats: säkerhet, skapa fri luftväg, stabilt sidoläge, luftvägsstopp, sår och brännskador, cirkulationssvikt och akuta sjukdomstillstånd.",
      en: "Acting as the first person at the scene of an accident: safety, opening the airway, the recovery position, choking, wounds and burns, circulatory shock and acute medical conditions.",
    },
  },
];

// `pass` märker de fyra träningspassen, som lyfts fram i tidtabellen.
const schema: { tid: string; namn: Tv; text: Tv; pass?: boolean }[] = [
  {
    tid: "00:00–00:15",
    namn: { sv: "Gemensam start", en: "Everyone together" },
    text: {
      sv: "Samling i storsal med storbildsskärm. Vi går igenom dagen och delar in grupperna.",
      en: "Everyone gathers in a large hall with a big screen. We go through the day and divide into groups.",
    },
  },
  { tid: "00:15–01:00", namn: { sv: "Pass 1", en: "Session 1" }, text: { sv: "Station 1–4, 45 minuter.", en: "Stations 1–4, 45 minutes." }, pass: true },
  { tid: "01:05–01:50", namn: { sv: "Pass 2", en: "Session 2" }, text: { sv: "Station 1–4, 45 minuter.", en: "Stations 1–4, 45 minutes." }, pass: true },
  { tid: "01:50–02:10", namn: { sv: "Kaffepaus och fika", en: "Coffee break" }, text: { sv: "20 minuter.", en: "20 minutes." } },
  { tid: "02:10–02:55", namn: { sv: "Pass 3", en: "Session 3" }, text: { sv: "Station 1–4, 45 minuter.", en: "Stations 1–4, 45 minutes." }, pass: true },
  { tid: "03:00–03:45", namn: { sv: "Pass 4", en: "Session 4" }, text: { sv: "Station 1–4, 45 minuter.", en: "Stations 1–4, 45 minutes." }, pass: true },
  {
    tid: "03:45–04:00",
    namn: { sv: "Avslutning", en: "Wrap-up" },
    text: {
      sv: "Sammanfattning på storbildsskärm och tips på livsviktiga appar att ha på sin telefon.",
      en: "A summary on the big screen, and tips on apps that can help save lives to have on your phone.",
    },
  },
];

export default async function Sakerhetsdag({ params }: SidParams) {
  const sprak = await sprakFran(params);
  return (
    <>
      <Sidrubrik
        sokvag={[
          { namn: { sv: "Utbildningar", en: "Courses" }, href: "/utbildningar" },
          { namn: { sv: "Säkerhetsdag (Halvdag)", en: "Safety Day (half day)" }, href: "/utbildningar/sakerhetsdag" },
        ]}
        rubrik={<T sv="Säker arbetsplats på 4 timmar" en="A safe workplace in 4 hours" />}
        ingress={
          <T
            sv="Under en effektiv halvdag får hela personalen de kunskaper som krävs om olyckan eller branden skulle vara framme. Teori blandas med praktiska övningar i fyra stationer."
            en="In one efficient half day, your whole staff gains the skills they need if an accident or a fire should happen. Theory is mixed with hands-on exercises at four stations."
          />
        }
      >
        <div className="mt-9">
          <OffertKnapp galler="sakerhetsdag" />
        </div>
        <Snabbfakta
          className="mt-14"
          rader={[
            { ikon: Klocka, etikett: <T sv="Tid" en="Duration" />, varde: <T sv="4 timmar" en="4 hours" /> },
            { ikon: Plats, etikett: <T sv="Plats" en="Location" />, varde: <T sv="Hos er" en="At your workplace" /> },
            { ikon: Kalender, etikett: <T sv="Datum" en="Date" />, varde: <T sv="Enligt era önskemål" en="Whenever suits you" /> },
            {
              ikon: Grupp,
              etikett: <T sv="Instruktörer" en="Instructors" />,
              varde: <T sv="Minst en per station" en="At least one per station" />,
            },
          ]}
        />
      </Sidrubrik>

      {u.korthet && (
        <KorthetBand rubrik={<T sv="Säkerhetsdagen i korthet" en="Safety Day at a glance" />} korthet={u.korthet} />
      )}

      {/* Stationerna. Numren behövs: schemat nedan hänvisar till dem. */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-28">
          <div className="lg:col-span-5">
            <div data-in="sida">
              <h2 className="text-[clamp(2.1rem,4.6vw,3.5rem)] leading-[1.02] font-bold">
                <T sv="Ett fartfyllt upplägg med maximerad träning" en="A fast-paced format with maximum practice time" />
              </h2>
              <p className="mt-5 text-xl leading-relaxed text-grafit">
                <T
                  sv="Vi inleder med en gemensam introduktion innan deltagarna delas upp i mindre grupper för att rotera mellan olika övningsstationer. Det stationsbaserade upplägget håller energin på topp och garanterar att alla får gott om tid att öva praktiskt. Vi avslutar tillsammans med en gemensam summering där vi bland annat tipsar om livsviktiga appar."
                  en="We start with an introduction for the whole group before the participants split into smaller groups and rotate between the different practice stations. The station-based format keeps the energy high and guarantees that everyone gets plenty of time for hands-on practice. We finish together with a summary, where we also recommend apps that can help save lives."
                />
              </p>
            </div>
            <div className="foto relative mt-10 aspect-[16/9] lg:sticky lg:top-28" data-in="bild">
              <Bildspel sizes="(min-width: 1024px) 480px, 100vw" />
            </div>
          </div>
          <ol className="lg:col-span-7">
            {stationer.map((s, i) => (
              <li
                key={s.namn.sv}
                className="grid grid-cols-[3.5rem_1fr] gap-x-4 border-t border-black/10 py-8 first:border-t-0 first:pt-0 lg:grid-cols-[5rem_1fr] lg:py-10"
                data-in=""
                style={{ ["--i" as string]: i }}
              >
                <span className="siffror text-5xl leading-none font-bold lg:text-6xl" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-2xl font-bold lg:text-[1.75rem]">
                    <span className="sr-only">Station {i + 1}: </span>
                    <T {...s.namn} />
                  </h3>
                  <p className="mt-2 max-w-xl text-lg text-grafit">
                    <T {...s.text} />
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Schemat som tidtabell på mörk botten. */}
      <section className="bg-monitor text-monitor-text">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-28">
          <div className="lg:col-span-5" data-in="sida">
            <h2 className="text-[clamp(2.1rem,4.6vw,3.5rem)] leading-[1.02] font-bold">
              <T sv="Dagen, minut för minut" en="The day, minute by minute" />
            </h2>
            <p className="mt-5 text-xl text-monitor-dampad">
              <T
                sv="Fyra pass om 45 minuter, med fika i mitten. Fem minuters förflyttning mellan passen är inräknad."
                en="Four 45-minute sessions, with a coffee break in the middle. Five minutes to move between sessions is included."
              />
            </p>
            <div className="foto relative mt-10 hidden aspect-[3/4] max-w-sm lg:block">
              <Image
                src={bildKontor}
                alt={{ sv: "Kontorspersonal övar hjärt-lungräddning på dockor", en: "Office staff practice CPR on manikins" }}
                fill
                placeholder="blur"
                sizes="384px"
                className="object-cover"
              />
            </div>
          </div>
          <ol className="lg:col-span-7">
            {schema.map((p) => (
              <li
                key={p.tid}
                className={`grid grid-cols-1 gap-1 border-t border-white/12 py-5 sm:grid-cols-[9.5rem_1fr] sm:gap-6 ${
                  p.pass ? "" : "text-monitor-dampad"
                }`}
              >
                <p className="siffror font-semibold text-magenta-ljus">
                  <time>{p.tid}</time>
                </p>
                <div>
                  <h3 className={`text-xl font-bold ${p.pass ? "text-white" : "text-monitor-text"}`}>
                    <T {...p.namn} />
                  </h3>
                  <p className="mt-1">
                    <T {...p.text} />
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Avslut
        rubrik={<T sv="Vill ni boka en säkerhetsdag?" en="Would you like to book a Safety Day?" />}
        text={
          <T
            sv="Berätta hur många ni är, var ni finns och vilket datum ni önskar, så skickar vi en offert. Är ni många anpassar vi antalet instruktörer så att alla får öva."
            en="Tell us how many of you there are, where you are located and which date you would like, and we will send you a quote. For large groups, we adjust the number of instructors so that everyone gets to practice."
          />
        }
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(kursSchema("sakerhetsdag", BESKRIVNING, sprak))} />
    </>
  );
}
