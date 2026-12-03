import Policysida from "@/components/Policysida";
import { T } from "@/components/Sprak";
import { metadataGen } from "@/lib/seo";
import type { Tv } from "@/lib/sprak";

export const generateMetadata = metadataGen({
  titel: { sv: "Kvalitetspolicy", en: "Quality policy" },
  beskrivning: {
    sv: "Livrustning AB:s kvalitetspolicy, en del av företagets systematiska arbetsmiljöarbete.",
    en: "The quality policy of Livrustning AB, part of the company's systematic work environment management.",
  },
  sokvag: "/kvalitetspolicy",
});

// Från gamla livrustning.se (2026-09-18). Ledet om att utrusta kunder med hjärtstartare
// är borttaget: Livrustning säljer inte fysiska hjärtstartare (besked 2026-09-18). Stäm av med kunden.
const punkter: Tv[] = [
  {
    sv: "Leverera kundanpassade utbildningar inom HLR och första hjälpen.",
    en: "Deliver customized courses in CPR and first aid.",
  },
  {
    sv: "Arbeta målinriktat och systematiskt med ständiga förbättringar för att öka kundtillfredsställelse och kundsäkerhet.",
    en: "Work purposefully and systematically on continuous improvement to increase customer satisfaction and customer safety.",
  },
  {
    sv: "Följa aktuella lagar, krav och utveckling som rör vår verksamhet.",
    en: "Follow the current laws, requirements and developments that concern our business.",
  },
  {
    sv: "Arbeta mot tydliga mätbara kvalitetsmål som löpande följs upp.",
    en: "Work toward clear, measurable quality goals that are followed up on an ongoing basis.",
  },
  {
    sv: "Arbeta i enlighet med Livrustnings riktlinjer för etik och kvalitet, de yrkesetiska riktlinjerna samt med beaktande av vår kundpolicy.",
    en: "Work in accordance with Livrustning's guidelines for ethics and quality and the professional ethics guidelines, with due regard for our customer policy.",
  },
  {
    sv: "Arbeta för att ständigt förbättra effektiviteten i ledningssystemet.",
    en: "Work to continually improve the effectiveness of the management system.",
  },
  {
    sv: "Visa respekt, engagemang, omtanke och intresse i mötet med kund.",
    en: "Show respect, commitment, care and interest in every interaction with customers.",
  },
  {
    sv: "Sträva efter att överträffa kunds förväntan.",
    en: "Strive to exceed the customer's expectations.",
  },
];

export default function Kvalitetspolicy() {
  return (
    <Policysida
      rubrik={<T sv="Kvalitetspolicy" en="Quality policy" />}
      ingress={
        <T
          sv="Ingår i Livrustning AB:s systematiska arbetsmiljöarbete."
          en="Part of Livrustning AB's systematic work environment management."
        />
      }
    >
      <h2>
        <T sv="Livrustning AB ska" en="Livrustning AB shall" />
      </h2>
      <ul>
        {punkter.map((p) => (
          <li key={p.sv}>
            <T {...p} />
          </li>
        ))}
      </ul>
    </Policysida>
  );
}
