/**
 * Sajtens två språk. Svenskan ligger på de vanliga adresserna (/utbildningar),
 * engelskan under /en (/en/utbildningar). Internt heter svenskans led /sv; en
 * omskrivning i next.config.ts gör att det aldrig syns i adressfältet.
 */
export const SPRAK = ["sv", "en"] as const;
export type Sprak = (typeof SPRAK)[number];

/** En text på båda språken. */
export type Tv = { sv: string; en: string };

export function arSprak(s: string | undefined): s is Sprak {
  return s === "sv" || s === "en";
}

/**
 * Delar en adress i språk och sökväg utan språkled: "/en/om-oss" blir
 * engelska + "/om-oss". En förbyggd svensk sida heter "/sv/om-oss" på servern
 * men "/om-oss" i webbläsaren; båda ger svenska + "/om-oss", så att servern
 * och webbläsaren alltid ritar samma sak.
 */
export function delaSokvag(sokvag: string | null): { sprak: Sprak; bas: string } {
  const delar = (sokvag ?? "/").split("/");
  const forsta = delar[1];
  if (!arSprak(forsta)) return { sprak: "sv", bas: sokvag || "/" };
  const bas = `/${delar.slice(2).join("/")}`;
  return { sprak: forsta, bas };
}

/** Lägger /en framför en intern adress när språket är engelska. Annat lämnas orört. */
export function medSprak(href: string, sprak: Sprak): string {
  if (sprak === "sv" || !href.startsWith("/") || href.startsWith("//")) return href;
  return href === "/" ? "/en" : `/en${href}`;
}
