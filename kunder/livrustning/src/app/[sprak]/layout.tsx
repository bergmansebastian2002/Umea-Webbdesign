import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import "../globals.css";
import Chattwidget from "@/components/Chattwidget";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MjukScroll from "@/components/MjukScroll";
import Rorelse from "@/components/Rorelse";
import { SprakSynk } from "@/components/Sprak";
import { fontKlasser } from "@/lib/fonts";
import { jsonLd, organisationSchema, sprakFran, type SidParams } from "@/lib/seo";
import { foretag, indexera } from "@/lib/site";
import { arSprak, SPRAK } from "@/lib/sprak";

/** Båda språken byggs i förväg: /sv/… (visas som /…) och /en/…. */
export function generateStaticParams() {
  return SPRAK.map((sprak) => ({ sprak }));
}

export async function generateMetadata({ params }: SidParams): Promise<Metadata> {
  const en = (await sprakFran(params)) === "en";
  return {
    metadataBase: new URL(foretag.url),
    title: {
      default: en
        ? "Nice To Be Alive - Training in CPR, first aid and fire safety"
        : "Nice To Be Alive - Utbildning i HLR, första hjälpen och brand",
      template: "%s | Nice To Be Alive",
    },
    description: en
      ? "We train your whole staff in CPR, first aid and fire safety, at your workplace, in 2 or 4 hours."
      : "Vi utbildar hela personalen i HLR, första hjälpen och brand, hos er och på 2 eller 4 timmar.",
    robots: indexera ? undefined : { index: false, follow: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#141116",
};

export default async function RootLayout({ children, params }: { children: ReactNode } & SidParams) {
  const { sprak } = await params;
  if (!arSprak(sprak)) notFound();
  return (
    <html lang={sprak === "en" ? "en" : "sv-SE"} className={fontKlasser} suppressHydrationWarning>
      <head>
        {/* Märker att JS finns, så att EKG-kurvan får ritas fram i stället för att visas färdig. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-screen">
        <Header />
        <main id="innehall" className="overflow-x-clip">{children}</main>
        <Footer />
        <Rorelse />
        <MjukScroll />
        <SprakSynk />
        <Chattwidget />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(organisationSchema(sprak))} />
      </body>
    </html>
  );
}
