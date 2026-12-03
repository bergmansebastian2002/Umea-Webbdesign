import { KurvaTillKnapp, Mejllank, OffertKnapp, Telefonnummer } from "@/components/Block";
import { Facebook, Instagram, Kuvert, Pil, Plats, Telefon } from "@/components/Ikoner";
import { Bild as Image, T } from "@/components/Sprak";
import { metadataGen } from "@/lib/seo";
import { amnen, foretag } from "@/lib/site";
import type { Tv } from "@/lib/sprak";

import bildJohnny from "@/bilder/johnny-sundin.webp";
import bildPeter from "@/bilder/peter-jonsson.webp";

export const generateMetadata = metadataGen({
  titel: { sv: "Kontakt - be om offert", en: "Contact - request a quote" },
  beskrivning: {
    sv: `Kontakta oss för offert på HLR, första hjälpen och brand. Mejla ${foretag.epost} eller ring ${foretag.telefon}.`,
    en: `Contact us for a quote on training in CPR, first aid and fire safety. Email ${foretag.epost} or call ${foretag.telefonInt}.`,
  },
  sokvag: "/kontakt",
});

// Texter och porträtt enligt kundens underlag 2026-11-19.
const vi = [
  {
    namn: "Johnny Sundin",
    text: {
      sv: "HLR-instruktör och erfaren kommunikatör med gedigen pedagogisk kunskap om hur det digitala formatet ska användas på bästa sätt.",
      en: "CPR instructor and experienced communicator, with solid teaching expertise in how to make the best use of the digital format.",
    },
    bild: bildJohnny,
  },
  {
    namn: "Peter Jonsson",
    text: {
      sv: "Huvudinstruktör som i över 25 år har utbildat ca 30 000 personer i HLR och första hjälpen.",
      en: "Lead instructor who, over more than 25 years, has trained around 30,000 people in CPR and first aid.",
    },
    bild: bildPeter,
  },
];

const arenden: { namn: Tv; amne: Tv }[] = [
  { namn: { sv: "Säkerhetsdag (Halvdag)", en: "Safety Day (half day)" }, amne: amnen.sakerhetsdag },
  { namn: { sv: "eHLR-Event, 2 timmar", en: "eHLR-Event, 2 hours" }, amne: amnen.ehlrEvent },
  { namn: { sv: "eHLR och eFörstaHjälpen", en: "eHLR and eFörstaHjälpen" }, amne: amnen.digitalt },
  { namn: { sv: "Traditionell kurs på plats", en: "Traditional on-site course" }, amne: amnen.kurs },
  { namn: { sv: "eHLR-Familj", en: "eHLR-Familj" }, amne: amnen.familj },
  { namn: { sv: "Instruktörsutbildning", en: "Instructor training" }, amne: amnen.instruktor },
  { namn: { sv: "Köp hjärtstartare", en: "Buy a defibrillator" }, amne: amnen.hjartstartare },
  { namn: { sv: "Något annat", en: "Something else" }, amne: amnen.allmant },
];

