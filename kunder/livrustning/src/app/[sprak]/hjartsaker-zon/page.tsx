import { Avslut, KontaktKnapp, PilLank, Sidrubrik } from "@/components/Block";
import Ekg from "@/components/Ekg";
import { Slag } from "@/components/Ikoner";
import { T } from "@/components/Sprak";
import { metadataGen } from "@/lib/seo";
import { amnen } from "@/lib/site";
import type { Tv } from "@/lib/sprak";

export const generateMetadata = metadataGen({
  titel: {
    sv: "Bli en Hjärtsäker zon enligt SS 280000",
    en: "Become a Heart-Safe Zone under SS 280000",
  },
  beskrivning: {
    sv: "Vad krävs för att bli en Hjärtsäker zon enligt svensk standard SS 280000? Nice To Be Alive hjälper er med utbildning, rutiner, placering och registrering.",
    en: "What does it take to become a Heart-Safe Zone (Hjärtsäker zon) under Swedish Standard SS 280000? Nice To Be Alive helps you with training, procedures, placement and registration.",
  },
  sokvag: "/hjartsaker-zon",
});

const krav: Tv[] = [
  {
    sv: "Det finns rutiner och beredskap för att hantera ett hjärtstopp och larma 112.",
    en: "Procedures and an emergency plan are in place for handling a cardiac arrest and calling 112, the emergency number in Sweden.",
  },
  {
    sv: "Det finns kompetens i hjärt-lungräddning, så att hjälp kan sättas in direkt.",
    en: "There are people trained in CPR, so that help can begin immediately.",
  },
  {
    sv: "Personalen vet var hjärtstartaren finns och kan använda den.",
    en: "Staff members know where the defibrillator is and how to use it.",
  },
  {
    sv: "Hjärtstartaren är registrerad i Sveriges Hjärtstartarregister.",
    en: "The defibrillator is registered in the Swedish Defibrillator Registry (Sveriges Hjärtstartarregister).",
  },
];

// Det Livrustning hjälper till med. Hjärtstartare säljs sedan 2026-11-19 som paket, se /kop-hjartstartare.
const hjalp: { rubrik: Tv; text: Tv }[] = [
  {
    rubrik: { sv: "Utbildning", en: "Training" },
    text: {
      sv: "Personalen utbildas i HLR med hjärtstartare enligt de nationella riktlinjerna.",
      en: "Your staff is trained in CPR with a defibrillator, in line with the national guidelines.",
    },
  },
  {
    rubrik: { sv: "Rutiner", en: "Procedures" },
    text: {
      sv: "Vi hjälper er att ta fram rutiner för beredskap, larm och underhåll.",
      en: "We help you develop procedures for preparedness, emergency calls and maintenance.",
    },
  },
  {
    rubrik: { sv: "Placering och skyltning", en: "Placement and signage" },
    text: {
      sv: "Ni får rekommendationer enligt gällande riktlinjer.",
      en: "You receive recommendations based on current guidelines.",
    },
  },
  {
    rubrik: { sv: "Registrering", en: "Registration" },
    text: {
      sv: "Vi hjälper er att registrera hjärtstartaren i Sveriges Hjärtstartarregister.",
      en: "We help you register the defibrillator in the Swedish Defibrillator Registry.",
    },
  },
  {
    rubrik: { sv: "Repetition", en: "Refresher training" },
    text: {
      sv: "Vi planerar repetitionsutbildningar, så att kunskapen hålls färsk.",
      en: "We schedule refresher courses, so that the skills stay fresh.",
    },
  },
  {
    rubrik: { sv: "Diplom", en: "Diploma" },
    text: {
      sv: "När standarden är uppfylld får ni diplom, mallar och symboler att visa upp, både internt och externt.",
      en: "Once the standard is met, you receive a diploma, templates and symbols to display, both internally and externally.",
    },
  },
];

