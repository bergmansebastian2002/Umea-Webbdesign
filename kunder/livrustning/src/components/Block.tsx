"use client";

import type { ReactNode } from "react";

import Ekg from "@/components/Ekg";
import { Pil, Telefon } from "@/components/Ikoner";
import { Lank, T, useSprak, useT } from "@/components/Sprak";
import { amnen, foretag, mejl, offert, type Offertamne } from "@/lib/site";
import type { Tv } from "@/lib/sprak";

/** Telefonnumret: svensk form på svenska, internationell form (+46) på engelska. */
export function Telefonnummer() {
  return <T sv={foretag.telefon} en={foretag.telefonInt} />;
}

/** Länk som öppnar ett mejl med rätt ämnesrad och en kort mall, på besökarens språk. */
export function Mejllank({
  amne = amnen.allmant,
  medMall = true,
  className,
  children,
}: {
  amne?: Tv;
  medMall?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const { sprak } = useSprak();
  return (
    <a href={mejl(amne[sprak], sprak, medMall)} className={className}>
      {children}
    </a>
  );
}

/** Magenta Kontakta oss-knapp som öppnar mejlet med rätt ämnesrad. */
export function KontaktKnapp({
  amne = amnen.allmant,
  children = <T sv="Kontakta oss" en="Contact us" />,
  className = "",
}: {
  amne?: Tv;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <Mejllank amne={amne} className={`knapp knapp-primar ${className}`}>
      {children}
    </Mejllank>
  );
}

/** Begär offert: leder till offertformuläret, förifyllt med vad det gäller. */
export function OffertKnapp({
  galler,
  children = <T sv="Begär offert" en="Request a quote" />,
  className = "",
}: {
  galler?: Offertamne;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <Lank href={offert(galler)} className={`knapp knapp-primar ${className}`}>
      {children}
    </Lank>
  );
}

/** "Eller ring oss direkt ... Mejla ..." under en offertknapp. */
/** Länk på mörk botten: vit text, magenta understrykning. */
const LANK_MORK = "font-semibold text-white underline decoration-magenta underline-offset-[0.2em] hover:decoration-white";

export function RingEllerMejla({ className = "", mork = false }: { className?: string; mork?: boolean }) {
  // På mörk botten: vit länktext med magenta understrykning (mörk magenta klarar inte kontrasten där).
  const lank = mork
    ? "font-semibold text-white underline decoration-magenta underline-offset-[0.2em] hover:decoration-white"
    : "textlank";
  return (
    <p className={`${mork ? "text-monitor-dampad" : "text-grafit"} ${className}`}>
      <T sv="Eller ring oss direkt:" en="Or call us directly:" />{" "}
      <a href={foretag.telefonHref} className={`${lank} siffror whitespace-nowrap`}>
        <Telefonnummer />
      </a>
      <br />
      <T sv="Mejla:" en="Email:" />{" "}
      <a href={`mailto:${foretag.epost}`} className={lank}>
        {foretag.epost}
      </a>
    </p>
  );
}

/**
 * Kurvan som slutar i knappen: EKG-linjen löper in från vänster och
 * sista slaget landar precis vid Kontakta oss.
 */
export function KurvaTillKnapp({
  amne,
  knapptext,
  slag = [0.34, 0.78],
  direkt = false,
}: {
  amne?: Tv;
  knapptext?: ReactNode;
  slag?: number[];
  direkt?: boolean;
}) {
  return (
    <div className="flex items-center">
      <Ekg slag={slag} hojd={72} puls direkt={direkt} className="min-w-0 flex-1" />
      <KontaktKnapp amne={amne} className="relative z-10 shrink-0">
        {knapptext}
      </KontaktKnapp>
    </div>
  );
}

/** Rubrikblock för undersidor, på EKG-papper. */
export function Sidrubrik({
  rubrik,
  ingress,
  sokvag,
  children,
}: {
  rubrik: ReactNode;
  ingress: ReactNode;
  sokvag?: { namn: Tv; href: string }[];
  children?: ReactNode;
}) {
  const t = useT();
  return (
    <section className="monitor-hero border-b border-white/8">
      <div className="mx-auto max-w-7xl px-5 pt-12 pb-14 lg:px-8 lg:pt-20 lg:pb-20">
        {sokvag && (
          <nav aria-label={t("Du är här", "You are here")} className="mb-8 text-sm text-grafit">
            <ol className="flex flex-wrap items-center gap-2">
              {sokvag.map((s, i) => (
                <li key={s.href} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {i < sokvag.length - 1 ? (
                    <Lank href={s.href} className="hover:text-magenta-mork hover:underline">
                      {t(s.namn)}
                    </Lank>
                  ) : (
                    <span aria-current="page">{t(s.namn)}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="intro max-w-4xl text-[clamp(2.4rem,6vw,4.75rem)] leading-[0.98] font-bold">{rubrik}</h1>
        <div
          className="intro mt-6 max-w-2xl text-xl leading-relaxed text-grafit lg:text-[1.375rem]"
          style={{ ["--i" as string]: 1 }}
        >
          {ingress}
        </div>
        {children}
      </div>
    </section>
  );
}

/**
 * Passar för / Upplägg / Fördel: samma tre svar för varje utbildning,
 * med kundens egna formuleringar.
 */
export function Korthet({
  passar,
  upplagg,
  fordel,
  staplad = false,
  className = "",
}: {
  passar: Tv;
  upplagg: Tv;
  fordel: Tv;
  /** Etiketten ovanför texten i stället för bredvid (smala spalter). */
  staplad?: boolean;
  className?: string;
}) {
  const t = useT();
  const rader = [
    [t("Passar för", "Ideal for"), t(passar)],
    [t("Upplägg", "Format"), t(upplagg)],
    [t("Fördel", "Benefit"), t(fordel)],
  ];
  return (
    <dl className={`divide-y divide-black/10 border-y border-black/10 ${className}`}>
      {rader.map(([etikett, text], i) => (
        <div key={i} className={`grid grid-cols-1 gap-x-6 gap-y-1 py-4 ${staplad ? "" : "sm:grid-cols-[7.5rem_1fr]"}`}>
          <dt className="font-semibold">{etikett}</dt>
          <dd className="text-grafit">{text}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Passar för / Upplägg / Fördel som eget band överst på en utbildningssida. */
export function KorthetBand({
  rubrik,
  korthet,
}: {
  rubrik: ReactNode;
  korthet: { passar: Tv; upplagg: Tv; fordel: Tv };
}) {
  return (
    <section className="border-b border-black/10 bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-5 py-14 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-20">
        <h2 className="text-3xl leading-tight font-bold lg:col-span-4 lg:text-[2.25rem]" data-in="sida">
          {rubrik}
        </h2>
        <div className="lg:col-span-8" data-in="sida" style={{ ["--i" as string]: 1 }}>
          <Korthet {...korthet} className="text-lg" />
        </div>
      </div>
    </section>
  );
}

/** Avslutande uppmaning, samma på alla sidor: rubrik, text och kontaktuppgifterna. */
export function Avslut({
  rubrik = (
    <T
      sv="Hur många hos er har aktuella kunskaper för att rädda liv?"
      en="How many of your people have up-to-date skills to save a life?"
    />
  ),
  text = (
    <T
      sv="Mejla eller ring och berätta vilken utbildning ni är intresserad av, var ni finns och ungefär hur många ni är."
      en="Email or call us and tell us which course you are interested in, where you are located and roughly how many of you there are."
    />
  ),
  mork = true,
  galler,
}: {
  rubrik?: ReactNode;
  text?: ReactNode;
  /** Mörk monitorbotten (standard). `mork={false}` ger rosa EKG-papper. */
  mork?: boolean;
  /** Visar en Begär offert-knapp som leder till formuläret. */
  galler?: Offertamne;
}) {
  return (
    <section
      className={
        mork ? "monitor-hero border-t border-white/8 text-monitor-text" : "ekg-papper border-t border-black/10"
      }
    >
      <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="max-w-3xl">
          <h2
            className={`text-[clamp(2.1rem,4.6vw,3.75rem)] leading-[1.02] font-bold ${mork ? "text-white" : ""}`}
            data-in="rubrik"
          >
            {rubrik}
          </h2>
          <p
            className={`mt-5 max-w-xl text-xl ${mork ? "text-monitor-dampad" : "text-grafit"}`}
            data-in="sida"
            style={{ ["--i" as string]: 1 }}
          >
            {text}
          </p>
        </div>
        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-center md:gap-10" data-in="">
          {galler && <OffertKnapp galler={galler} className="self-start" />}
          <p className={`text-xl ${mork ? "text-monitor-dampad" : "text-grafit"}`}>
            <T sv="Mejla" en="Email" />{" "}
            <a href={`mailto:${foretag.epost}`} className={mork ? LANK_MORK : "textlank"}>
              {foretag.epost}
            </a>{" "}
            <T sv="eller ring" en="or call" />{" "}
            <a
              href={foretag.telefonHref}
              className={`${mork ? LANK_MORK : "textlank"} siffror inline-flex items-center gap-1.5 whitespace-nowrap`}
            >
              <Telefon className="size-5" />
              <Telefonnummer />
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

/** Pil-länk i löptext eller under ett block. */
export function PilLank({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Lank href={href} className={`textlank inline-flex items-center gap-2 no-underline ${className}`}>
      <span className="underline decoration-magenta/35 underline-offset-[0.2em] hover:decoration-current">{children}</span>
      <Pil className="size-5 shrink-0" />
    </Lank>
  );
}