export default function Kontakt() {
  return (
    <>
      <section className="monitor-hero border-b border-white/8">
        <div className="mx-auto max-w-7xl px-5 pt-12 pb-16 lg:px-8 lg:pt-20 lg:pb-24">
          <h1 className="intro max-w-4xl text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.98] font-bold">
            <T sv="Berätta vad ni behöver" en="Tell us what you need" />
          </h1>
          <p className="intro mt-6 max-w-2xl text-xl leading-relaxed text-grafit lg:text-[1.375rem]" style={{ ["--i" as string]: 1 }}>
            <T
              sv="Skriv gärna hur många ni är, var ni finns och vilket datum ni önskar. Då kan vi skicka en offert direkt."
              en="Feel free to tell us how many of you there are, where you are located and which date you would like. Then we can send you a quote right away."
            />
          </p>
          <div className="mt-10 max-w-4xl">
            <KurvaTillKnapp direkt knapptext={<T sv="Mejla oss" en="Email us" />} slag={[0.3, 0.75]} />
          </div>

          <h2 className="mt-16 text-3xl leading-tight font-bold lg:text-[2.25rem]">
            <T sv="Kontaktuppgifter" en="Contact details" />
          </h2>
          <div className="mt-7 grid grid-cols-1 border-t border-black/15 md:grid-cols-3">
            <div className="border-b border-black/15 py-7 md:border-b-0 md:pr-8">
              <p className="flex items-center gap-2 text-sm font-semibold text-grafit">
                <Kuvert className="size-5" />
                <T sv="Mejla oss" en="Email us" />
              </p>
              <Mejllank className="mt-2 block text-2xl font-bold break-words hover:text-magenta-mork lg:text-[1.75rem]">
                {foretag.epost}
              </Mejllank>
            </div>
            <div className="border-b border-black/15 py-7 md:border-b-0 md:border-l md:px-8">
              <p className="flex items-center gap-2 text-sm font-semibold text-grafit">
                <Telefon className="size-5" />
                <T sv="Ring oss" en="Call us" />
              </p>
              <a href={foretag.telefonHref} className="siffror mt-2 block text-2xl font-bold hover:text-magenta-mork lg:text-[1.75rem]">
                <Telefonnummer />
              </a>
            </div>
            <div className="py-7 md:border-l md:border-black/15 md:pl-8">
              <p className="flex items-center gap-2 text-sm font-semibold text-grafit">
                <Plats className="size-5" />
                <T sv="Adress" en="Address" />
              </p>
              <address className="mt-2 text-lg not-italic">
                <span className="font-bold">{foretag.juridisktNamn}</span>
                <br />
                {foretag.gata}, {foretag.postnummer} {foretag.ort}
                <T sv="" en=", Sweden" />
                <br />
                <span className="siffror text-grafit">
                  <T sv="Org.nr" en="Company reg. no." /> {foretag.orgnr}
                </span>
              </address>
            </div>
          </div>
        </div>
      </section>

      {/* Vilka är vi? Två personer, två porträtt. */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
          <h2 className="text-[clamp(2.1rem,4.6vw,3.5rem)] leading-[1.02] font-bold" data-in="sida">
            <T sv="Vilka är vi?" en="Who are we?" />
          </h2>
          <ul className="mt-12 grid grid-cols-1 gap-x-16 gap-y-12 md:grid-cols-2">
            {vi.map((p, i) => (
              <li
                key={p.namn}
                className="grid grid-cols-[6.5rem_1fr] items-start gap-6 border-t border-black/10 pt-8 lg:grid-cols-[9rem_1fr] lg:gap-8"
                data-in=""
                style={{ ["--i" as string]: i }}
              >
                <div className="foto relative aspect-square">
                  <Image
                    src={p.bild}
                    alt={{ sv: `Porträtt av ${p.namn}`, en: `Portrait of ${p.namn}` }}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 144px, 104px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-2xl leading-tight font-bold lg:text-[1.75rem]">{p.namn}</h3>
                  <p className="mt-2 text-lg text-grafit">
                    <T {...p.text} />
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-black/10 bg-papper-djup">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-24">
          <div className="lg:col-span-5" data-in="sida">
            <h2 className="text-[clamp(2rem,4vw,3rem)] leading-[1.05] font-bold">
              <T
                sv="Välj ärende, så blir det rätt från början"
                en="Choose a topic so we get it right from the start"
              />
            </h2>
            <p className="mt-5 text-xl text-grafit">
              <T
                sv="Knapparna öppnar ett mejl med rätt ämnesrad och en kort mall att fylla i. Vill ni hellre fylla i ett formulär?"
                en="The buttons open an email with the right subject line and a short template to fill in. Would you rather fill out a form?"
              />
            </p>
            <OffertKnapp className="mt-7" />
          </div>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
            {arenden.map((a, i) => (
              <li key={a.namn.sv} data-in="" style={{ ["--i" as string]: i % 2 }}>
                <Mejllank
                  amne={a.amne}
                  className="grupp flex min-h-16 items-center justify-between gap-4 rounded-xl border border-black/10 bg-white px-5 py-4 font-semibold transition-colors hover:border-magenta"
                >
                  <T {...a.namn} />
                  <Pil className="size-5 shrink-0 text-magenta" />
                </Mejllank>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-black/10 bg-papper">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-14 md:flex-row md:items-center md:justify-between lg:px-8">
          <p className="text-xl">
            <T
              sv="Vi finns i Stockholm, Umeå och Nerja, och utbildar över hela Sverige."
              en="We are based in Stockholm, Umeå and Nerja (Spain), and run courses all over Sweden."
            />
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={foretag.facebook} target="_blank" rel="noopener" className="knapp knapp-sekundar min-h-11 px-5">
              <Facebook className="size-5" />
              Facebook
            </a>
            <a href={foretag.instagram} target="_blank" rel="noopener" className="knapp knapp-sekundar min-h-11 px-5">
              <Instagram className="size-5" />
              Instagram
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
