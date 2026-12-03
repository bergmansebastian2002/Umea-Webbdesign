import { Avslut, KorthetBand, OffertKnapp, Sidrubrik } from "@/components/Block";
import { Pil, Slag } from "@/components/Ikoner";
import { Lank as Link, T } from "@/components/Sprak";
import { jsonLd, kursSchema, metadataGen, sprakFran, type SidParams } from "@/lib/seo";
import { utbildning } from "@/lib/site";
import type { Tv } from "@/lib/sprak";


const u = utbildning("ehlr-och-eforstahjalpen");

const BESKRIVNING: Tv = {
  sv: "eHLR® och eFörstaHjälpen: digitala utbildningar med praktisk träning på LED-docka och träningshjärtstartare. Full arbetsplatsaccess för all personal.",
  en: "eHLR® and eFörstaHjälpen: digital courses in CPR and first aid, with hands-on practice on an LED manikin and a training defibrillator. Full workplace access for all staff.",
};

export const generateMetadata = metadataGen({
  titel: {
    sv: "eHLR och eFörstaHjälpen - digitala utbildningar med praktisk träning",
    en: "eHLR and eFörstaHjälpen - digital courses with hands-on practice",
  },
  beskrivning: BESKRIVNING,
  sokvag: "/utbildningar/ehlr-och-eforstahjalpen",
});

const fordelar: { rubrik: Tv; text: Tv }[] = [
  {
    rubrik: { sv: "Själv eller i grupp", en: "On your own or as a group" },
    text: {
      sv: "Helt i din egen takt eller tillsammans med andra.",
      en: "Entirely at your own pace, or together with others.",
    },
  },
  {
    rubrik: { sv: "Klimatsmart val", en: "A climate-smart choice" },
    text: {
      sv: "Inga onödiga resor för varken deltagare eller instruktörer.",
      en: "No unnecessary travel for participants or instructors.",
    },
  },
  {
    rubrik: { sv: "Fler språk", en: "More languages" },
    text: { sv: "eHLR finns även på engelska.", en: "eHLR is also available in English." },
  },
];

// De två utbildningarna, med kundens egna beskrivningar. Startsidan länkar hit.
// Engelskan förklarar dessutom vad produktnamnen betyder.
const kurser: { id: string; namn: string; text: Tv }[] = [
  {
    id: "ehlr",
    namn: "eHLR",
    text: {
      sv: "Digital HLR-utbildning med praktisk träning.",
      en: "A digital CPR course with hands-on practice. (HLR is the Swedish abbreviation for CPR.)",
    },
  },
  {
    id: "eforstahjalpen",
    namn: "eFörstaHjälpen",
    text: {
      sv: "Digital utbildning i första hjälpen med praktisk träning. Utbildningen innehåller även HLR med hjärtstartare.",
      en: "A digital first aid course with hands-on practice. The course also covers CPR with a defibrillator. (Första hjälpen is Swedish for first aid.)",
    },
  },
];

const andra: { rubrik: Tv; text: Tv; href: string }[] = [
  {
    rubrik: { sv: "Kurser på plats", en: "On-site courses" },
    text: {
      sv: "Traditionella kurser i HLR, första hjälpen och brand i små grupper.",
      en: "Traditional courses in CPR, first aid and fire safety, in small groups.",
    },
    href: "/utbildningar/kurser-pa-plats",
  },
  {
    rubrik: { sv: "eHLR-Familj", en: "eHLR-Familj" },
    text: {
      sv: "Samma trygghet hemma, för hela familjen.",
      en: "The same peace of mind at home, for the whole family.",
    },
    href: "/utbildningar/ehlr-familj",
  },
  {
    rubrik: { sv: "eHLR-Event", en: "eHLR-Event" },
    text: {
      sv: "Hela personalen utbildad på plats på två timmar.",
      en: "Your whole staff trained on site in two hours.",
    },
    href: "/utbildningar/ehlr-event",
  },
];

