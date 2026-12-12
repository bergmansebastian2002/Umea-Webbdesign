import type { StaticImageData } from "next/image";

import { Bild as Image } from "@/components/Sprak";
import type { Tv } from "@/lib/sprak";

import bildBrand from "@/bilder/sakerhetsdag-brandovning-utan-logga.webp";
import bildForelasning from "@/bilder/sakerhetsdag-forelasning-utan-logga.webp";
import bildHlr from "@/bilder/sakerhetsdag-hlr-stationer-utan-logga.webp";
import bildForstaHjalpen from "@/bilder/sakerhetsdag-forsta-hjalpen-utan-logga.webp";

type Bild = { bild: StaticImageData; alt: Tv; lage?: string };

/** Säkerhetsdagens fyra stationer, i den ordning en dag går till. */
export const sakerhetsdagBilder: Bild[] = [
  {
    bild: bildBrand,
    alt: {
      sv: "Släckövning med brandsläckare framför en skärm med simulerad brand",
      en: "Fire extinguisher drill in front of a screen showing a simulated fire",
    },
  },
  {
    bild: bildForelasning,
    alt: {
      sv: "Brandföreläsning för personalen i en ljus samlingslokal",
      en: "Fire safety lecture for the staff in a bright meeting room",
    },
  },
  {
    bild: bildHlr,
    alt: {
      sv: "HLR-träning på övningsdockor i stationer på arbetsplatsen",
      en: "CPR practice on manikins at stations in the workplace",
    },
  },
  {
    bild: bildForstaHjalpen,
    alt: {
      sv: "Deltagare övar första hjälpen två och två på mattor",
      en: "Participants practicing first aid in pairs on mats",
    },
  },
];

/**
 * Fyra bilder som tonar över i varandra i en evig slinga, utan JavaScript.
 *
 * Bara opacity och transform animeras, så allt sker i kompositorn: inget
 * hackar även om sidan har mycket annat för sig. Den första bilden ligger
 * alltid kvar längst ned; varje ny bild tonas in OVANPÅ den förra, som är
 * helt täckande under hela övertoningen. Därför blir det aldrig någon
 * ljusdipp mitt i en övergång. Takten och kurvorna står i globals.css
 * (.bildspel). Komponenten är byggd för exakt fyra bilder.
 */
export default function Bildspel({
  bilder = sakerhetsdagBilder,
  sizes,
  className = "",
}: {
  bilder?: Bild[];
  sizes: string;
  className?: string;
}) {
  return (
    <div className={`bildspel ${className}`}>
      {bilder.slice(0, 4).map((b, i) => (
        <div key={b.bild.src} className="bildspel-bild">
          <div className="bildspel-zoom">
            <Image
              src={b.bild}
              alt={b.alt}
              fill
              placeholder={i === 0 ? "blur" : "empty"}
              sizes={sizes}
              className={`object-cover ${b.lage ?? ""}`}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
