"use client";

import Image, { type ImageProps } from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, type ComponentProps, type ReactNode } from "react";

import { delaSokvag, medSprak, type Sprak, type Tv } from "@/lib/sprak";

/**
 * Språket styrs helt av adressen: /en/… är engelska, allt annat svenska.
 * Varje text på sajten finns på båda språken och väljs här i webbläsaren. När
 * besökaren trycker på språkknappen byts bara adressen (se Sprakknapp), och
 * alla texter byts då på stället i samma ögonblick: sidan laddas inte om,
 * ingenting hämtas, och man står kvar där man var på sidan.
 */
export function useSprak(): { sprak: Sprak; bas: string } {
  return delaSokvag(usePathname());
}

/** Väljer rätt språk: t("Hej", "Hello") eller t({ sv: "Hej", en: "Hello" }). */
export function useT() {
  const { sprak } = useSprak();
  return useCallback(
    (sv: string | Tv, en?: string) => (typeof sv === "string" ? (sprak === "en" ? (en ?? sv) : sv) : sv[sprak]),
    [sprak],
  );
}

/** En text på båda språken: <T sv="Hej" en="Hello" />. Går att använda i serverkomponenter. */
export function T({ sv, en }: { sv: ReactNode; en: ReactNode }) {
  const { sprak } = useSprak();
  return sprak === "en" ? en : sv;
}

/** Intern länk som håller kvar besökaren på valt språk. */
export function Lank({ href, ...rest }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const { sprak } = useSprak();
  return <Link href={medSprak(href, sprak)} {...rest} />;
}

/** next/image med alt-text på båda språken. */
export function Bild({ alt, ...rest }: Omit<ImageProps, "alt"> & { alt: Tv | string }) {
  const { sprak } = useSprak();
  return <Image alt={typeof alt === "string" ? alt : alt[sprak]} {...rest} />;
}

/**
 * Håller <html lang> och fliktiteln i takt med språket. Servern sätter rätt
 * värden från början; det här behövs när språket byts utan omladdning.
 *
 * Fliktiteln bevakas: Next skriver själv i <title> (bland annat en stund efter
 * att sidan laddats), och utan bevakningen kunde titeln hoppa tillbaka till
 * det gamla språket om man bytte språk direkt när sidan öppnats. Rätt titel
 * står alltid i sidans två meta-taggar (se metadataFor i lib/seo).
 */
export function SprakSynk() {
  const { sprak } = useSprak();
  useEffect(() => {
    document.documentElement.lang = sprak === "en" ? "en" : "sv-SE";
    const ratta = () => {
      const titel = document.querySelector<HTMLMetaElement>(`meta[name="sidtitel-${sprak}"]`)?.content;
      if (titel && document.title !== titel) document.title = titel;
    };
    ratta();
    const vakt = new MutationObserver(ratta);
    vakt.observe(document.head, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["content"] });
    return () => vakt.disconnect();
  }, [sprak]);
  return null;
}

/**
 * Språkknappen i sidhuvudet: en liten textknapp som visar språket man byter
 * TILL ("EN" på svenska sidor, "SV" på engelska), som på snajp.se.
 *
 * Knappen byter adressen med history.replaceState, som Next följer med i:
 * usePathname ger då den nya adressen och alla texter ritas om på det nya
 * språket utan att något hämtas från servern. Fliktiteln byts för hand, från
 * de två meta-taggar som varje sida bär med sig (se metadataFor i lib/seo).
 */
export function Sprakknapp({ className = "" }: { className?: string }) {
  const { sprak, bas } = useSprak();
  const till: Sprak = sprak === "en" ? "sv" : "en";

  function byt() {
    const adress = medSprak(bas, till) + window.location.search + window.location.hash;
    window.history.replaceState(null, "", adress);
    const titel = document.querySelector<HTMLMetaElement>(`meta[name="sidtitel-${till}"]`)?.content;
    if (titel) document.title = titel;
    // Skyddsnät: trycker man precis medan sidan håller på att bli klickbar hinner
    // Next ännu inte lyssna på adressbytet, och texterna står kvar på det gamla
    // språket. SprakSynk sätter <html lang> när bytet gått igenom; har det inte
    // hänt efter en stund laddas sidan i stället om på rätt adress.
    // (Har besökaren hunnit byta tillbaka står en annan adress i fältet, och då görs inget.)
    window.setTimeout(() => {
      const kvar = window.location.pathname + window.location.search + window.location.hash === adress;
      if (kvar && !document.documentElement.lang.startsWith(till)) window.location.replace(adress);
    }, 600);
  }

  return (
    <button
      type="button"
      onClick={byt}
      lang={till}
      className={`min-h-11 rounded-full px-3 text-sm font-medium text-monitor-text transition-colors hover:text-white/70 ${className}`}
    >
      {till === "en" ? "EN" : "SV"}
      <span className="sr-only">{till === "en" ? " – switch to English" : " – byt till svenska"}</span>
    </button>
  );
}
