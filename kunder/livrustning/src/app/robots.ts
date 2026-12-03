import type { MetadataRoute } from "next";

import { foretag, indexera } from "@/lib/site";

/**
 * Snajps läsare: den som läser in sajten till kunskapsbasen bakom chatten
 * (chattknappen nere till höger, se `components/Chattwidget.tsx`). Namnet är
 * det läsaren själv letar efter i robots.txt (`ROBOTS_AGENT` i Snajps
 * `snajp-support/app/kb_skanning.py`). Byter Snajp namn på den måste raden
 * här följa med, annars läser den ingenting.
 */
const SNAJPS_LASARE = "snajp-pilot-kb";

/**
 * Förhandsversionen (innan kunden godkänt och domänen flyttats) ska inte
 * indexeras: sökmotorerna hålls ute. Snajps läsare släpps ändå in, eftersom
 * chatten annars inte kan lära sig vad som står på sajten. Den följer
 * robots.txt och läste noll sidor så länge allt var stängt (2026-12-01).
 *
 * Regeln för läsaren står FÖRST och med eget namn: en robot följer den grupp
 * som nämner den, och bara om ingen gör det gäller stjärnan.
 *
 * Läsaren hålls borta från den engelska sajten (/en): där står samma sak en
 * gång till på engelska, och chattens kunskapsbas ska bara ha den svenska.
 */
export default function robots(): MetadataRoute.Robots {
  const lasaren = { userAgent: SNAJPS_LASARE, allow: "/", disallow: "/en" };
  if (!indexera) {
    return {
      rules: [lasaren, { userAgent: "*", disallow: "/" }],
    };
  }
  return {
    rules: [lasaren, { userAgent: "*", allow: "/" }],
    sitemap: `${foretag.url}/sitemap.xml`,
  };
}
