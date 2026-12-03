"use client";

import { useSearchParams } from "next/navigation";
import { useId, useRef, useState, type FormEvent } from "react";

import { Telefonnummer } from "@/components/Block";
import { Bock, Pil } from "@/components/Ikoner";
import { useT } from "@/components/Sprak";
import { foretag, offertamnen } from "@/lib/site";
import type { Tv } from "@/lib/sprak";

type Falt = "foretag" | "namn" | "anstallda" | "telefon" | "epost";

const FALT: { id: Falt; etikett: Tv; typ: string; auto: string; lage?: "numeric" | "tel" | "email"; platshallare: Tv }[] = [
  {
    id: "foretag",
    etikett: { sv: "Företagsnamn", en: "Company name" },
    typ: "text",
    auto: "organization",
    platshallare: { sv: "Företaget AB", en: "Company Inc." },
  },
  {
    id: "namn",
    etikett: { sv: "Namn", en: "Name" },
    typ: "text",
    auto: "name",
    platshallare: { sv: "För- och efternamn", en: "First and last name" },
  },
  {
    id: "anstallda",
    etikett: { sv: "Antal anställda", en: "Number of employees" },
    typ: "text",
    auto: "off",
    lage: "numeric",
    platshallare: { sv: "T.ex. 45", en: "E.g. 45" },
  },
  {
    id: "telefon",
    etikett: { sv: "Telefon", en: "Phone" },
    typ: "tel",
    auto: "tel",
    lage: "tel",
    platshallare: { sv: "070-123 45 67", en: "+1 555 123 4567" },
  },
  {
    id: "epost",
    etikett: { sv: "Mejl", en: "Email" },
    typ: "email",
    auto: "email",
    lage: "email",
    platshallare: { sv: "namn@foretaget.se", en: "name@company.com" },
  },
];

const TOMT: Record<Falt, string> = { foretag: "", namn: "", anstallda: "", telefon: "", epost: "" };

const FELTEXT: Record<Falt, Tv> = {
  foretag: { sv: "Skriv företagets namn.", en: "Please enter your company's name." },
  namn: { sv: "Skriv ditt namn.", en: "Please enter your name." },
  anstallda: {
    sv: "Skriv ungefär hur många ni är, med siffror.",
    en: "Please enter roughly how many employees you have, using numbers.",
  },
  telefon: { sv: "Skriv ett telefonnummer vi kan nå dig på.", en: "Please enter a phone number where we can reach you." },
  epost: {
    sv: "Skriv en mejladress, till exempel namn@foretaget.se.",
    en: "Please enter an email address, for example name@company.com.",
  },
};

/** Vilka fält som är fel. Själva feltexten väljs vid visning, så att den följer språket. */
function kontrollera(v: Record<Falt, string>) {
  const fel: Partial<Record<Falt, true>> = {};
  if (!v.foretag.trim()) fel.foretag = true;
  if (!v.namn.trim()) fel.namn = true;
  if (!/\d/.test(v.anstallda)) fel.anstallda = true;
  if (v.telefon.replace(/\D/g, "").length < 7) fel.telefon = true;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.epost.trim())) fel.epost = true;
  return fel;
}

/**
 * Offertformuläret. Sajten är helt statisk och har ingen server som kan skicka
 * mejl, så formuläret öppnar besökarens mejlprogram med förfrågan färdigskriven
 * till info@. Byts mot ett riktigt utskick när en mejltjänst finns kopplad.
 */
