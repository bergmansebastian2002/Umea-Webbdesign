import Policysida from "@/components/Policysida";
import { T } from "@/components/Sprak";
import { metadataGen } from "@/lib/seo";

export const generateMetadata = metadataGen({
  titel: { sv: "Miljöpolicy", en: "Environmental policy" },
  beskrivning: {
    sv: "Livrustning AB:s miljöpolicy, en del av företagets systematiska arbetsmiljöarbete.",
    en: "The environmental policy of Livrustning AB, part of the company's systematic work environment management.",
  },
  sokvag: "/miljopolicy",
});

// Från gamla livrustning.se (2026-09-18), med två uppenbara stavfel rättade. Meningen om
// leverans av hjärtstartare är borttagen (säljer inte hårdvara, besked 2026-09-18).
export default function Miljopolicy() {
  return (
    <Policysida
      rubrik={<T sv="Miljöpolicy" en="Environmental policy" />}
      ingress={
        <T
          sv="Ingår i Livrustning AB:s systematiska arbetsmiljöarbete."
          en="Part of Livrustning AB's systematic work environment management."
        />
      }
    >
      <h2>
        <T sv="Målet med miljöarbetet" en="The goal of our environmental work" />
      </h2>
      <p>
        <T
          sv="Det övergripande målet med miljöarbetet är att främja god hälsa och verka för en hälsosam miljö."
          en="The overall goal of our environmental work is to promote good health and work for a healthy environment."
        />
      </p>

      <h2>
        <T sv="Genomförande" en="Implementation" />
      </h2>
      <p>
        <T
          sv="Miljölagstiftningen, Miljöbalken 2 kapitel om allmänna hänsynsregler, utgör grunden i arbetet. Vi ska förebygga föroreningar, hushålla med råvaror och minimera användning av energi och vatten i enlighet med Miljöbalkens Försiktighetsprincip 3 §, Kretsloppsprincipen 5 § och Produktvalsregeln 6 §."
          en="Environmental legislation, specifically Chapter 2 of the Swedish Environmental Code (Miljöbalken) on general rules of consideration, forms the basis of this work. We shall prevent pollution, conserve raw materials and minimize the use of energy and water, in accordance with the Environmental Code's precautionary principle (Section 3), ecocycle principle (Section 5) and product choice principle (Section 6)."
        />
      </p>
      <p>
        <T
          sv="Exempel på miljöåtgärder: Instruktören åker vanligtvis till kunden för att utbilda kursdeltagarna istället för att alla kursdeltagare kommer till våra lokaler. Instruktören ska välja det miljömässigt bästa alternativet för transport av utrustning och sig själv. I Stockholmsområdet används elbil och i övriga landet samarbetar vi med lokala instruktörer så att de har kort avstånd till utbildningsplatsen."
          en="Examples of environmental measures: The instructor usually travels to the customer to train the participants, instead of all participants coming to our premises. The instructor shall choose the most environmentally sound option for transporting the equipment and themselves. In the Stockholm area an electric car is used, and in the rest of the country we work with local instructors so that they have a short distance to the training venue."
        />
      </p>
      <p>
        <T
          sv="Livrustning AB har tillsammans med utbildningsföretaget Nice To Be Alive AB utvecklat det nya miljösmarta utbildningsformatet eHLR för att minska påverkan på miljön. Vi ska fortlöpande utveckla miljökompetensen hos alla anställda och underkonsulter."
          en="Together with the training company Nice To Be Alive AB, Livrustning AB has developed the new, environmentally smart training format eHLR to reduce the impact on the environment. We shall continuously develop the environmental competence of all employees and subcontractors."
        />
      </p>

      <h2>
        <T sv="Livrustning AB har skriftliga rutiner angående" en="Livrustning AB has written procedures for" />
      </h2>
      <ul>
        <li>
          <T sv="Inköp och produktval" en="Purchasing and product selection" />
        </li>
        <li>
          <T sv="Hantering av smittförande avfall och gods" en="Handling of infectious waste and goods" />
        </li>
        <li>
          <T sv="Användning av kemiska produkter" en="Use of chemical products" />
        </li>
      </ul>
      <p>
        <T
          sv="Livrustning är medlem i Miljö- och klimatpakten, ett klimatnätverk från Stockholms stad för minskad klimatpåverkan."
          en="Livrustning is a member of the Environment and Climate Pact (Miljö- och klimatpakten), a climate network run by the City of Stockholm to reduce climate impact."
        />
      </p>

      <h2>
        <T sv="Dokumentation" en="Documentation" />
      </h2>
      <p>
        <T
          sv="Rutiner och arbetsmaterial för Livrustnings miljöarbete finns."
          en="Procedures and working materials for Livrustning's environmental work are in place."
        />
      </p>

      <h2>
        <T sv="Ansvar" en="Responsibility" />
      </h2>
      <p>
        <T sv="VD är ytterst miljöansvarig." en="The CEO has ultimate responsibility for environmental matters." />
      </p>
    </Policysida>
  );
}
