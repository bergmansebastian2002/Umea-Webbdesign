import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";

import { Avslut, OffertKnapp, PilLank, RingEllerMejla } from "@/components/Block";
import Ekg from "@/components/Ekg";
import { Grupp, Intyg, Pil, Skarm } from "@/components/Ikoner";
import Kundband from "@/components/Kundband";
import { Bild as Image, Lank as Link, T } from "@/components/Sprak";
import { metadataGen } from "@/lib/seo";
import type { Offertamne } from "@/lib/site";
import type { Tv } from "@/lib/sprak";

import bildEventStor from "@/bilder/ehlr-event-sal-stor.webp";
import bildKontor from "@/bilder/ehlr-traning-kontor-utan-logga.webp";
import bildTraning from "@/bilder/praktisk-traning-utan-logga.webp";

export const generateMetadata = metadataGen({
  titel: {
    sv: "Nice To Be Alive - Utbildning i HLR, första hjälpen och brand",
    en: "Nice To Be Alive - Training in CPR, first aid and fire safety",
  },
  beskrivning: {
    sv: "Bli varandras livförsäkring. Utbildning i HLR, första hjälpen och brandskydd på plats i hela Sverige, digitalt eller i hybridform.",
    en: "Be each other's life insurance. Training in CPR, first aid and fire safety: on site anywhere in Sweden, digitally, or as a hybrid of the two.",
  },
  sokvag: "/",
});

// Trygga arbetsplatsen: de tre digitala utbildningarna. Rubriker och texter
// ordagrant enligt kundens korrigeringar 2026-11-26.
const digitala: { namn: Tv; text: Tv; href: string }[] = [
  {
    namn: { sv: "eHLR med praktisk träning", en: "eHLR with hands-on practice" },
    text: {
      sv: "Digital utbildning i Vuxen-HLR med praktisk träning på övningsdocka och med träningshjärtstartare.",
      en: "A digital course in adult CPR, with hands-on practice on a manikin and with a training defibrillator.",
    },
    href: "/utbildningar/ehlr-och-eforstahjalpen#ehlr",
  },
  {
    namn: { sv: "eFörstaHjälpen", en: "eFörstaHjälpen" },
    text: {
      sv: "Digital utbildning i första hjälpen med praktisk träning. Utbildningen innehåller även Vuxen-HLR med hjärtstartare.",
      en: "A digital first aid course with hands-on practice. The course also covers adult CPR with a defibrillator.",
    },
    href: "/utbildningar/ehlr-och-eforstahjalpen#eforstahjalpen",
  },
  {
    namn: { sv: "eHLR-Familj", en: "eHLR-Familj" },
    text: {
      sv: "En digital kurs som era medarbetare får som förmån att använda hemma. Hela familjen lär sig vad man gör när ett barn eller en vuxen sätter något i halsen eller drabbas av hjärtstopp, och övar tillsammans med en vanlig kudde.",
      en: "A digital course your employees receive as a benefit to use at home. The whole family learns what to do when a child or an adult chokes or goes into cardiac arrest, and practices together using an ordinary pillow.",
    },
    href: "/utbildningar/ehlr-familj",
  },
];

// eHLR-Event: ordagrant enligt kundens korrigeringar 2026-11-26.
const eventpunkter = [
  {
    ikon: Skarm,
    rubrik: { sv: "Instruktörsledd genomgång", en: "Instructor-led walkthrough" },
    text: {
      sv: "Våra instruktörer kommer till er, var ni än finns i Sverige, och leder utbildningen enligt eHLR-metoden på storskärm.",
      en: "Our instructors come to you, wherever you are in Sweden, and lead the training on a big screen using the eHLR method.",
    },
  },
  {
    ikon: Grupp,
    rubrik: { sv: "Praktisk träning i små grupper", en: "Hands-on practice in small groups" },
    text: {
      sv: "Deltagarna delas in i mindre grupper med var sin instruktör. De tränar på avancerade övningsdockor med LED-feedback, som direkt visar om bröstkompressionerna blir rätt, och med träningshjärtstartare.",
      en: "Participants are divided into smaller groups, each with its own instructor. They practice on advanced manikins with LED feedback, which shows right away whether the chest compressions are being done correctly, and with training defibrillators.",
    },
  },
  {
    ikon: Intyg,
    rubrik: { sv: "Utbildningsintyg", en: "Training certificates" },
    text: {
      sv: "Alla deltagare får ett personligt utbildningsintyg, och ni som företag får ett intyg som visar att personalen är utbildad.",
      en: "Every participant receives a personal training certificate, and your company receives a certificate showing that your staff has been trained.",
    },
  },
];