export default async function Digitalt({ params }: SidParams) {
  const sprak = await sprakFran(params);
  return (
    <>
      <Sidrubrik
        sokvag={[
          { namn: { sv: "Utbildningar", en: "Courses" }, href: "/utbildningar" },
          {
            namn: { sv: "eHLR och eFörstaHjälpen", en: "eHLR and eFörstaHjälpen" },
            href: "/utbildningar/ehlr-och-eforstahjalpen",
          },
        ]}
        rubrik={
          <span className="block text-[clamp(2.1rem,4.7vw,3.75rem)] leading-[1.02]">
            <T
              sv="Digitala utbildningar med praktisk träning i HLR med hjärtstartare och första hjälpen"
              en="Digital courses with hands-on practice in CPR with a defibrillator and first aid"
            />
          </span>
        }
        ingress={
          <div className="space-y-4">
            <p>
              <T
                sv="eHLR® och eFörstaHjälpen kombinerar digitalt lärande med praktisk träning via LED-docka och träningshjärtstartare. Med full arbetsplatsaccess för all personal kan kunskapen repeteras när som helst för ökad beredskap."
                en="eHLR® and eFörstaHjälpen combine digital learning with hands-on practice using an LED manikin and a training defibrillator. With full workplace access for all staff, the skills can be refreshed at any time, for greater preparedness."
              />
            </p>
            <p>
              <T
                sv="Ni väljer själva hur många ni vill utbilda och hur länge ni vill ha tillgång till utbildningslicensen – minimum 6 månader. Ett eller flera träningspaket i en praktisk väska (LED-docka, träningshjärtstartare och hygienmateriel) skickas till er arbetsplats. Ni har tillgång till utrustningen under licensperioden."
                en="You decide how many people you want to train and how long you want access to the course license, with a minimum of 6 months. One or more training kits in a handy bag (LED manikin, training defibrillator and hygiene supplies) are shipped to your workplace. You have access to the equipment throughout the license period."
              />
            </p>
          </div>
        }
      >
        <div className="mt-9">
          <OffertKnapp galler="trygga-arbetsplatsen" />
        </div>
      </Sidrubrik>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-28">
          <div className="lg:col-span-5">
            <h2 className="text-[clamp(2.1rem,4.6vw,3.5rem)] leading-[1.02] font-bold" data-in="rubrik">
              <T sv="Halvera kostnaden, maximera tiden" en="Cut the cost in half, make the most of your time" />
            </h2>
            <p className="mt-5 text-xl leading-relaxed text-grafit" data-in="sida" style={{ ["--i" as string]: 1 }}>
              <T
                sv="Upp till 70 % billigare och 70 % kortare kurstid än traditionella utbildningar."
                en="Up to 70% cheaper, with up to 70% less course time, than traditional courses."
              />
            </p>
          </div>
          <ul className="divide-y divide-black/10 border-y border-black/10 self-start lg:col-span-7">
            {fordelar.map((f, i) => (
              <li key={f.rubrik.sv} className="flex items-baseline gap-4 py-6" data-in="" style={{ ["--i" as string]: i }}>
                <Slag className="size-5 shrink-0 translate-y-1 text-magenta" />
                <div>
                  <h3 className="text-2xl font-bold">
                    <T {...f.rubrik} />
                  </h3>
                  <p className="mt-1 text-lg text-grafit">
                    <T {...f.text} />
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* De två utbildningarna var för sig. */}
      <section className="bg-monitor text-monitor-text">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
          <h2 className="max-w-2xl text-[clamp(2.1rem,4.6vw,3.5rem)] leading-[1.02] font-bold" data-in="sida">
            <T sv="Två utbildningar att välja mellan" en="Two courses to choose from" />
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-x-16 md:grid-cols-2">
            {kurser.map((k, i) => (
              <div
                key={k.id}
                id={k.id}
                className="scroll-mt-28 border-t border-white/15 py-8"
                data-in=""
                style={{ ["--i" as string]: i }}
              >
                <h3 className="text-[1.75rem] font-bold lg:text-[2rem]">{k.namn}</h3>
                <p className="mt-3 max-w-md text-xl leading-relaxed text-monitor-dampad">
                  <T {...k.text} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {u.korthet && (
        <KorthetBand
          rubrik={<T sv="eHLR och eFörstaHjälpen i korthet" en="eHLR and eFörstaHjälpen at a glance" />}
          korthet={u.korthet}
        />
      )}

      <section className="bg-papper">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          <h2 className="text-3xl leading-tight font-bold lg:text-[2.25rem]" data-in="sida">
            <T sv="Passar något annat bättre?" en="Would something else suit you better?" />
          </h2>
          <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
            {andra.map((a, i) => (
              <li key={a.href} data-in="" style={{ ["--i" as string]: i }}>
                <Link
                  href={a.href}
                  className="grupp flex h-full items-start justify-between gap-5 rounded-2xl border border-black/10 bg-white px-6 py-5 transition-colors hover:border-black/25"
                >
                  <span>
                    <span className="block text-lg font-semibold">
                      <T {...a.rubrik} />
                    </span>
                    <span className="mt-1 block text-grafit">
                      <T {...a.text} />
                    </span>
                  </span>
                  <Pil className="mt-1 size-6 shrink-0 text-magenta" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Avslut
        rubrik={
          <T
            sv="Vill ni veta mer om konceptet Trygga arbetsplatsen – eHLR och eFörstaHjälpen?"
            en="Would you like to know more about the Trygga arbetsplatsen (Safe Workplace) concept, with eHLR and eFörstaHjälpen?"
          />
        }
        text={
          <T
            sv="Kontakta oss så skickar vi direkt en fördelaktig offert."
            en="Contact us and we will send you a competitive quote right away."
          />
        }
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(kursSchema("ehlr-och-eforstahjalpen", BESKRIVNING, sprak))}
      />
    </>
  );
}
