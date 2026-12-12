import { Avslut, PilLank } from "@/components/Block";
import Ekg from "@/components/Ekg";
import { Bild as Image, T } from "@/components/Sprak";
import { metadataGen } from "@/lib/seo";
import type { Tv } from "@/lib/sprak";

import bildHero from "@/bilder/instruktorsutbildning-staende-utan-logga.webp";

export const generateMetadata = metadataGen({
  titel: {
    sv: "Så går det till - från första mejlet till färdig utbildning",
    en: "How it works - from the first email to completed training",
  },
  beskrivning: {
    sv: "Så går en utbildning hos Nice To Be Alive till: ni hör av er, får en offert, vi kommer till er och alla övar praktiskt på dockor och träningshjärtstartare.",
    en: "How a course with Nice To Be Alive works: you get in touch, receive a quote, we come to you, and everyone gets hands-on practice on manikins and training defibrillators.",
  },
  sokvag: "/sa-gar-det-till",
});

const steg: { rubrik: Tv; text: Tv }[] = [
  {
    rubrik: { sv: "Ni hör av er", en: "You get in touch" },
    text: {
      sv: "Mejla eller ring. Berätta ungefär hur många ni är, var ni finns och när det skulle passa.",
      en: "Email or call. Tell us roughly how many of you there are, where you are located and when it would suit you.",
    },
  },
  {
    rubrik: { sv: "Ni får en offert", en: "You get a quote" },
    text: {
      sv: "Utbildningarna anpassas efter hur många som ska utbildas och var i Sverige ni finns. Därför får ni alltid en offert med ett tydligt förslag på upplägg.",
      en: "Our courses are tailored to how many people are to be trained and where in Sweden you are. That is why you always receive a quote with a clearly proposed format.",
    },
  },
  {
    rubrik: { sv: "Vi kommer till er", en: "We come to you" },
    text: {
      sv: "Instruktörerna kommer till er arbetsplats på det datum ni valt. Ni ordnar en lokal, och en storskärm om ni valt Säkerhetsdag eller eHLR-Event.",
      en: "The instructors come to your workplace on the date you have chosen. You arrange a room, and a big screen if you have chosen Safety Day or eHLR-Event.",
    },
  },
  {
    rubrik: { sv: "Alla övar på riktigt", en: "Everyone practices for real" },
    text: {
      sv: "Kort teori, mycket praktik på dockor och träningshjärtstartare. Efter eHLR-Event gör deltagarna ett digitalt slutprov och får ett personligt intyg.",
      en: "A little theory, and a lot of practice on manikins and training defibrillators. After eHLR-Event, participants take a digital final test and receive a personal certificate.",
    },
  },
];

const fragor: { fraga: Tv; svar: Tv }[] = [
  {
    fraga: { sv: "Hur många kan vara med?", en: "How many people can take part?" },
    svar: {
      sv: "På eHLR-Event obegränsat många. På Säkerhetsdag anpassar vi antalet instruktörer efter gruppen. Klassiska kurser har max 12 deltagare för HLR och första hjälpen, och 20 för brand.",
      en: "At eHLR-Event, an unlimited number. For Safety Day, we match the number of instructors to the group. Traditional courses have a maximum of 12 participants for CPR and first aid, and 20 for fire safety.",
    },
  },
  {
    fraga: { sv: "Var sker utbildningen?", en: "Where does the training take place?" },
    svar: {
      sv: "Hos er, på er arbetsplats. Vi utbildar över hela Sverige och har bas i Stockholm, Umeå och Nerja i Spanien.",
      en: "At your workplace. We run courses all over Sweden and are based in Stockholm, Umeå and Nerja, Spain.",
    },
  },
  {
    fraga: { sv: "Vad kostar det?", en: "What does it cost?" },
    svar: {
      sv: "Priset beror på antal deltagare och var ni finns. Hör av er så skickar vi en offert.",
      en: "The price depends on the number of participants and where you are located. Get in touch and we will send you a quote.",
    },
  },
  {
    fraga: { sv: "Vilka riktlinjer följer ni?", en: "Which guidelines do you follow?" },
    svar: {
      sv: "Allt kursinnehåll följer gällande lagstiftning och Svenska HLR-rådets riktlinjer.",
      en: "All course content follows current legislation and the guidelines of the Swedish Resuscitation Council.",
    },
  },
  {
    fraga: { sv: "Tänk om vi inte blir nöjda?", en: "What if we are not satisfied?" },
    svar: {
      sv: "Då gäller vår 100 % nöjdhetsgaranti.",
      en: "Then our 100% satisfaction guarantee applies.",
    },
  },
];

