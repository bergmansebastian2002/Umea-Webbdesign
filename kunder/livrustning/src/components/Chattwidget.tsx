import Script from "next/script";

import { foretag } from "@/lib/site";

/**
 * Snajps chattwidget: den lilla chattknappen nere till höger på varje sida.
 *
 * Ligger i rotlayouten, så den finns på alla sidor och följer med mellan dem
 * utan att laddas om. Skriptet hämtas först när sidan är färdigladdad
 * (`lazyOnload`) och ritar bara en knapp; själva chatten laddas när besökaren
 * pekar på eller öppnar den. Knapp och panel ligger i en egen Shadow DOM hos
 * Snajp, så sajtens CSS och widgetens rör inte varandra.
 *
 * Styrs av två miljövariabler i Vercel:
 *
 * - `NEXT_PUBLIC_SNAJP_WIDGET_NYCKEL`: Livrustnings publika widgetnyckel
 *   (`pk_livrustning_…`). Ingen hemlighet: den pekar bara ut vilken chatt som
 *   ska visas, och Snajp släpper bara in den på Livrustnings egna domäner.
 *   Utan variabeln renderas ingenting, så den är också strömbrytaren.
 * - `NEXT_PUBLIC_SNAJP_WIDGET_URL`: varifrån widgeten hämtas. Standard är
 *   Snajps produktion; en förhandsversion pekar på Snajps utvecklingsmiljö.
 *
 * Färgen i `data-farg` är sajtens magenta (--color-magenta), så att knappen
 * har rätt färg från första stund, innan Snajps inställningar hunnit hämtas.
 * Kontaktuppgifterna är reserven: går chatten inte att öppna visar widgeten
 * mejl, telefon och en länk till Kontakt i stället för en tom ruta, också när
 * Snajp inte går att nå alls.
 */
const NYCKEL = process.env.NEXT_PUBLIC_SNAJP_WIDGET_NYCKEL?.trim();
const BAS = (process.env.NEXT_PUBLIC_SNAJP_WIDGET_URL?.trim() || "https://www.snajp.se").replace(/\/+$/, "");

/**
 * Sant när widgeten visas. Sidfoten läser den och ger sin sista rad luft
 * nedtill, så att chattknappen inte lägger sig över den när man scrollat
 * längst ned.
 */
export const chattwidgetAktiv = Boolean(NYCKEL);

export default function Chattwidget() {
  if (!NYCKEL) return null;
  return (
    <Script
      id="snajp-chattwidget"
      src={`${BAS}/widget.js`}
      data-nyckel={NYCKEL}
      data-farg="#e30646"
      data-textfarg="#ffffff"
      data-epost={foretag.epost}
      data-telefon={foretag.telefon}
      data-kontaktsida="/kontakt"
      strategy="lazyOnload"
    />
  );
}
