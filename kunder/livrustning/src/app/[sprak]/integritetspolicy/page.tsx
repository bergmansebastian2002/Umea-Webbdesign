import { Mejllank } from "@/components/Block";
import Policysida from "@/components/Policysida";
import { T } from "@/components/Sprak";
import { metadataGen } from "@/lib/seo";
import { foretag } from "@/lib/site";

export const generateMetadata = metadataGen({
  titel: { sv: "Integritetspolicy", en: "Privacy policy" },
  beskrivning: {
    sv: "Så behandlar Nice To Be Alive AB dina personuppgifter när du besöker webbplatsen, kontaktar oss eller går en utbildning.",
    en: "How Nice To Be Alive AB processes your personal data when you visit the website, contact us or take a course.",
  },
  sokvag: "/integritetspolicy",
});

const amne = { sv: "Fråga om personuppgifter", en: "Question about personal data" };

// Skriven för den nya sajten (inga kakor; offertformuläret öppnar bara mejlprogrammet). FÖRSLAG: ska granskas av Livrustning före publicering.
export default function Integritetspolicy() {
  return (
    <Policysida
      rubrik={<T sv="Integritetspolicy" en="Privacy policy" />}
      ingress={
        <T
          sv="Du ska kunna känna dig trygg när du lämnar dina personuppgifter till oss. Här beskriver vi hur vi hanterar dem."
          en="You should be able to feel safe when you share your personal data with us. Here we describe how we handle it."
        />
      }
    >
      <h2>
        <T sv="Personuppgiftsansvarig" en="Data controller" />
      </h2>
      <p>
        <T
          sv={
            <>
              {foretag.juridisktNamn}, org.nr {foretag.orgnr}, {foretag.gata}, {foretag.postnummer} {foretag.ort}, är
              personuppgiftsansvarig. Du når oss på{" "}
            </>
          }
          en={
            <>
              {foretag.juridisktNamn}, company reg. no. {foretag.orgnr}, {foretag.gata}, {foretag.postnummer}{" "}
              {foretag.ort}, Sweden, is the data controller. You can reach us at{" "}
            </>
          }
        />
        <Mejllank amne={amne} medMall={false} className="textlank">
          {foretag.epost}
        </Mejllank>
        .
      </p>

      <h2>
        <T sv="Webbplatsen" en="The website" />
      </h2>
      <p>
        <T
          sv="Webbplatsen använder inga kakor för spårning eller marknadsföring och sparar inga uppgifter om dig. När du klickar på en knapp eller en adress för att mejla oss, eller fyller i offertformuläret, öppnas ditt eget mejlprogram med uppgifterna ifyllda. Det är först när du skickar mejlet som vi får dina uppgifter."
          en="The website does not use cookies for tracking or marketing and does not store any information about you. When you click a button or an address to email us, or fill out the quote form, your own email app opens with the details filled in. We only receive your details once you send the email."
        />
      </p>

      <h2>
        <T sv="Vilka uppgifter vi behandlar" en="What data we process" />
      </h2>
      <ul>
        <li>
          <T
            sv="Namn, e-postadress, telefonnummer och det du skriver när du kontaktar oss."
            en="Name, email address, phone number and whatever you write when you contact us."
          />
        </li>
        <li>
          <T
            sv="Uppgifter om ditt företag eller din organisation, till exempel antal deltagare och ort, när du ber om offert."
            en="Information about your company or organization, such as the number of participants and location, when you request a quote."
          />
        </li>
        <li>
          <T
            sv="Namn och e-postadress för kursdeltagare, när det behövs för att skicka slutprov och utbildningsintyg."
            en="Names and email addresses of course participants, when needed to send the final test and training certificates."
          />
        </li>
        <li>
          <T sv="Faktureringsuppgifter när du köper en utbildning." en="Billing details when you purchase a course." />
        </li>
      </ul>

      <h2>
        <T sv="Varför vi behandlar dem" en="Why we process it" />
      </h2>
      <p>
        <T
          sv="Vi använder uppgifterna för att svara på frågor, lämna offerter, genomföra utbildningar, utfärda intyg och fakturera. Den rättsliga grunden är att fullgöra avtal med dig eller din arbetsgivare, vårt berättigade intresse av att besvara förfrågningar, samt rättsliga förpliktelser som bokföringslagen."
          en="We use the data to answer questions, provide quotes, deliver courses, issue certificates and send invoices. The legal basis is the performance of a contract with you or your employer, our legitimate interest in responding to inquiries, and legal obligations such as the Swedish Accounting Act."
        />
      </p>

      <h2>
        <T sv="Hur länge vi sparar dem" en="How long we keep it" />
      </h2>
      <p>
        <T
          sv="Vi sparar inte uppgifterna längre än vad som behövs för ändamålet. Uppgifter som krävs enligt bokföringslagen sparas så länge lagen kräver."
          en="We do not keep the data longer than is needed for the purpose. Data required under the Swedish Accounting Act is kept for as long as the law requires."
        />
      </p>

      <h2>
        <T sv="Dina rättigheter" en="Your rights" />
      </h2>
      <p>
        <T
          sv={`Du har rätt att få veta vilka uppgifter vi har om dig, att få felaktiga uppgifter rättade och att i vissa fall få dem raderade eller begränsade. Kontakta oss på ${foretag.epost}. Om du anser att vi behandlar dina uppgifter fel kan du lämna klagomål till Integritetsskyddsmyndigheten (IMY).`}
          en={`You have the right to know what data we hold about you, to have incorrect data corrected and, in some cases, to have it erased or its processing restricted. Contact us at ${foretag.epost}. If you believe we are handling your data incorrectly, you can lodge a complaint with the Swedish Authority for Privacy Protection (Integritetsskyddsmyndigheten, IMY).`}
        />
      </p>
    </Policysida>
  );
}