export default function SaGarDetTill() {
  return (
    <>
      {/* Första vyn: rubriken, kurvan och ett riktigt kursfoto. */}
      <section className="monitor-hero border-b border-white/8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 pt-12 pb-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:pt-16 lg:pb-24">
          <div className="lg:col-span-8">
            <h1 className="text-[clamp(2.9rem,5.6vw,4.75rem)] leading-[0.95] font-bold tracking-[-0.035em]">
              <T sv="Gör hela personalen till livräddare" en="Turn your whole staff into lifesavers" />
            </h1>
            <p className="mt-7 max-w-xl text-xl leading-relaxed text-grafit lg:text-2xl lg:leading-relaxed">
              <T
                sv="Utbildning i HLR, första hjälpen och brand. Vi kommer till er och utbildar alla på två eller fyra timmar."
                en="Training in CPR, first aid and fire safety. We come to you and train everyone in two or four hours."
              />
            </p>
            <Ekg direkt puls slag={[0.28, 0.72]} hojd={72} className="mt-10 lg:mt-12" />
          </div>
          <div className="lg:col-span-4">
            <div className="foto relative aspect-[4/5]">
              <Image
                src={bildHero}
                alt={{
                  sv: "Instruktör visar hjärtkompressioner på en övningsdocka medan kollegor tittar på",
                  en: "An instructor demonstrates chest compressions on a manikin while colleagues look on",
                }}
                fill
                priority
                placeholder="blur"
                sizes="(min-width: 1280px) 380px, (min-width: 1024px) 31vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <ol className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-16">
          {steg.map((s, i) => (
            <li
              key={s.rubrik.sv}
              // Varje steg glider in från sidan, växelvis vänster och höger, som rutorna på startsidan.
              data-in={i % 2 === 0 ? "fran-vanster" : "fran-hoger"}
              data-in-alltid=""
              className="border-b border-black/10 py-12 last:border-b-0 lg:py-16"
            >
              <h2 className="flex items-baseline gap-4 text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.05] font-bold">
                <span className="siffror text-grafit">{i + 1}</span>
                <T {...s.rubrik} />
              </h2>
              <p className="mt-4 max-w-lg text-xl leading-relaxed text-grafit">
                <T {...s.text} />
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-papper-djup">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-28">
          <div className="lg:col-span-4" data-in="sida">
            <h2 className="text-[clamp(2.1rem,4.6vw,3.5rem)] leading-[1.02] font-bold">
              <T sv="Bra att veta" en="Good to know" />
            </h2>
            <p className="mt-5 text-xl text-grafit">
              <T sv="Svar på det vi oftast får frågor om." en="Answers to the questions we get most often." />
            </p>
            <p className="mt-8">
              <PilLank href="/utbildningar">
                <T sv="Jämför utbildningarna" en="Compare the courses" />
              </PilLank>
            </p>
          </div>
          <dl className="divide-y divide-black/10 border-y border-black/10 lg:col-span-8">
            {fragor.map((f, i) => (
              <div key={f.fraga.sv} className="grid grid-cols-1 gap-2 py-7 md:grid-cols-[16rem_1fr] md:gap-8" data-in="" style={{ ["--i" as string]: Math.min(i, 3) }}>
                <dt className="text-xl font-bold">
                  <T {...f.fraga} />
                </dt>
                <dd className="text-lg text-grafit">
                  <T {...f.svar} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Avslut />
    </>
  );
}
