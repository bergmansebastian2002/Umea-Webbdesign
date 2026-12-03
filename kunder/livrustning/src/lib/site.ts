import type { Sprak, Tv } from "@/lib/sprak";

/**
 * All fakta om Livrustning samlad på ett ställe. Källor: nuvarande
 * livrustning.se (2026-09-18), kundens PDF:er om Säkerhetsdag och
 * eHLR-Event, kundens underlag "Hemsida åt Nice To Be Alive AB /
 * Livrustning AB" (2026-11-19) samt besked från Sebbe.
 * Ändra inga siffror utan kundens ok.
 */
export const foretag = {
  // Varumärket på sajten är Nice To Be Alive sedan 2026-11-22 (logga och namn).
  namn: "Nice To Be Alive",
  // Bolag, adress, org.nr och mejl enligt kundens underlag 2026-11-19.
  juridisktNamn: "Nice To Be Alive AB",
  slogan: "Kunskap för säkerhets skull",
  url: "https://www.livrustning.se",
  epost: "info@nicetobealive.se",
  telefon: "070-733 32 54",
  // Samma nummer i internationell form, för besökare utanför Sverige (engelska sidorna).
  telefonInt: "+46 70 733 32 54",
  telefonHref: "tel:+46707333254",
  gata: "Katarina Bangata 26",
  postnummer: "116 39",
  ort: "Stockholm",
  orgnr: "559408-6547",
  baser: ["Stockholm", "Umeå", "Nerja i Spanien"],
  facebook: "https://www.facebook.com/livrustning.se/",
  instagram: "https://www.instagram.com/livrustning/",
} as const;

/**
 * Sökmotorer får bara indexera sajten när den ligger på livrustning.se och
 * kunden godkänt innehållet. Sätt INDEXERA=ja i Vercel vid lansering.
 */
export const indexera = process.env.INDEXERA === "ja";

const brodtext: Tv = {
  sv: "Hej!\n\nVi är ungefär ___ personer.\nOrt: \nÖnskat datum: \n\nMed vänliga hälsningar\n",
  en: "Hi,\n\nThere are about ___ of us.\nLocation: \nPreferred date: \n\nBest regards,\n",
};

/** Kontakta oss öppnar mejlprogrammet med förifylld ämnesrad, som på gamla sajten. */
export function mejl(amne: string, sprak: Sprak = "sv", medMall = true) {
  const delar = [`subject=${encodeURIComponent(amne)}`];
  if (medMall) delar.push(`body=${encodeURIComponent(brodtext[sprak])}`);
  return `mailto:${foretag.epost}?${delar.join("&")}`;
}

/** Ämnesrader i mejlen. Engelska besökare får engelsk ämnesrad. */
export const amnen = {
  allmant: { sv: "Förfrågan via livrustning.se", en: "Inquiry via livrustning.se" },
  sakerhetsdag: { sv: "Offert - Säkerhetsdag (halvdag)", en: "Quote - Safety Day (half day)" },
  ehlrEvent: { sv: "Offert - eHLR-Event (2 timmar)", en: "Quote - eHLR-Event (2 hours)" },
  digitalt: { sv: "Offert - eHLR och eFörstaHjälpen", en: "Quote - eHLR and eFörstaHjälpen" },
  kurs: { sv: "Offert - traditionell kurs på plats", en: "Quote - traditional on-site course" },
  familj: { sv: "Köp - eHLR-Familj", en: "Purchase - eHLR-Familj" },
  instruktor: { sv: "Instruktörsutbildning - datum och anmälan", en: "Instructor training - dates and registration" },
  hjartstartare: { sv: "Hjärtstartarpaket - frågor eller offert", en: "Defibrillator package - questions or quote" },
  hjartsakerZon: { sv: "Hjärtsäker zon - vill veta mer", en: "Heart-Safe Zone - would like to know more" },
} as const satisfies Record<string, Tv>;

/**
 * Vad en offertförfrågan kan gälla. Nyckeln står i adressen
 * (/offert?galler=ehlr-event) och formuläret visar namnet på besökarens språk.
 */