// Två timmar i proportion. Den praktiska träningen i mitten tar 50 minuter; resten är byten.
const tidslinje = [
  { namn: { sv: "Genomgång", en: "Walkthrough" }, minuter: 50, ton: "bg-white" },
  { namn: { sv: "Praktisk träning", en: "Hands-on practice" }, minuter: 50, ton: "bg-white/55" },
  { namn: { sv: "Avslutning", en: "Wrap-up" }, minuter: 10, ton: "bg-white/25" },
];

const steg: { rubrik: Tv; text: Tv }[] = [
  {
    rubrik: { sv: "Ni hör av er", en: "You get in touch" },
    text: {
      sv: "Mejla eller ring och berätta ungefär hur många ni är.",
      en: "Email or call and tell us roughly how many of you there are.",
    },
  },
  {
    rubrik: { sv: "Ni får en offert", en: "You get a quote" },
    text: {
      sv: "Priset utgår från antal deltagare och var ni finns.",
      en: "The price is based on the number of participants and where you are located.",
    },
  },
  {
    rubrik: { sv: "Vi kommer till er", en: "We come to you" },
    text: {
      sv: "Eller ser till att utbildningslicensen skickas.",
      en: "Or make sure the course license is sent to you.",
    },
  },
  {
    rubrik: { sv: "Alla övar på riktigt", en: "Everyone practices for real" },
    text: {
      sv: "Kunskap i händerna – inte bara i huvudet.",
      en: "Knowledge in your hands, not just in your head.",
    },
  },
];

const fler: { rubrik: Tv; text: Tv; href: string }[] = [
  {
    rubrik: { sv: "Säkerhetsdag (Halvdag)", en: "Safety Day (half day)" },
    text: {
      sv: "Brand, HLR och första hjälpen i praktiska stationer.",
      en: "Fire safety, CPR and first aid at hands-on stations.",
    },
    href: "/utbildningar/sakerhetsdag",
  },
  {
    rubrik: { sv: "Traditionella kurser på plats", en: "Traditional on-site courses" },
    text: {
      sv: "Vuxen-HLR, barn-HLR, första hjälpen och brandskydd.",
      en: "Adult CPR, child CPR, first aid and fire safety.",
    },
    href: "/utbildningar/kurser-pa-plats",
  },
  {
    rubrik: { sv: "eHLR", en: "eHLR" },
    text: {
      sv: "En digital utbildning på endast 25 minuter. Den håller kunskaperna aktuella mellan utbildningarna med praktisk träning, och passar även när många behöver baskunskaper i att rädda liv med HLR och hjärtstartare.",
      en: "A digital CPR course that takes just 25 minutes. It keeps your skills fresh between the hands-on training sessions, and is also a good fit when many people need basic knowledge of how to save lives with CPR and a defibrillator.",
    },
    href: "/utbildningar/ehlr-och-eforstahjalpen#ehlr",
  },
  {
    rubrik: { sv: "Köp hjärtstartare", en: "Buy a defibrillator" },
    text: {
      sv: "Färdiga paket för kontor, utomhus, hemmet och Spanien.",
      en: "Ready-made packages for the office, outdoors, the home and Spain.",
    },
    href: "/kop-hjartstartare",
  },
];

const SLUTRAD = (
  <T
    sv="Hör av dig, så tar vi fram en offert som passar er."
    en="Get in touch and we will put together a quote that suits you."
  />
);

/**
 * Mörkt bildkort i två delar.
 * Överst ett bildfält: fotot fyller högra delen och tonar ut i det mörka
 * fältet till vänster, där siffran, rubriken och ingressen ligger. Under det
 * ett mörkt fält med punkterna i kolumner och offertraden.
 * Bildfältet hålls lågt (bannerformat) så att fotona inte förstoras.
 * På mobil ligger fotot överst och tonar ned i texten.
 */
