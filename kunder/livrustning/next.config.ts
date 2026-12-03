import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Helt statisk sajt. Alla bilder ligger lokalt i src/bilder.
  images: {
    formats: ["image/avif", "image/webp"],
    // 85 i stället för 75: fotona visas stort och ska vara skarpa.
    qualities: [85],
  },
  async redirects() {
    // Adresser från gamla Wix-sajten, så att gamla länkar och sökträffar fungerar.
    return [
      { source: "/hjartsakerzon", destination: "/hjartsaker-zon", permanent: true },
      { source: "/intigritetspolicy", destination: "/integritetspolicy", permanent: true },
      { source: "/kopia-pa-integritetspolicy", destination: "/kontakt", permanent: true },
      { source: "/kurser", destination: "/utbildningar", permanent: true },
      // Svenskan har inget språkled i adressen: /sv/kontakt ska vara /kontakt.
      { source: "/sv", destination: "/", permanent: true },
      { source: "/sv/:resten*", destination: "/:resten*", permanent: true },
    ];
  },
  async rewrites() {
    // Sidorna ligger under app/[sprak]. Svenska adresser saknar språkled (/kontakt)
    // och visas från /sv/kontakt; engelska har /en först och går rakt igenom.
    // Riktiga filer (robots.txt, sitemap.xml, ikoner, _next) prövas före de här reglerna.
    return [
      { source: "/", destination: "/sv" },
      { source: "/:forsta((?!(?:en|sv|_next)(?:/|$))[^/]+)/:resten*", destination: "/sv/:forsta/:resten*" },
    ];
  },
};

export default nextConfig;