export const offertamnen = {
  sakerhetsdag: { sv: "Säkerhetsdag (Halvdag)", en: "Safety Day (half day)" },
  "kurs-pa-plats": { sv: "Traditionell kurs på plats", en: "Traditional on-site course" },
  "ehlr-event": { sv: "eHLR-Event (2 timmar)", en: "eHLR-Event (2 hours)" },
  "trygga-arbetsplatsen": {
    sv: "Trygga arbetsplatsen – eHLR och eFörstaHjälpen",
    en: "Trygga arbetsplatsen (Safe Workplace): eHLR and eFörstaHjälpen",
  },
} as const satisfies Record<string, Tv>;

export type Offertamne = keyof typeof offertamnen;

/** Offertformuläret. `galler` fyller i vad förfrågan handlar om. */
export function offert(galler?: Offertamne) {
  return galler ? `/offert?galler=${encodeURIComponent(galler)}` : "/offert";
}

export type Utbildning = {
  slug: string;
  /** Namnet som rubrik på Utbildningar-sidan och i sidfoten. */
  namn: Tv;
  /** Namnet i menyn under Utbildningar. */
  menynamn: Tv;
  /** Ingressen under rubriken på Utbildningar-sidan. */
  pitch: Tv;
  /** Kort text under namnet i Utbildningar-menyn (max två rader). */
  menytext: Tv;
  href: string;
  amne: Tv;
  /** Länktexten på Utbildningar-sidan. */
  lanktext: Tv;
  /** Passar för / Upplägg / Fördel, med kundens egna formuleringar. */
  korthet?: { passar: Tv; upplagg: Tv; fordel: Tv };
};

