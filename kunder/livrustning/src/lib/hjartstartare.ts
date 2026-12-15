import type { StaticImageData } from "next/image";

import bildHand from "@/bilder/hjartstartare-i-hand.webp";
import bildHemma from "@/bilder/hjartstartarpaket-hemma-familj.webp";
import bildKontor from "@/bilder/hjartstartarpaket-kontor.webp";
import bildSpanien from "@/bilder/hjartstartarpaket-spanien.webp";
import bildUtomhus from "@/bilder/hjartstartarpaket-utomhus.webp";
import type { Tv } from "@/lib/sprak";

/**
 * Hjärtstartarpaketen. Allt svenskt innehåll kommer ordagrant ur kundens
 * underlag 2026-11-19; engelskan är en översättning av det. Ändra inga
 * uppgifter om modeller, IP-klass eller garanti utan kundens ok.
 */
export type Paket = {
  slug: string;
  namn: Tv;
  kortnamn: Tv;
  /** En mening som sammanfattar paketet, byggd av det som ingår. */
  ingress: Tv;
  ingar: { rubrik: Tv; text?: Tv }[];
  utbildning: { namn: string; licens: Tv; text: Tv };
  /** fokus: object-position på paketsidan, när motivet inte sitter i mitten. */
  bilder: { src: StaticImageData; alt: Tv; fokus?: string }[];
};

const HJARTSTARTARE = {
  rubrik: { sv: "Hjärtstartare", en: "Defibrillator" },
  text: { sv: "Primedic Y eller Primedic MyPAD.", en: "Primedic Y or Primedic MyPAD." },
};
const RESCUE = {
  rubrik: { sv: "Rescue-kit", en: "Rescue kit" },
  text: {
    sv: "Med tillbehör som klädsax, handskar, rakhyvel etc.",
    en: "With accessories such as trauma shears, gloves, a razor and more.",
  },
};
const SKYLT = {
  rubrik: { sv: "Hjärtstartarskylt", en: "Defibrillator sign" },
  text: { sv: "För att märka upp hjärtstartarens placering.", en: "To mark where the defibrillator is located." },
};
const IP = {
  rubrik: { sv: "Hög damm- och vattentäthet", en: "High dust and water resistance" },
  text: {
    sv: "IP55 eller IP66 beroende på hjärtstartarval.",
    en: "IP55 or IP66, depending on which defibrillator you choose.",
  },
};
const VOLYM = {
  rubrik: { sv: "Automatisk volymjustering", en: "Automatic volume adjustment" },
  text: { sv: "Volymen anpassas efter omgivande ljud.", en: "The volume adapts to the surrounding noise." },
};
const BARN = {
  rubrik: { sv: "Barnknapp", en: "Child button" },
  text: { sv: "Fungerar lika bra på barn som vuxna.", en: "Works just as well on children as on adults." },
};

const sprakval = (exempel: Tv) => ({
  rubrik: { sv: "Språkval för hjälprösten", en: "Choice of language for the voice prompts" },
  text: {
    sv: `Fyra språk kan väljas och förprogrammeras vid beställning efter dina önskemål, t.ex. ${exempel.sv}.`,
    en: `Four languages can be chosen and pre-programmed when you order, to suit your needs, e.g. ${exempel.en}.`,
  },
});