export default function HjartsakerZon() {
  return (
    <>
      <Sidrubrik
        rubrik={<T sv="Bli en Hjärtsäker zon" en="Become a Heart-Safe Zone" />}
        ingress={
          <T
            sv="Svensk standard SS 280000 beskriver vad som krävs för att en arbetsplats ska vara så hjärtsäker som möjligt. Vi hjälper er hela vägen dit."
            en="Swedish Standard SS 280000 describes what it takes for a workplace to be as heart-safe as possible. A workplace that meets it is called a Hjärtsäker zon, a Heart-Safe Zone. We help you every step of the way."
          />
        }
      >
        <div className="mt-9">
          <KontaktKnapp amne={amnen.hjartsakerZon}>
            <T sv="Fråga oss om Hjärtsäker zon" en="Ask us about the Heart-Safe Zone" />
          </KontaktKnapp>
        </div>
      </Sidrubrik>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-28">
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start" data-in="sida">
            <h2 className="text-[clamp(2.1rem,4.6vw,3.5rem)] leading-[1.02] font-bold">
              <T sv="Tre minuter gör skillnaden" en="Three minutes make the difference" />
            </h2>
            <p className="mt-5 text-xl leading-relaxed text-grafit">
              <T
                sv="En Hjärtsäker zon skapar trygghet för medarbetare, kunder och besökare, och visar att ni tar ansvar för er arbetsmiljö."
                en="A Heart-Safe Zone gives employees, customers and visitors peace of mind, and shows that you take responsibility for your work environment."
              />
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="monitor-rutor overflow-hidden rounded-2xl p-8 text-monitor-text lg:p-12" data-in="" style={{ ["--i" as string]: 1 }}>
              <p className="siffror text-[clamp(4.5rem,10vw,6rem)] leading-[0.85] font-bold tracking-[-0.04em] text-white">
                3 min
              </p>
              <Ekg slag={[0.62]} hojd={64} className="my-6" />
              <p className="max-w-md text-xl">
                <T
                  sv="Så snabbt ska en person med hjärtstopp kunna få behandling med hjärtstartare i en Hjärtsäker zon."
                  en="That is how quickly a person in cardiac arrest should be able to receive treatment with a defibrillator in a Heart-Safe Zone."
                />
              </p>
            </div>
            <h3 className="mt-12 text-2xl font-bold" data-in="sida">
              <T sv="Det här kräver standarden också" en="The standard also requires the following" />
            </h3>
            <ul className="mt-4 divide-y divide-black/10 border-y border-black/10">
              {krav.map((k, i) => (
                <li key={k.sv} className="flex items-baseline gap-4 py-4 text-lg" data-in="" style={{ ["--i" as string]: i }}>
                  <Slag className="size-5 shrink-0 translate-y-1 text-magenta" />
                  <T {...k} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-papper-djup">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start" data-in="sida">
              <h2 className="text-[clamp(2.1rem,4.6vw,3.5rem)] leading-[1.02] font-bold">
                <T sv="Så hjälper vi er" en="How we help you" />
              </h2>
              <p className="mt-5 text-xl leading-relaxed text-grafit">
                <T sv="Från utbildning till diplom, hela vägen." en="From training to diploma, every step of the way." />
              </p>
            </div>
            <div className="lg:col-span-7">
              <dl className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
                {hjalp.map((h, i) => (
                  <div key={h.rubrik.sv} className="border-t border-black/15 py-6" data-in="" style={{ ["--i" as string]: i % 2 }}>
                    <dt className="text-xl font-bold">
                      <T {...h.rubrik} />
                    </dt>
                    <dd className="mt-2 text-grafit">
                      <T {...h.text} />
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="border-t border-black/15 pt-6 text-lg">
                <PilLank href="/kop-hjartstartare">
                  <T
                    sv="Saknar ni hjärtstartare? Se våra hjärtstartarpaket"
                    en="No defibrillator yet? See our defibrillator packages"
                  />
                </PilLank>
              </p>
            </div>
          </div>
        </div>
      </section>

      <Avslut
        rubrik={<T sv="Vill ni bli en Hjärtsäker zon?" en="Would you like to become a Heart-Safe Zone?" />}
        text={
          <T
            sv="Berätta om er arbetsplats, så berättar vi hur ni kommer dit."
            en="Tell us about your workplace, and we will tell you how to get there."
          />
        }
      />
    </>
  );
}
