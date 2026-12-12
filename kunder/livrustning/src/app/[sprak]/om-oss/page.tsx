import { Avslut, PilLank, Sidrubrik } from "@/components/Block";
import { Bild as Image, T } from "@/components/Sprak";
import { metadataGen } from "@/lib/seo";
import type { Tv } from "@/lib/sprak";

import bildInstruktor from "@/bilder/instruktorsutbildning-utan-logga.webp";

export const generateMetadata = metadataGen({
  titel: {
    sv: "Om oss - över 25 år av livräddande utbildning",
    en: "About us - over 25 years of life-saving training",
  },
  beskrivning: {
    sv: "Med över 25 års samlad erfarenhet av HLR och första hjälpen gör vi livräddning enkel, engagerande och tillgänglig för alla.",
    en: "With over 25 years of combined experience in CPR and first aid, we make saving lives simple, engaging and accessible to everyone.",
  },
  sokvag: "/om-oss",
});

// Enligt kundens underlag 2026-11-19.
const varfor: { rubrik: Tv; text: Tv }[] = [
  {
    rubrik: { sv: "Anpassat efter er", en: "Tailored to you" },
    text: {
      sv: "Flexibla upplägg för hela arbetsplatsen – från stora personalevent till mindre grupper.",
      en: "Flexible formats for the whole workplace, from large staff events to smaller groups.",
    },
  },
  {
    rubrik: { sv: "Alltid färska kunskaper", en: "Skills that stay fresh" },
    text: {
      sv: "Våra smarta lösningar gör det enkelt att träna regelbundet så att tryggheten hålls vid liv.",
      en: "Our smart solutions make it easy to practice regularly, so your confidence stays strong.",
    },
  },
  {
    rubrik: { sv: "Certifierat och säkert", en: "Certified and safe" },
    text: {
      sv: "Allt kursinnehåll följer gällande lagstiftning och Svenska HLR-rådets riktlinjer.",
      en: "All course content follows current legislation and the guidelines of the Swedish Resuscitation Council.",
    },
  },
  {
    rubrik: { sv: "Komplett helhetsleverantör", en: "A complete one-stop provider" },
    text: {
      sv: "Vi erbjuder utbildning i HLR, första hjälpen och brand, samt hjärtstartare. Ni får allt via en enda kontaktperson.",
      en: "We offer training in CPR, first aid and fire safety, as well as defibrillators. You get everything through a single point of contact.",
    },
  },
];

const fakta: { etikett: Tv; varde: Tv }[] = [
  { etikett: { sv: "Samlad erfarenhet", en: "Combined experience" }, varde: { sv: "Över 25 år", en: "Over 25 years" } },
  { etikett: { sv: "Utbildade per år", en: "People trained per year" }, varde: { sv: "Cirka 2 000", en: "About 2,000" } },
  { etikett: { sv: "Bas", en: "Based in" }, varde: { sv: "Stockholm, Umeå och Nerja", en: "Stockholm, Umeå and Nerja (Spain)" } },
  { etikett: { sv: "Utbildar", en: "Courses held" }, varde: { sv: "Över hela Sverige", en: "All over Sweden" } },
  { etikett: { sv: "Riktlinjer", en: "Guidelines" }, varde: { sv: "Svenska HLR-rådets", en: "Swedish Resuscitation Council" } },
  { etikett: { sv: "Nöjdhet", en: "Satisfaction" }, varde: { sv: "100 % nöjdhetsgaranti", en: "100% satisfaction guarantee" } },
];

export default function OmOss() {
  return (
    <>
      <Sidrubrik
        rubrik={<T sv="Trygghet där ni lever och arbetar" en="Safety where you live and work" />}
        ingress={
          <T
            sv="Det är vårt mål. Kunskaperna ni får av oss ger er modet och förmågan att rädda liv, var ni än befinner er."
            en="That is our goal. The skills you gain from us give you the courage and the ability to save lives, wherever you are."
          />
        }
      />

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-28">
          <div className="space-y-5 text-xl leading-relaxed text-grafit lg:col-span-5" data-in="sida">
            <h2 className="pb-2 text-[clamp(2.1rem,4.6vw,3.5rem)] leading-[1.02] font-bold text-black">
              <T sv="Över 25 år av livräddande utbildning" en="Over 25 years of life-saving training" />
            </h2>
            <p>
              <T
                sv="Med över 25 års samlad erfarenhet av HLR och första hjälpen gör vi livräddning enkel, engagerande och tillgänglig för alla."
                en="With over 25 years of combined experience in CPR and first aid, we make saving lives simple, engaging and accessible to everyone."
              />
            </p>
            <p>
              <T sv="Vi arbetar för att alla ska kunna säga:" en="Our aim is for everyone to be able to say:" />
            </p>
            <blockquote className="text-[1.75rem] leading-tight font-bold tracking-[-0.025em] text-black lg:text-[2rem]">
              <T
                sv="”Vi är alla varandras livförsäkring, på jobbet och hemma.”"
                en="“We are all each other's life insurance, at work and at home.”"
              />
            </blockquote>
            <p className="pt-4">
              <PilLank href="/utbildningar">
                <T sv="Se våra utbildningar" en="See our courses" />
              </PilLank>
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="foto relative aspect-[1408/768]" data-in="bild">
              <Image
                src={bildInstruktor}
                alt={{
                  sv: "Instruktör visar hjärtkompressioner på en övningsdocka under en instruktörsutbildning",
                  en: "An instructor demonstrates chest compressions on a manikin during an instructor training course",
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

      {/* Varför välja oss: fyra skäl, med kundens egna ord. */}
      <section className="border-t border-black/10 bg-papper-djup">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-28">
          <div className="lg:col-span-4" data-in="sida">
            <h2 className="text-[clamp(2.1rem,4.6vw,3.5rem)] leading-[1.02] font-bold">
              <T sv="Varför välja oss?" en="Why choose us?" />
            </h2>
          </div>
          <ul className="grid grid-cols-1 gap-x-12 sm:grid-cols-2 lg:col-span-8">
            {varfor.map((v, i) => (
              <li key={v.rubrik.sv} className="border-t border-black/15 py-7" data-in="" style={{ ["--i" as string]: i }}>
                <h3 className="text-2xl font-bold lg:text-[1.75rem]">
                  <T {...v.rubrik} />
                </h3>
                <p className="mt-2 text-lg text-grafit">
                  <T {...v.text} />
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-monitor text-monitor-text">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          <h2 className="sr-only">
            <T sv="Nice To Be Alive i korthet" en="Nice To Be Alive at a glance" />
          </h2>
          <dl className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {fakta.map((f, i) => (
              <div key={f.etikett.sv} className="border-t border-white/15 py-6" data-in="" style={{ ["--i" as string]: i % 3 }}>
                <dt className="text-sm text-monitor-dampad">
                  <T {...f.etikett} />
                </dt>
                <dd className="mt-1 text-2xl font-bold lg:text-3xl">
                  <T {...f.varde} />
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
