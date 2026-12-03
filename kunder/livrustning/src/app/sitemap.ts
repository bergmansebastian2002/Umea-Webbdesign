import type { MetadataRoute } from "next";

import { paket } from "@/lib/hjartstartare";
import { foretag, utbildningar } from "@/lib/site";
import { medSprak, SPRAK, type Sprak } from "@/lib/sprak";

function adress(sokvag: string, sprak: Sprak) {
  const s = medSprak(sokvag, sprak);
  return `${foretag.url}${s === "/" ? "" : s}`;
}

/** Varje sida finns på svenska (utan språkled) och engelska (/en), med hänvisning till varandra. */
export default function sitemap(): MetadataRoute.Sitemap {
  const sidor = [
    "/",
    "/utbildningar",
    ...utbildningar.map((u) => u.href),
    "/kop-hjartstartare",
    ...paket.map((p) => `/kop-hjartstartare/${p.slug}`),
    "/offert",
    "/sa-gar-det-till",
    "/hjartsaker-zon",
    "/om-oss",
    "/kontakt",
    "/integritetspolicy",
    "/kvalitetspolicy",
    "/miljopolicy",
  ];
  return sidor.flatMap((s) =>
    SPRAK.map((sprak) => ({
      url: adress(s, sprak),
      changeFrequency: "monthly" as const,
      priority: s === "/" ? 1 : s.startsWith("/utbildningar") || s.startsWith("/kop-hjartstartare") ? 0.9 : 0.6,
      alternates: { languages: { sv: adress(s, "sv"), en: adress(s, "en") } },
    })),
  );
}