export default function OffertFormular() {
  const t = useT();
  // Adressen bär en nyckel (?galler=ehlr-event) som visas på besökarens språk.
  // Annan text, t.ex. från en äldre länk, visas som den står.
  const nyckel = useSearchParams().get("galler")?.slice(0, 120) ?? "";
  const galler = nyckel in offertamnen ? t(offertamnen[nyckel as keyof typeof offertamnen]) : nyckel;
  const [varden, setVarden] = useState(TOMT);
  const [fel, setFel] = useState<Partial<Record<Falt, true>>>({});
  const [skickat, setSkickat] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const uid = useId();

  const offertord = t("Offertförfrågan", "Quote request");
  const amne = galler ? `${offertord} - ${galler}` : offertord;
  const brodtext = [
    t("Hej!", "Hi,"),
    "",
    galler
      ? `${t("Vi vill ha en offert på:", "We would like a quote for:")} ${galler}`
      : t("Vi vill ha en offert.", "We would like a quote."),
    "",
    ...FALT.map((f) => `${t(f.etikett)}: ${varden[f.id].trim()}`),
    "",
    t("Med vänliga hälsningar", "Best regards,"),
    varden.namn.trim(),
  ].join("\n");
  const lank = `mailto:${foretag.epost}?subject=${encodeURIComponent(amne)}&body=${encodeURIComponent(brodtext)}`;

  function skicka(e: FormEvent) {
    e.preventDefault();
    const nyaFel = kontrollera(varden);
    setFel(nyaFel);
    const forsta = FALT.find((f) => nyaFel[f.id]);
    if (forsta) {
      form.current?.querySelector<HTMLInputElement>(`[name="${forsta.id}"]`)?.focus();
      return;
    }
    window.location.href = lank;
    setSkickat(true);
  }

  if (skickat) {
    return (
      <div className="pa-ljus rounded-2xl border border-black/10 bg-white p-6 text-black lg:p-10" role="status">
        <span className="flex size-12 items-center justify-center rounded-full bg-black text-papper">
          <Bock className="size-6" />
        </span>
        <h2 className="mt-6 text-3xl leading-tight font-bold">
          {t("Nästan klart,", "Almost done,")} {varden.namn.trim().split(" ")[0]}
        </h2>
        <p className="mt-4 text-lg text-grafit">
          {t(
            "Ditt mejlprogram har öppnats med förfrågan färdigskriven. Tryck på skicka där, så återkommer vi med en offert.",
            "Your email app has opened with the request already written. Press send there, and we will get back to you with a quote.",
          )}
        </p>
        <p className="mt-4 text-lg text-grafit">
          {t("Öppnades inget mejl?", "No email opened?")}{" "}
          <a href={lank} className="textlank">
            {t("Försök igen", "Try again")}
          </a>
          {t(", mejla", ", email")}{" "}
          <a href={`mailto:${foretag.epost}`} className="textlank">
            {foretag.epost}
          </a>{" "}
          {t("eller ring", "or call")}{" "}
          <a href={foretag.telefonHref} className="textlank siffror whitespace-nowrap">
            <Telefonnummer />
          </a>
          .
        </p>
        <button type="button" className="knapp knapp-sekundar mt-8" onClick={() => setSkickat(false)}>
          {t("Ändra uppgifterna", "Edit your details")}
        </button>
      </div>
    );
  }

  return (
    <form
      ref={form}
      onSubmit={skicka}
      noValidate
      // Reserv om skriptet inte hunnit laddas: webbläsaren öppnar själv ett mejl
      // med fälten, i stället för att lägga uppgifterna i adressfältet.
      action={`mailto:${foretag.epost}?subject=${encodeURIComponent(amne)}`}
      method="post"
      encType="text/plain"
      className="pa-ljus rounded-2xl border border-black/10 bg-white p-6 text-black lg:p-10"
      aria-labelledby={`${uid}-rubrik`}
    >
      <h2 id={`${uid}-rubrik`} className="text-3xl leading-tight font-bold">
        {t("Era uppgifter", "Your details")}
      </h2>
      {galler && (
        <p className="mt-3 text-lg text-grafit">
          {t("Förfrågan gäller:", "Your request is for:")} <strong className="font-semibold text-black">{galler}</strong>
        </p>
      )}

      <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
        {FALT.map((f) => {
          const id = `${uid}-${f.id}`;
          const felet = fel[f.id] ? t(FELTEXT[f.id]) : undefined;
          return (
            <div key={f.id} className={f.id === "foretag" ? "sm:col-span-2" : ""}>
              <label htmlFor={id} className="mb-2 block font-semibold">
                {t(f.etikett)}
              </label>
              <input
                id={id}
                name={f.id}
                type={f.typ}
                inputMode={f.lage}
                autoComplete={f.auto}
                placeholder={t(f.platshallare)}
                value={varden[f.id]}
                onChange={(e) => {
                  setVarden((v) => ({ ...v, [f.id]: e.target.value }));
                  if (felet) setFel((x) => ({ ...x, [f.id]: undefined }));
                }}
                aria-invalid={felet ? true : undefined}
                aria-describedby={felet ? `${id}-fel` : undefined}
                required
                className="falt"
              />
              {felet && (
                <p id={`${id}-fel`} className="mt-2 font-medium text-magenta-mork">
                  {felet}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
        <button type="submit" className="knapp knapp-primar grupp self-start">
          {t("Begär offert", "Request a quote")}
          <Pil className="size-5" />
        </button>
        <p className="max-w-sm text-sm leading-snug text-grafit">
          {t(
            "Knappen öppnar ditt mejlprogram med uppgifterna ifyllda. Inget sparas på webbplatsen.",
            "The button opens your email app with the details filled in. Nothing is stored on the website.",
          )}
        </p>
      </div>
    </form>
  );
}
