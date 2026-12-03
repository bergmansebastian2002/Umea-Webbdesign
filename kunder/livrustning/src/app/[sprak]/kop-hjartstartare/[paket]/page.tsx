import { notFound } from "next/navigation";

import { Avslut, KontaktKnapp, Sidrubrik } from "@/components/Block";
import { Bock, Pil } from "@/components/Ikoner";
import { Bild as Image, Lank as Link, T } from "@/components/Sprak";
import { paket } from "@/lib/hjartstartare";
import { metadataFor } from "@/lib/seo";
import { amnen } from "@/lib/site";
import { arSprak } from "@/lib/sprak";

type Props = { params: Promise<{ sprak: string; paket: string }> };

export const dynamicParams = false;

/** Paketen byggs för varje språk; språkledet kommer från layoutens generateStaticParams. */
export function generateStaticParams() {
  return paket.map((p) => ({ paket: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { sprak, paket: slug } = await params;
  const p = paket.find((x) => x.slug === slug);
  if (!p) return {};
  return metadataFor(arSprak(sprak) ? sprak : "sv", {
    titel: {
      sv: `${p.namn.sv} - hjärtstartare med skylt, tillbehör och utbildning`,
      en: `${p.namn.en} - defibrillator with sign, accessories and training`,
    },
    beskrivning: {
      sv: `${p.namn.sv}: ${p.ingress.sv} Primedic Y eller Primedic MyPAD.`,
      en: `${p.namn.en}. ${p.ingress.en} Primedic Y or Primedic MyPAD.`,
    },
    sokvag: `/kop-hjartstartare/${p.slug}`,
  });
}

export default async function Paketsida({ params }: Props) {
  const { paket: slug } = await params;
  const p = paket.find((x) => x.slug === slug);
  if (!p) notFound();
  const andra = paket.filter((x) => x.slug !== p.slug);

  return (
    <>
      <Sidrubrik
        sokvag={[
          { namn: { sv: "Köp hjärtstartare", en: "Buy a defibrillator" }, href: "/kop-hjartstartare" },
          { namn: p.kortnamn, href: `/kop-hjartstartare/${p.slug}` },
        ]}
        rubrik={<T {...p.namn} />}
        ingress={<T {...p.ingress} />}
      >
        <div className="mt-9">
          <KontaktKnapp
            amne={{
              sv: `${amnen.hjartstartare.sv} (${p.namn.sv})`,
              en: `${amnen.hjartstartare.en} (${p.namn.en})`,
            }}
          >
            <T sv="Fråga oss eller be om offert" en="Ask us or request a quote" />
          </KontaktKnapp>
        </div>
      </Sidrubrik>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-28">
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(2.1rem,4.6vw,3.5rem)] leading-[1.02] font-bold" data-in="sida">
              <T sv="Det här ingår" en="What is included" />
            </h2>
            <ul className="mt-8 border-b border-black/10">
              {p.ingar.map((rad, i) => (
                <li
                  key={rad.rubrik.sv}
                  className="flex gap-4 border-t border-black/10 py-5"
                  data-in=""
                  style={{ ["--i" as string]: Math.min(i, 5) }}
                >
                  <Bock className="mt-1 size-5 shrink-0 text-grafit" />
                  <div>
                    <h3 className="text-xl font-bold">
                      <T {...rad.rubrik} />
                    </h3>
                    {rad.text && (
                      <p className="mt-1 text-lg text-grafit">
                        <T {...rad.text} />
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="grid gap-4 lg:sticky lg:top-28">
              {p.bilder.map((b, i) => (
                <div
                  key={b.alt.sv}
                  className={`foto relative ${i === 0 ? "aspect-square" : "aspect-[3/2]"}`}
                  data-in="bild"
                  style={{ ["--i" as string]: i * 2 }}
                >
                  <Image
                    src={b.src}
                    alt={b.alt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 480px, 100vw"
                    className={`object-cover ${i > 0 ? "object-[50%_42%]" : ""}`}
                    style={b.fokus ? { objectPosition: b.fokus } : undefined}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Utbildningen som följer med paketet. */}
      <section className="bg-monitor text-monitor-text">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-24">
          <div className="lg:col-span-5" data-in="sida">
            <h2 className="text-[clamp(2.1rem,4.6vw,3.5rem)] leading-[1.02] font-bold">
              <T sv="Utbildning ingår:" en="Training included:" /> {p.utbildning.namn}
            </h2>
          </div>
          <div className="lg:col-span-7" data-in="sida" style={{ ["--i" as string]: 1 }}>
            <p className="siffror text-2xl font-bold text-magenta-ljus">
              <T {...p.utbildning.licens} />
            </p>
            <p className="mt-4 text-xl leading-relaxed text-monitor-dampad">
              <T {...p.utbildning.text} />
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-black/10 bg-papper">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          <h2 className="text-3xl leading-tight font-bold lg:text-[2.25rem]" data-in="sida">
            <T sv="Fler hjärtstartarpaket" en="More defibrillator packages" />
          </h2>
          <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
            {andra.map((a, i) => (
              <li key={a.slug} data-in="" style={{ ["--i" as string]: i }}>
                <Link
                  href={`/kop-hjartstartare/${a.slug}`}
                  className="grupp flex h-full items-start justify-between gap-5 rounded-2xl border border-black/10 bg-white px-6 py-5 transition-colors hover:border-black/25"
                >
                  <span>
                    <span className="block text-lg font-semibold">
                      <T {...a.namn} />
                    </span>
                    <span className="mt-1 block text-grafit">
                      <T {...a.ingress} />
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
        rubrik={<T sv="Frågor eller offertförfrågan?" en="Questions, or would you like a quote?" />}
        text={
          <T
            sv="Välkommen att kontakta oss så hjälper vi dig direkt."
            en="Feel free to contact us, and we will help you right away."
          />
        }
      />
    </>
  );
}
