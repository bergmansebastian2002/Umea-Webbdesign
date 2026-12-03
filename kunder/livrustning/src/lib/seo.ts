import type { Metadata } from "next";

import { altText, bildadress, storlek } from "@/lib/delningsbild";
import { foretag, utbildningar } from "@/lib/site";
import { arSprak, medSprak, type Sprak, type Tv } from "@/lib/sprak";

/** Det varje sida får in från adressen: språkledet (och ev. fler led). */
export type SidParams = { params: Promise<{ sprak: string }> };

/** Språket ur sidans params. Okänt värde ger svenska; layouten svarar ändå 404 på det. */
export async function sprakFran(params: Promise<{ sprak: string }>): Promise<Sprak> {
  const { sprak } = await params;
  return arSprak(sprak) ? sprak : "sv";
}

export type Sidmeta = { titel: Tv; beskrivning: Tv; sokvag: string };

/** Hela adressen till en sida på ett visst språk. */
function adress(sokvag: string, sprak: Sprak) {
  const s = medSprak(sokvag, sprak);
  return `${foretag.url}${s === "/" ? "" : s}`;
}

/**
 * Samma uppbyggnad av metadata på alla sidor: titel, beskrivning, OG, kanonisk
 * URL och hänvisning till sidan på det andra språket (hreflang).
 *
 * De två meta-taggarna `sidtitel-sv` och `sidtitel-en` bär sidans titel på båda
 * språken. Språkknappen läser dem när den byter språk utan omladdning, så att
 * även fliktiteln byts (se components/Sprak.tsx).
 */
export function metadataFor(sprak: Sprak, input: Sidmeta): Metadata {
  const hel = (s: Sprak) => (input.sokvag === "/" ? input.titel[s] : `${input.titel[s]} | ${foretag.namn}`);
  const url = adress(input.sokvag, sprak);
  // Startsidan bär delningsbilden (länkförhandsvisningen), på sidans språk.
  const bilder = input.sokvag === "/" ? [{ url: bildadress[sprak], ...storlek, alt: altText[sprak], type: "image/png" }] : undefined;
  return {
    title: { absolute: hel(sprak) },
    description: input.beskrivning[sprak],
    alternates: {
      canonical: url,
      languages: {
        sv: adress(input.sokvag, "sv"),
        en: adress(input.sokvag, "en"),
        "x-default": adress(input.sokvag, "sv"),
      },
    },
    openGraph: {
      title: hel(sprak),
      description: input.beskrivning[sprak],
      url,
      siteName: foretag.juridisktNamn,
      locale: sprak === "en" ? "en_US" : "sv_SE",
      alternateLocale: sprak === "en" ? "sv_SE" : "en_US",
      type: "website",
      images: bilder,
    },
    twitter: { card: "summary_large_image", title: hel(sprak), description: input.beskrivning[sprak], images: bilder },
    other: { "sidtitel-sv": hel("sv"), "sidtitel-en": hel("en") },
  };
}

/** generateMetadata för en sida med fast titel och beskrivning. */
export function metadataGen(input: Sidmeta) {
  return async ({ params }: SidParams): Promise<Metadata> => metadataFor(await sprakFran(params), input);
}

/** Organisationen, så att Google förstår vem Livrustning är och var de utbildar. */
export function organisationSchema(sprak: Sprak = "sv") {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": `${foretag.url}/#organisation`,
    name: foretag.juridisktNamn,
    alternateName: foretag.namn,
    slogan: sprak === "en" ? "Knowledge for safety's sake" : foretag.slogan,
    url: foretag.url,
    logo: `${foretag.url}/icon.png`,
    email: foretag.epost,
    telephone: "+46707333254",
    taxID: foretag.orgnr,
    address: {
      "@type": "PostalAddress",
      streetAddress: foretag.gata,
      postalCode: foretag.postnummer,
      addressLocality: foretag.ort,
      addressCountry: "SE",
    },
    areaServed: { "@type": "Country", name: sprak === "en" ? "Sweden" : "Sverige" },
    sameAs: [foretag.facebook, foretag.instagram],
    knowsAbout:
      sprak === "en"
        ? ["CPR", "Cardiopulmonary resuscitation", "Defibrillators (AED)", "First aid", "Fire safety training"]
        : ["HLR", "Hjärt-lungräddning", "Hjärtstartare", "Första hjälpen", "Brandutbildning"],
  };
}

/** En utbildning som schema.org Course, kopplad till organisationen. Kurserna hålls på svenska. */
export function kursSchema(slug: string, beskrivning: Tv, sprak: Sprak = "sv") {
  const u = utbildningar.find((x) => x.slug === slug);
  if (!u) throw new Error(`Okänd utbildning: ${slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: u.namn[sprak],
    description: beskrivning[sprak],
    url: adress(u.href, sprak),
    inLanguage: "sv",
    provider: { "@id": `${foretag.url}/#organisation` },
  };
}

/** JSON-LD som script-innehåll, med < escapat så att </script> inte kan bryta ut. */
export function jsonLd(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
