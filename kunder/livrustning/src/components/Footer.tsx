"use client";

import { Mejllank, Telefonnummer } from "@/components/Block";
import { chattwidgetAktiv } from "@/components/Chattwidget";
import { Facebook, Instagram, Kuvert, Telefon } from "@/components/Ikoner";
import Logo from "@/components/Logo";
import { Lank as Link, useT } from "@/components/Sprak";
import { foretag, utbildningar } from "@/lib/site";
import type { Tv } from "@/lib/sprak";

const SIDOR: [Tv, string][] = [
  [{ sv: "Köp hjärtstartare", en: "Buy a defibrillator" }, "/kop-hjartstartare"],
  [{ sv: "Så går det till", en: "How it works" }, "/sa-gar-det-till"],
  [{ sv: "Om oss", en: "About us" }, "/om-oss"],
  [{ sv: "Kontakt", en: "Contact" }, "/kontakt"],
  [{ sv: "Begär offert", en: "Request a quote" }, "/offert"],
];

const POLICYER: [Tv, string][] = [
  [{ sv: "Integritetspolicy", en: "Privacy policy" }, "/integritetspolicy"],
  [{ sv: "Kvalitetspolicy", en: "Quality policy" }, "/kvalitetspolicy"],
  [{ sv: "Miljöpolicy", en: "Environmental policy" }, "/miljopolicy"],
];

export default function Footer() {
  const t = useT();
  return (
    <footer className="bg-monitor text-monitor-text">
      {/* Med chattknappen nere till höger får sista raden mer luft nedtill (pb-32),
          annars ligger knappen och raden "Behöver du hjälp?" över den när man
          scrollat längst ned. */}
      <div className={`mx-auto max-w-7xl px-5 pt-16 lg:px-8 lg:pt-20 ${chattwidgetAktiv ? "pb-32" : "pb-10"}`}>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo botten="mork" className="w-44" />
            <p className="mt-6 max-w-xs text-monitor-dampad">
              {t(
                "Utbildning i HLR, första hjälpen och brand. Vi kommer till er, var i Sverige ni än finns.",
                "Training in CPR, first aid and fire safety. We come to you, wherever you are in Sweden.",
              )}
            </p>
            <div className="mt-6 flex gap-2">
              <a
                href={foretag.facebook}
                target="_blank"
                rel="noopener"
                className="flex size-11 items-center justify-center rounded-full bg-white/8 transition-colors hover:bg-magenta"
                aria-label={t("Nice To Be Alive på Facebook (öppnas i ny flik)", "Nice To Be Alive on Facebook (opens in a new tab)")}
              >
                <Facebook className="size-5" />
              </a>
              <a
                href={foretag.instagram}
                target="_blank"
                rel="noopener"
                className="flex size-11 items-center justify-center rounded-full bg-white/8 transition-colors hover:bg-magenta"
                aria-label={t("Nice To Be Alive på Instagram (öppnas i ny flik)", "Nice To Be Alive on Instagram (opens in a new tab)")}
              >
                <Instagram className="size-5" />
              </a>
            </div>
          </div>

          <nav aria-label={t("Utbildningar", "Courses")} className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-monitor-dampad">{t("Utbildningar", "Courses")}</h2>
            <ul className="mt-4 space-y-1">
              {/* Instruktörsutbildningar står inte i sidfoten (kundens korrigeringar 2026-11-26). */}
              {utbildningar
                .filter((u) => u.slug !== "instruktorskurser")
                .map((u) => (
                  <li key={u.href}>
                    <Link href={u.href} className="inline-flex min-h-10 items-center hover:text-white hover:underline">
                      {t(u.menynamn)}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>

          <nav aria-label="Nice To Be Alive" className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-monitor-dampad">Nice To Be Alive</h2>
            <ul className="mt-4 space-y-1">
              {SIDOR.map(([namn, href]) => (
                <li key={href}>
                  <Link href={href} className="inline-flex min-h-10 items-center hover:text-white hover:underline">
                    {t(namn)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-monitor-dampad">{t("Kontakt", "Contact")}</h2>
            <ul className="mt-4 space-y-1">
              <li>
                <Mejllank className="inline-flex min-h-10 items-center gap-2.5 hover:text-white hover:underline">
                  <Kuvert className="size-5 text-monitor-dampad" />
                  {foretag.epost}
                </Mejllank>
              </li>
              <li>
                <a href={foretag.telefonHref} className="siffror inline-flex min-h-10 items-center gap-2.5 hover:text-white hover:underline">
                  <Telefon className="size-5 text-monitor-dampad" />
                  <Telefonnummer />
                </a>
              </li>
            </ul>
            <address className="mt-4 text-monitor-dampad not-italic">
              {foretag.juridisktNamn}
              <br />
              {foretag.gata}
              <br />
              <span className="siffror">{foretag.postnummer}</span> {foretag.ort}
              {t("", ", Sweden")}
              <br />
              <span className="siffror">
                {t("Org.nr", "Company reg. no.")} {foretag.orgnr}
              </span>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/12 pt-6 text-sm text-monitor-dampad md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {POLICYER.map(([namn, href]) => (
              <li key={href}>
                <Link href={href} className="inline-flex min-h-10 items-center hover:text-white hover:underline">
                  {t(namn)}
                </Link>
              </li>
            ))}
          </ul>
          <p className="siffror">
            © {new Date().getFullYear()} {foretag.juridisktNamn} ·{" "}
            <a href="https://umea-webbdesign.vercel.app" className="hover:text-white hover:underline">
              {t("Hemsida av Umeå Webbdesign", "Website by Umeå Webbdesign")}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