function Bildkort({
  bild,
  alt,
  lage = "",
  siffra,
  enhet,
  namn,
  rubrik,
  text,
  galler,
  ordning = 0,
  children,
}: {
  bild: StaticImageData;
  alt: Tv;
  lage?: string;
  siffra: string;
  enhet: ReactNode;
  namn: ReactNode;
  rubrik: ReactNode;
  text: ReactNode;
  galler: Offertamne;
  ordning?: number;
  children: ReactNode;
}) {
  return (
    <article
      className="overflow-hidden rounded-2xl bg-monitor text-monitor-text"
      data-in={ordning % 2 === 0 ? "fran-vanster" : "fran-hoger"}
    >
      <div className="relative isolate lg:flex lg:min-h-[30rem] lg:items-center">
        {/* Ingen parallax här: en scrollstyrd bild inuti en ruta som tonar in ger en synlig skarv. */}
        <div className="relative overflow-hidden aspect-[4/3] sm:aspect-[16/9] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[66%]">
          <Image
            src={bild}
            alt={alt}
            fill
            placeholder="blur"
            // Fotot beskärs (object-cover), så det behöver vara bredare än rutan.
            sizes="(min-width: 1280px) 960px, (min-width: 1024px) 75vw, (min-width: 640px) 105vw, 140vw"
            className={`object-cover ${lage}`}
          />
          <div
            aria-hidden
            className="absolute -inset-0.5 bg-linear-to-t from-monitor via-monitor/0 via-30% to-transparent lg:bg-linear-to-r lg:from-monitor lg:via-monitor/65 lg:via-30% lg:to-transparent lg:to-75%"
          />
          {/* Fotot tonar också ned mot detaljfältet, så att kortet blir en enda yta. */}
          <div aria-hidden className="absolute inset-x-0 -bottom-0.5 hidden h-28 bg-linear-to-t from-monitor to-transparent lg:block" />
        </div>
        <div className="relative px-6 sm:px-10 lg:max-w-[min(40rem,50%)] lg:px-14 lg:py-14">
          <div className="-mt-2 flex items-end gap-4 lg:mt-0">
            <p className="siffror text-[5.5rem] leading-[0.8] font-bold tracking-[-0.04em] text-white" aria-hidden="true">
              {siffra}
              <span className="ml-1.5 text-[2.5rem] tracking-normal">{enhet}</span>
            </p>
            <p className="pb-1 text-lg font-semibold text-white">{namn}</p>
          </div>
          <h3
            className="mt-6 text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.08] font-bold text-white"
          >
            {rubrik}
          </h3>
          <p className="mt-4 text-lg leading-relaxed text-monitor-dampad">
            {text}
          </p>
        </div>
      </div>

      {/* relative: ligger ovanpå fotots nedre toning, så att linjerna syns hela vägen. */}
      <div className="relative px-6 pb-8 sm:px-10 sm:pb-10 lg:px-14 lg:pb-12">
        {children}
        <div className="mt-8 flex flex-col gap-5 border-t border-white/12 pt-7 lg:flex-row lg:items-center lg:gap-10" data-in="" style={{ ["--i" as string]: 1 }}>
          <p className="text-lg font-semibold text-white lg:max-w-xs">{SLUTRAD}</p>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
            <OffertKnapp galler={galler} className="self-start" />
            <RingEllerMejla mork />
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Startsida() {
  return (
    <>
      {/* Första vyn, "Monitor natt": en hjärtmonitor i mörker. Rubriken bär sidan
          och den levande kurvan lyser över hela bredden. */}
      <section className="monitor-hero text-monitor-text">
        <div className="mx-auto max-w-7xl px-5 pt-14 pb-14 lg:px-8 lg:pt-24 lg:pb-20">
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-end lg:gap-12">
            <h1 className="intro text-[clamp(2.5rem,5.7vw,5.25rem)] leading-[0.97] font-bold tracking-[-0.035em] text-white lg:col-span-8">
              <T sv="Bli varandras livförsäkring" en="Be each other's life insurance" />
            </h1>
            <p
              className="intro max-w-md text-xl leading-relaxed text-monitor-dampad lg:col-span-4 lg:pb-2 lg:text-[1.375rem] lg:leading-relaxed"
              style={{ ["--i" as string]: 1 }}
            >
              <T
                sv="Utbildning i HLR, första hjälpen och brandskydd på plats i hela Sverige, digitalt eller i hybridform."
                en="Training in CPR, first aid and fire safety: on site anywhere in Sweden, digitally, or as a hybrid of the two."
              />
            </p>
          </div>
          <Ekg direkt live puls slag={[0.3, 0.8]} hojd={56} className="ekg-monitor mt-10 lg:hidden" />
          <Ekg direkt live puls slag={[0.18, 0.52, 0.86]} hojd={88} className="ekg-monitor mt-16 hidden lg:block" />
          <p className="intro mt-8 lg:mt-10" style={{ ["--i" as string]: 3 }}>
            <PilLank href="/utbildningar" className="text-lg text-white [&>span]:decoration-magenta [&>svg]:text-magenta-ljus">
              <T sv="Se alla utbildningar" en="See all courses" />
            </PilLank>
          </p>
        </div>
      </section>

      {/* De två huvudspåren för hela arbetsplatser. */}
      <section className="border-t border-black/10 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
          <div className="max-w-3xl">
            <h2 className="text-[clamp(2.1rem,4.6vw,3.75rem)] leading-[1.02] font-bold" data-in="rubrik">
              <T
                sv="Utbilda så många ni vill – när det passar er"
                en="Train as many people as you like, whenever it suits you"
              />
            </h2>
            <p className="mt-5 text-xl text-grafit" data-in="sida" style={{ ["--i" as string]: 1 }}>
              <T
                sv="I sex månader får era medarbetare tillgång till eHLR och eFörstaHjälpen: digitala utbildningar där HLR tränas praktiskt på övningsdocka med LED-feedback och träningshjärtstartare. Utrustningen skickas till er arbetsplats och ingår i licensen."
                en="For six months, your employees get access to eHLR and eFörstaHjälpen: digital courses in CPR and first aid, where CPR is practiced hands-on with an LED-feedback manikin and a training defibrillator. The equipment is shipped to your workplace and is included in the license."
              />
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:gap-8">
            {/* Trygga arbetsplatsen: eHLR, eFörstaHjälpen och eHLR-Familj. */}
            <Bildkort
              // HLR-träning på kontoret i grupp (kundens korrigeringar 2026-11-26).
              bild={bildKontor}
              alt={{
                sv: "Tre kollegor övar HLR med träningshjärtstartare på en övningsdocka på kontoret medan instruktören tittar på",
                en: "Three colleagues practice CPR with a training defibrillator on a manikin in the office while the instructor looks on",
              }}
              lage="object-[50%_45%] lg:object-[50%_50%]"
              siffra="6"
              enhet={<T sv="mån" en="mo" />}
              namn={<T sv="eHLR och eFörstaHjälpen" en="eHLR and eFörstaHjälpen" />}
              rubrik={<T sv="Trygga arbetsplatsen" en="The Safe Workplace" />}
              text={
                <T
                  sv="Utbilda så många ni vill, så ofta ni vill och när det passar er, under sex månader. Med eHLR och eFörstaHjälpen får era medarbetare digitala utbildningar med praktisk träning på övningsdocka med LED-feedback och träningshjärtstartare. Utrustningen skickas till er arbetsplats och ingår i licensen."
                  en="Train as many people as you like, as often as you like and whenever it suits you, for six months. With eHLR and eFörstaHjälpen, your employees get digital courses with hands-on practice on an LED-feedback manikin and a training defibrillator. The equipment is shipped to your workplace and is included in the license."
                />
              }
              galler="trygga-arbetsplatsen"
            >
              <ul className="grid grid-cols-1 gap-x-10 lg:grid-cols-3">
                {digitala.map((d, i) => (
                  <li key={d.href} className="border-t border-white/12 py-5" data-in="" style={{ ["--i" as string]: i }}>
                    <Link href={d.href} className="grupp inline-flex items-center gap-2 text-lg font-semibold text-white">
                      <span className="underline decoration-magenta underline-offset-[0.2em] hover:decoration-white">
                        <T {...d.namn} />
                      </span>
                      <Pil className="pil size-5 text-magenta-ljus" />
                    </Link>
                    <p className="mt-1.5 text-monitor-dampad">
                      <T {...d.text} />
                    </p>
                  </li>
                ))}
              </ul>
            </Bildkort>

            {/* eHLR-Event: två timmar på plats. */}
            <Bildkort
              bild={bildEventStor}
              alt={{
                sv: "eHLR-Event i en fullsatt hörsal: två instruktörer leder utbildningen på storskärm",
                en: "eHLR-Event in a packed auditorium: two instructors lead the training on a big screen",
              }}
              lage="object-[62%_40%] lg:object-[80%_35%]"
              siffra="2"
              enhet="h"
              namn="eHLR-Event"
              rubrik={
                <T
                  sv="Två timmar som räddar liv – när ni ändå är samlade"
                  en="Two hours that save lives, while you are all together anyway"
                />
              }
              text={
                <T
                  sv="Gör er planeringsdag eller kick-off ännu mer värdefull. Vi kommer till er och levererar en effektiv HLR-utbildning med eHLR-metoden, inklusive praktisk träning, på endast 2 timmar. Obegränsat antal deltagare. Passar perfekt in i ert schema."
                  en="Make your planning day or kickoff even more valuable. We come to you and deliver efficient CPR training using the eHLR method, hands-on practice included, in just 2 hours. Unlimited number of participants. Fits perfectly into your schedule."
                />
              }
              galler="ehlr-event"
              ordning={1}
            >
              <ul className="grid grid-cols-1 gap-x-10 lg:grid-cols-3">
                {eventpunkter.map(({ ikon: Ikon, rubrik, text }, i) => (
                  <li key={rubrik.sv} className="flex gap-3.5 border-t border-white/12 py-5 lg:flex-col lg:gap-3" data-in="" style={{ ["--i" as string]: i }}>
                    <Ikon className="mt-0.5 size-5 shrink-0 text-monitor-dampad lg:mt-0 lg:size-6" />
                    <div>
                      <p className="text-lg font-semibold text-white">
                        <T {...rubrik} />
                      </p>
                      <p className="mt-1.5 text-monitor-dampad">
                        <T {...text} />
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Tidslinjen: varje del är lika bred som sin andel av de två timmarna. */}
              <div className="mt-8">
                <div className="flex h-3 gap-1" aria-hidden="true">
                  {tidslinje.map((t, i) => (
                    <div
                      key={t.namn.sv}
                      className={`rounded-full ${t.ton}`}
                      style={{ flexGrow: t.minuter, ["--i" as string]: i * 2 }}
                      data-in="vax"
                    />
                  ))}
                </div>
                {/* Smalt: förklaringen som lista. Brett: etiketterna står där respektive del börjar. */}
                <ol className="siffror mt-4 space-y-1.5 sm:hidden">
                  {tidslinje.map((t) => (
                    <li key={t.namn.sv} className="flex items-center gap-2.5">
                      <span className={`size-2.5 shrink-0 rounded-full ${t.ton}`} aria-hidden="true" />
                      <span className="font-semibold text-white">{t.minuter} min</span>
                      <span className="text-monitor-dampad">
                        <T {...t.namn} />
                      </span>
                    </li>
                  ))}
                </ol>
                <ol className="siffror relative mt-3 hidden h-11 text-sm sm:block">
                  {tidslinje.map((t, i) => {
                    const fore = tidslinje.slice(0, i).reduce((sum, x) => sum + x.minuter, 0);
                    const sist = i === tidslinje.length - 1;
                    return (
                      <li
                        key={t.namn.sv}
                        className={`absolute top-0 leading-snug whitespace-nowrap ${sist ? "right-0 text-right" : ""}`}
                        style={sist ? undefined : { left: `${(fore / 110) * 100}%` }}
                      >
                        <span className="block font-semibold text-white">{t.minuter} min</span>
                        <span className="block text-monitor-dampad">
                          <T {...t.namn} />
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </Bildkort>
          </div>

          <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-8 lg:gap-x-8">
            {fler.map((f, i) => (
              <li key={f.href} data-in="" style={{ ["--i" as string]: i % 2 }}>
                <Link
                  href={f.href}
                  className="grupp flex h-full items-center justify-between gap-6 rounded-2xl border border-black/10 px-6 py-5 transition-colors hover:border-black/25 hover:bg-papper lg:px-9"
                >
                  <span>
                    <span className="block text-lg font-semibold">
                      <T {...f.rubrik} />
                    </span>
                    <span className="block text-grafit">
                      <T {...f.text} />
                    </span>
                  </span>
                  <Pil className="pil size-6 shrink-0 text-magenta" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Kunder enligt kundens underlag. Sätts i text tills loggorna finns som filer. */}
      <section className="border-t border-black/10 bg-white">
        <div className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <h2 className="max-w-3xl text-[clamp(1.9rem,3.8vw,3rem)] leading-[1.05] font-bold" data-in="rubrik">
              <T
                sv="Vi utbildar tusentals medarbetare – år efter år"
                en="We train thousands of employees, year after year"
              />
            </h2>
          </div>
          <Kundband className="mt-10 lg:mt-14" />
        </div>
      </section>

      {/* Monitorn: fyra slag, fyra steg, och en puls som går hela tiden. */}
      <section className="monitor-rutor text-monitor-text">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="max-w-2xl text-[clamp(2.1rem,4.6vw,3.75rem)] leading-[1.02] font-bold" data-in="rubrik">
              <T sv="Fyra steg. Sen kan alla rädda liv." en="Four steps. Then everyone can save a life." />
            </h2>
            <Link
              href="/sa-gar-det-till"
              className="inline-flex items-center gap-2 font-semibold text-white underline decoration-white/30 underline-offset-[0.2em] hover:decoration-white"
            >
              <T sv="Så går det till" en="How it works" />
              <Pil className="pil size-5" />
            </Link>
          </div>

          <Ekg live slag={[0.125, 0.375, 0.625, 0.875]} hojd={96} tjocklek={2.5} className="mt-14 hidden md:block" tid={2.2} />
          <ol className="mt-10 grid grid-cols-1 gap-10 md:mt-6 md:grid-cols-4 md:gap-6">
            {steg.map((s, i) => (
              <li key={s.rubrik.sv} className="md:text-center" data-in="" style={{ ["--i" as string]: i }}>
                <h3 className="flex items-baseline gap-3 text-2xl font-bold md:justify-center">
                  <span className="siffror text-magenta-ljus">{i + 1}</span>
                  <T {...s.rubrik} />
                </h3>
                <p className="mt-2 max-w-sm pl-7 text-monitor-dampad md:mx-auto md:max-w-[15rem] md:pl-0">
                  <T {...s.text} />
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Avslut />

      {/* Sista ordet: varför allt bygger på praktisk träning. */}
      {/* Mörk final mot sidfoten: fotot fyller högra delen och tonar ut i
          bakgrunden, texten ligger i det mörka fältet till vänster. På mobil
          ligger fotot överst och tonar ned i texten. */}
      <section className="relative isolate overflow-hidden border-y border-white/8 bg-monitor text-monitor-text">
        <div className="parallax relative overflow-hidden aspect-[4/3] sm:aspect-[16/10] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[57%]">
          <Image
            src={bildTraning}
            alt={{
              sv: "En deltagare gör hjärt-lungräddning på en övningsdocka medan en annan förbereder träningshjärtstartaren och instruktören tittar på",
              en: "A participant performs CPR on a manikin while another prepares the training defibrillator and the instructor looks on",
            }}
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 68vw, 115vw"
            className="object-cover object-[50%_45%]"
          />
          <div
            aria-hidden
            className="absolute -inset-0.5 bg-linear-to-t from-monitor via-monitor/0 via-25% to-transparent lg:bg-linear-to-r lg:from-monitor lg:via-monitor/55 lg:via-25% lg:to-transparent lg:to-65%"
          />
        </div>
        <div className="relative mx-auto flex max-w-7xl items-center px-5 pb-20 lg:min-h-[min(44vw,52rem)] lg:px-8 lg:py-28">
          <div className="pt-6 max-w-xl sm:pt-10 lg:pt-0 lg:max-w-[min(33rem,38vw)]">
            <h2 className="text-[clamp(2.1rem,4.6vw,3.75rem)] leading-[1.02] font-bold text-white" data-in="rubrik">
              <T sv="Praktisk träning ger trygghet" en="Hands-on practice builds confidence" />
            </h2>
            <p className="mt-6 text-xl leading-relaxed text-monitor-dampad" data-in="sida" style={{ ["--i" as string]: 1 }}>
              <T
                sv="Praktisk träning är kärnan i våra utbildningar. Du tränar med en egen övningsdocka och en träningshjärtstartare tills handgreppen sitter i muskelminnet. Då kan du agera snabbt och tryggt när det verkligen gäller."
                en="Hands-on practice is at the heart of our courses. You practice with your own manikin and a training defibrillator until the movements are in your muscle memory. Then you can act quickly and confidently when it really matters."
              />
            </p>
            <p className="mt-9">
              <PilLank href="/utbildningar" className="text-lg text-white [&>span]:decoration-magenta">
                <T sv="Välj rätt utbildning" en="Choose the right course" />
              </PilLank>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
