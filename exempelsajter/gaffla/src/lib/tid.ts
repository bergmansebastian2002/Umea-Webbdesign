// Rena tidsfunktioner, fungerar både på servern och i webbläsaren.
// Kroken useNu() ligger i useNu.ts.
import { oppettider } from "./data";

export type Nu = { dag: number; minut: number };

const VECKODAGAR = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** Aktuell veckodag (0 = måndag) och minut efter midnatt i svensk tid. */
export function lasNu(ms: number): Nu {
  const delar = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Stockholm",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date(ms));
  const hamta = (typ: string) => delar.find((d) => d.type === typ)?.value ?? "";
  return {
    dag: Math.max(0, VECKODAGAR.indexOf(hamta("weekday"))),
    minut: Number(hamta("hour")) * 60 + Number(hamta("minute")),
  };
}

export function klockslag(minut: number) {
  const h = Math.floor(minut / 60);
  const m = minut % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export function oppetStatus(nu: Nu) {
  const idag = oppettider[nu.dag];
  if (nu.minut < idag.oppnar) return { oppet: false, text: `Öppnar ${klockslag(idag.oppnar)} idag` };
  if (nu.minut < idag.stanger) return { oppet: true, text: `Öppet nu till ${klockslag(idag.stanger)}` };
  const imorgon = oppettider[(nu.dag + 1) % 7];
  return { oppet: false, text: `Stängt, öppnar ${klockslag(imorgon.oppnar)} imorgon` };
}
