"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import Logotyp from "./Logotyp";
import { restaurang } from "@/lib/data";

const LANKAR = [
  { href: "/", text: "Start" },
  { href: "/meny", text: "Meny" },
  { href: "/#buffe", text: "Lunchbuffé" },
  { href: "/kontakt", text: "Kontakt" },
];

export default function Header() {
  const sokvag = usePathname();
  const [oppen, setOppen] = useState(false);
  const knapp = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // Stäng med Escape och lämna tillbaka fokus till menyknappen.
  useEffect(() => {
    if (!oppen) return;
    panel.current?.querySelector("a")?.focus();
    const tangent = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOppen(false);
        knapp.current?.focus();
      }
    };
    document.addEventListener("keydown", tangent);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", tangent);
      document.body.style.overflow = "";
    };
  }, [oppen]);

  const aktiv = (href: string) => href === sokvag;

  return (
    <header className="sticky top-0 z-40 border-b border-linje bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="mx-auto flex h-[4.5rem] max-w-[90rem] items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" aria-label="Gaffla, till startsidan" className="inline-flex min-h-11 items-center" onClick={() => setOppen(false)}>
          <Logotyp />
        </Link>

        <nav aria-label="Huvudmeny" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {LANKAR.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={aktiv(l.href) ? "page" : undefined}
                  className="inline-flex min-h-11 items-center rounded-full px-4 text-[1.02rem] font-semibold transition-colors hover:bg-dimma aria-[current=page]:bg-dimma aria-[current=page]:text-kobolt"
                >
                  {l.text}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${restaurang.telefonLank}`}
            className="siffror hidden min-h-11 items-center gap-2 rounded-full bg-kobolt px-5 font-semibold text-white transition-colors hover:bg-kobolt-djup sm:inline-flex"
          >
            <TelefonIkon />
            {restaurang.telefon}
          </a>
          <button
            ref={knapp}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full bg-dimma md:hidden"
            aria-expanded={oppen}
            aria-controls="mobilmeny"
            aria-label={oppen ? "Stäng menyn" : "Öppna menyn"}
            onClick={() => setOppen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              {oppen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h10" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Absolut positionerad: backdrop-filter gör headern till containing block för fixed-barn. */}
      <div
        id="mobilmeny"
        ref={panel}
        hidden={!oppen}
        className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto bg-kobolt px-5 pt-6 pb-10 text-white md:hidden"
      >
        <nav aria-label="Mobilmeny">
          <ul className="flex flex-col">
            {LANKAR.map((l) => (
              <li key={l.href} className="border-b border-white/15">
                <Link
                  href={l.href}
                  onClick={() => setOppen(false)}
                  aria-current={aktiv(l.href) ? "page" : undefined}
                  className="rubrik flex min-h-16 items-center text-[2.6rem] aria-[current=page]:text-gul"
                >
                  {l.text}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={`tel:${restaurang.telefonLank}`}
          className="siffror mt-8 inline-flex min-h-13 items-center gap-2 rounded-full bg-gul px-6 text-lg font-bold text-blak"
        >
          <TelefonIkon />
          Ring {restaurang.telefon}
        </a>
      </div>
    </header>
  );
}

export function TelefonIkon({ className = "size-[1.1em]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8z" />
    </svg>
  );
}