export const paket: Paket[] = [
  {
    slug: "kontor",
    namn: { sv: "Hjärtstartarpaket kontor", en: "Defibrillator package: Office" },
    kortnamn: { sv: "Kontor", en: "Office" },
    ingress: {
      sv: "Hjärtstartare, inomhusskåp med larm, skylt och utbildning för hela personalen i ett och samma paket.",
      en: "A defibrillator, an indoor cabinet with alarm, a sign and training for the whole staff, all in one package.",
    },
    ingar: [
      HJARTSTARTARE,
      sprakval({ sv: "svenska, engelska, arabiska och tyska", en: "Swedish, English, Arabic and German" }),
      VOLYM,
      IP,
      { rubrik: { sv: "Inomhusskåp med larm", en: "Indoor cabinet with alarm" } },
      RESCUE,
      SKYLT,
    ],
    utbildning: {
      namn: "eHLR-Beredd",
      licens: { sv: "1-månadslicens för hela personalen", en: "1-month license for the whole staff" },
      text: {
        sv: "En digital utbildning som ger era anställda kunskap om hur hjärtstartare används tillsammans med HLR.",
        en: "A digital course that teaches your employees how a defibrillator is used together with CPR.",
      },
    },
    bilder: [
      {
        src: bildKontor,
        alt: {
          sv: "Primedic-hjärtstartare i vitt väggskåp med AED-skylt på ett kontor",
          en: "Primedic defibrillator in a white wall cabinet with an AED sign in an office",
        },
      },
    ],
  },
  {
    slug: "utomhus",
    namn: { sv: "Hjärtstartarpaket utomhus", en: "Defibrillator package: Outdoor" },
    kortnamn: { sv: "Utomhus", en: "Outdoor" },
    ingress: {
      sv: "Hjärtstartare i uppvärmt utomhusskåp, med skylt och utbildning för alla som vistas i närheten.",
      en: "A defibrillator in a heated outdoor cabinet, with a sign and training for everyone who spends time nearby.",
    },
    ingar: [
      HJARTSTARTARE,
      sprakval({ sv: "svenska, engelska, arabiska och tyska", en: "Swedish, English, Arabic and German" }),
      VOLYM,
      IP,
      {
        rubrik: { sv: "Utomhusskåp", en: "Outdoor cabinet" },
        text: {
          sv: "Rotaid Solid Plus Heat (kräver 230 V elström).",
          en: "Rotaid Solid Plus Heat (requires a 230 V power supply).",
        },
      },
      RESCUE,
      SKYLT,
    ],
    utbildning: {
      namn: "eHLR-Beredd",
      licens: {
        sv: "1-månadslicens för alla i närheten av hjärtstartaren",
        en: "1-month license for everyone near the defibrillator",
      },
      text: {
        sv: "En digital utbildning som ger de som vistas i närheten av hjärtstartaren kunskap om hur hjärtstartare används tillsammans med HLR.",
        en: "A digital course that teaches the people who spend time near the defibrillator how a defibrillator is used together with CPR.",
      },
    },
    bilder: [
      {
        src: bildUtomhus,
        alt: {
          sv: "Hjärtstartare i grönt utomhusskåp på en husfasad bredvid en entré",
          en: "Defibrillator in a green outdoor cabinet on a building facade next to an entrance",
        },
        fokus: "50% 22%",
      },
    ],
  },
  {
    slug: "hemma",
    namn: { sv: "Hjärtstartarpaket hemma", en: "Defibrillator package: Home" },
    kortnamn: { sv: "Hemma", en: "Home" },
    ingress: {
      sv: "En hjärtstartare för hemmet som fungerar lika bra på barn som vuxna, med utbildning för hela familjen.",
      en: "A defibrillator for the home that works just as well on children as on adults, with training for the whole family.",
    },
    ingar: [
      HJARTSTARTARE,
      sprakval({ sv: "svenska, engelska, spanska och finska", en: "Swedish, English, Spanish and Finnish" }),
      BARN,
      IP,
      RESCUE,
      SKYLT,
    ],
    utbildning: {
      namn: "eHLR-Familj",
      licens: { sv: "1-månadslicens för alla i familjen", en: "1-month license for everyone in the family" },
      text: {
        sv: "En digital utbildning som ger alla familjemedlemmar kunskap om hur hjärtstartare används tillsammans med vuxen-HLR och barn-HLR samt kunskap om någon sätter i halsen.",
        en: "A digital course that teaches every family member how a defibrillator is used together with adult CPR and child CPR, and what to do if someone is choking.",
      },
    },
    bilder: [
      {
        src: bildHemma,
        alt: {
          sv: "Familj vid middagsbordet med en hjärtstartare på skänken bredvid",
          en: "A family at the dinner table with a defibrillator on the sideboard next to them",
        },
        fokus: "90% 50%",
      },
      {
        src: bildHand,
        alt: {
          sv: "Primedic MyPAD, en kompakt hjärtstartare som ryms i handen",
          en: "Primedic MyPAD, a compact defibrillator that fits in your hand",
        },
      },
    ],
  },
  {
    slug: "spanien",
    namn: { sv: "Hjärtstartarpaket Spanien", en: "Defibrillator package: Spain" },
    kortnamn: { sv: "Spanien", en: "Spain" },
    ingress: {
      sv: "Hjärtstartare till huset i Spanien, levererad för samma fraktkostnad som inom Sverige.",
      en: "A defibrillator for your house in Spain, delivered for the same shipping cost as within Sweden.",
    },
    ingar: [
      HJARTSTARTARE,
      sprakval({ sv: "svenska, spanska, engelska och tyska", en: "Swedish, Spanish, English and German" }),
      BARN,
      IP,
      RESCUE,
      {
        rubrik: { sv: "AED-skylt", en: "AED sign" },
        text: { sv: "För att märka upp hjärtstartarens placering.", en: "To mark where the defibrillator is located." },
      },
      {
        rubrik: { sv: "Leverans till Spanien", en: "Delivery to Spain" },
        text: { sv: "För samma fraktkostnad som inom Sverige.", en: "For the same shipping cost as within Sweden." },
      },
    ],
    utbildning: {
      namn: "eHLR-Familj",
      licens: { sv: "1-månadslicens för alla i familjen", en: "1-month license for everyone in the family" },
      text: {
        sv: "En digital utbildning på svenska som ger alla familjemedlemmar kunskap om hur hjärtstartare används tillsammans med vuxen-HLR och barn-HLR samt kunskap om någon sätter i halsen.",
        en: "A digital course in Swedish that teaches every family member how a defibrillator is used together with adult CPR and child CPR, and what to do if someone is choking.",
      },
    },
    bilder: [
      {
        src: bildSpanien,
        alt: {
          sv: "Hjärtstartare på en bänk i hallen i ett hus i Spanien",
          en: "Defibrillator on a bench in the hallway of a house in Spain",
        },
        fokus: "88% 50%",
      },
    ],
  },
];