// Ordning, namn och texter enligt kundens underlag 2026-11-19. Engelskan är en
// översättning av kundens svenska text. Produktnamnen (eHLR, eFörstaHjälpen,
// eHLR-Event, eHLR-Familj) står kvar på svenska: det är de namnen som står på
// offerter och licenser.
export const utbildningar: Utbildning[] = [
  {
    slug: "sakerhetsdag",
    namn: { sv: "Säkerhetsdag (Halvdag)", en: "Safety Day (half day)" },
    menynamn: { sv: "Säkerhetsdag", en: "Safety Day" },
    menytext: {
      sv: "En halvdag för hela personalen med praktiska stationer i brand, HLR och första hjälpen.",
      en: "A half day for the whole staff, with hands-on stations in fire safety, CPR and first aid.",
    },
    pitch: {
      sv: "Utbilda hela personalen effektivt genom praktiska stationer inom brand, HLR och första hjälpen.",
      en: "Train your whole staff efficiently through hands-on stations in fire safety, CPR and first aid.",
    },
    href: "/utbildningar/sakerhetsdag",
    amne: amnen.sakerhetsdag,
    lanktext: { sv: "Läs mer och beställ offert här", en: "Read more and request a quote" },
    korthet: {
      passar: {
        sv: "Alla företag som vill samla hela personalen under en gemensam säkerhetsdag.",
        en: "Any company that wants to bring the whole staff together for a shared safety day.",
      },
      upplagg: {
        sv: "Vi anpassar antalet instruktörer efter er gruppstorlek och varvar praktiska stationer med fokus på brand, HLR och första hjälpen.",
        en: "We match the number of instructors to the size of your group and rotate through hands-on stations focused on fire safety, CPR and first aid.",
      },
      fordel: {
        sv: "Inget tak för antal deltagare. Perfekt för att skapa ett starkt, gemensamt säkerhetstänk på företaget.",
        en: "No limit on the number of participants. Perfect for building a strong, shared safety mindset across the company.",
      },
    },
  },
  {
    slug: "kurser-pa-plats",
    namn: { sv: "Traditionella kurser på plats", en: "Traditional on-site courses" },
    menynamn: { sv: "Kurser på plats", en: "On-site courses" },
    menytext: {
      sv: "Vuxen-HLR, barn-HLR, första hjälpen och brandskydd, anpassat efter er.",
      en: "Adult CPR, child CPR, first aid and fire safety, tailored to you.",
    },
    pitch: {
      sv: "Traditionella och anpassade kurser i vuxen-HLR, barn-HLR, första hjälpen och brandskydd.",
      en: "Traditional and tailored courses in adult CPR, child CPR, first aid and fire safety.",
    },
    href: "/utbildningar/kurser-pa-plats",
    amne: amnen.kurs,
    lanktext: { sv: "Läs mer och boka traditionell kurs här", en: "Read more and book a traditional course" },
    korthet: {
      passar: { sv: "Företag med upp till 100 anställda.", en: "Companies with up to 100 employees." },
      upplagg: {
        sv: "Vi kommer till er arbetsplats, var som helst i Sverige. Max 12 deltagare per instruktör, och flera grupper kan utbildas parallellt eller efter varandra under samma dag.",
        en: "We come to your workplace, anywhere in Sweden. A maximum of 12 participants per instructor, and several groups can be trained in parallel or one after another on the same day.",
      },
      fordel: {
        sv: "Ett tryggt och engagerande sätt att se till att upp till 100 % av personalen får aktuella kunskaper i HLR och första hjälpen.",
        en: "A reassuring and engaging way to make sure up to 100% of your staff have up-to-date skills in CPR and first aid.",
      },
    },
  },
  {
    slug: "ehlr-event",
    namn: { sv: "eHLR-Event", en: "eHLR-Event" },
    menynamn: { sv: "eHLR-Event", en: "eHLR-Event" },
    menytext: {
      sv: "HLR och hjärtstartare för hela personalen på två timmar, med praktisk träning.",
      en: "CPR and defibrillator training for the whole staff in two hours, with hands-on practice.",
    },
    pitch: {
      sv: "Ge hela personalstyrkan kunskap i HLR och hantering av hjärtstartare på bara två timmar inklusive praktisk träning.",
      en: "Teach your entire workforce CPR and how to use a defibrillator in just two hours, hands-on practice included.",
    },
    href: "/utbildningar/ehlr-event",
    amne: amnen.ehlrEvent,
    lanktext: { sv: "Läs mer och beställ offert här", en: "Read more and request a quote" },
    korthet: {
      passar: {
        sv: "Kick-off, teambuilding eller planeringsdagar när hela företaget är samlat.",
        en: "Kickoffs, team-building events or planning days when the whole company is gathered.",
      },
      upplagg: {
        sv: "Två intensiva och engagerande timmar. Våra instruktörer kommer till er och leder utbildningen på storskärm med hjälp av eHLR-metoden. Den praktiska träningen sker sedan i mindre grupper, med LED-dockor och träningshjärtstartare.",
        en: "Two intensive, engaging hours. Our instructors come to you and lead the training on a big screen using the eHLR method. The hands-on practice then takes place in smaller groups, with LED manikins and training defibrillators.",
      },
      fordel: {
        sv: "Obegränsat antal deltagare. Ett fartfyllt och livsviktigt inslag på företagets gemensamma dag.",
        en: "Unlimited number of participants. A fast-paced, potentially life-saving addition to your company day.",
      },
    },
  },
  {
    slug: "ehlr-och-eforstahjalpen",
    namn: {
      sv: "eHLR och eFörstaHjälpen (Digitalt + praktisk träning)",
      en: "eHLR and eFörstaHjälpen (digital + hands-on practice)",
    },
    menynamn: { sv: "eHLR & eFörstaHjälpen", en: "eHLR & eFörstaHjälpen" },
    menytext: {
      sv: "Digitalt med praktisk träning. Obegränsat antal medarbetare i 12 månader.",
      en: "Digital CPR and first aid courses with hands-on practice. Unlimited employees for 12 months.",
    },
    pitch: {
      sv: "Flexibelt digitalt lärande kombinerat med praktisk träning. Utbilda obegränsat antal medarbetare under 12 månader.",
      en: "Flexible digital learning combined with hands-on practice. Train an unlimited number of employees for 12 months.",
    },
    href: "/utbildningar/ehlr-och-eforstahjalpen",
    amne: amnen.digitalt,
    lanktext: { sv: "Läs mer och beställ offert här", en: "Read more and request a quote" },
    korthet: {
      passar: { sv: "Större företag med 100 anställda och uppåt.", en: "Larger companies with 100 employees or more." },
      upplagg: {
        sv: "Era medarbetare får full tillgång till den digitala kursen i ett år, och träningsmaterialet skickar vi direkt till er arbetsplats. Var och en kan gå kursen i egen takt, eller så tränar ni tillsammans i grupp.",
        en: "Your employees get full access to the digital course for one year, and we ship the training equipment straight to your workplace. Everyone can take the course at their own pace, or you can practice together as a group.",
      },
      fordel: {
        sv: "Extremt kostnadseffektivt när många ska utbildas. Ni utbildar 100 % av personalen till en bråkdel av priset, samtidigt som tidsåtgången halveras och produktionsbortfallet minimeras. Metoden används idag av tusentals anställda på några av Sveriges största företag.",
        en: "Extremely cost-effective when many people need training. You train 100% of your staff at a fraction of the price, while cutting the time spent in half and keeping lost working time to a minimum. The method is used today by thousands of employees at some of Sweden's largest companies.",
      },
    },
  },
  {
    slug: "ehlr-familj",
    namn: { sv: "eHLR-Familj", en: "eHLR-Familj" },
    menynamn: { sv: "eHLR-Familj", en: "eHLR-Familj" },
    menytext: {
      sv: "Digital HLR för hela familjen, för barn och vuxna. Med praktisk träning.",
      en: "Digital CPR course for the whole family, for children and adults. With hands-on practice.",
    },
    pitch: {
      sv: "Skydda dina närmaste med en digital utbildning med enkel praktisk träning för hela familjen. Alla vet då exakt vad man ska göra om ett barn eller en vuxen sätter i halsen eller drabbas av ett hjärtstopp.",
      en: "Protect your loved ones with a digital course with simple hands-on practice for the whole family. Everyone will know exactly what to do if a child or an adult chokes or goes into cardiac arrest.",
    },
    href: "/utbildningar/ehlr-familj",
    amne: amnen.familj,
    lanktext: { sv: "Köp och ladda ner eHLR-Familj här", en: "Buy and download eHLR-Familj here" },
    korthet: {
      passar: {
        sv: "Hela familjen och barnvakter som t.ex. mormor och morfar.",
        en: "The whole family, and babysitters such as grandparents.",
      },
      upplagg: {
        sv: "Digital utbildning med enkel praktisk träning i hemmet. Utbildningslicensen gäller för hela hushållet och är öppen i 3 månader. Köps direkt och betalas smidigt med Swish.",
        en: "A digital course with simple hands-on practice at home. The course license covers the whole household and is valid for 3 months. Buy it directly and pay easily with Swish, the Swedish mobile payment service.",
      },
      fordel: {
        sv: "Ger trygghet i vardagen så att ni vet exakt vad ni ska göra om ett barn eller en vuxen sätter i halsen eller drabbas av ett hjärtstopp.",
        en: "Gives you peace of mind in everyday life, so you know exactly what to do if a child or an adult chokes or goes into cardiac arrest.",
      },
    },
  },
  {
    slug: "instruktorskurser",
    namn: { sv: "Instruktörsutbildningar", en: "Instructor training" },
    menynamn: { sv: "Instruktörsutbildning", en: "Instructor training" },
    menytext: {
      sv: "Bli instruktör i HLR och första hjälpen och lär ut till kollegor, elever eller medlemmar.",
      en: "Become a CPR and first aid instructor and teach your colleagues, students or members.",
    },
    pitch: {
      sv: "Bli instruktör i HLR och första hjälpen. Du får behörighet och kunskap som gör dig redo att lära ut HLR och öva dina kollegor, elever eller medlemmar.",
      en: "Become a CPR and first aid instructor. You gain the certification and knowledge you need to teach CPR and train your colleagues, students or members.",
    },
    href: "/utbildningar/instruktorskurser",
    amne: amnen.instruktor,
    lanktext: { sv: "Läs mer om instruktörsutbildningarna", en: "Read more about instructor training" },
  },
];

export function utbildning(slug: string) {
  const u = utbildningar.find((x) => x.slug === slug);
  if (!u) throw new Error(`Okänd utbildning: ${slug}`);
  return u;
}

/**
 * Kunder enligt kundens underlag 2026-11-19. Loggorna ska in som filer
 * (helst SVG) när kunden skickat dem; tills dess sätts namnen i text.
 */
export const kunder = [
  "Handelsbanken",
  "Atlas Copco",
  "ATEA",
  "Fastighetsbyrån",
  "Svenska kyrkan",
  "Hitachi",
  "Stockholms stad",
  "DB Schenker",
  "Sturebadet",
  "Folkbildningsrådet",
  "Itrim",
];