export const varforPrimedic: { rubrik: Tv; text: Tv }[] = [
  {
    rubrik: { sv: "10 års garanti", en: "10-year warranty" },
    text: { sv: "Ett kvitto på högsta kvalitet och pålitlighet.", en: "Proof of the highest quality and reliability." },
  },
  {
    rubrik: { sv: "Anpassas snabbt", en: "Adapts quickly" },
    text: { sv: "Fungerar lika bra på vuxna som på barn.", en: "Works just as well on adults as on children." },
  },
  {
    rubrik: { sv: "Flerspråkig", en: "Multilingual" },
    text: {
      sv: "Ger tydliga instruktioner på det språk du väljer.",
      en: "Gives clear instructions in the language you choose.",
    },
  },
  {
    rubrik: { sv: "Tål tuffa miljöer", en: "Built for tough environments" },
    text: { sv: "Både vattentät och stöttålig.", en: "Both waterproof and shock-resistant." },
  },
];

export const modeller: { namn: string; karaktar: Tv; matt: Tv; vikt: Tv; ip: Tv; talighet: Tv }[] = [
  {
    namn: "Primedic HeartSave myPAD",
    karaktar: { sv: "Betydligt mer kompakt och bärbar.", en: "Considerably more compact and portable." },
    matt: { sv: "15 × 15 cm", en: "15 × 15 cm (5.9 × 5.9 in)" },
    vikt: { sv: "1,1 kg", en: "1.1 kg (2.4 lb)" },
    ip: { sv: "IP66", en: "IP66" },
    talighet: { sv: "Mycket hög damm- och vattentålighet.", en: "Very high dust and water resistance." },
  },
  {
    namn: "Primedic HeartSave Y",
    karaktar: { sv: "Den större modellen.", en: "The larger model." },
    matt: { sv: "ca 29,6 × 22,0 × 9,7 cm", en: "approx. 29.6 × 22.0 × 9.7 cm (11.7 × 8.7 × 3.8 in)" },
    vikt: { sv: "ca 2,2–2,5 kg", en: "approx. 2.2–2.5 kg (4.9–5.5 lb)" },
    ip: { sv: "IP55", en: "IP55" },
    talighet: { sv: "Hög damm- och vattentålighet.", en: "High dust and water resistance." },
  },
];
