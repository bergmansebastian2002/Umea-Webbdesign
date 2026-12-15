# Livrustning - ny hemsida

Ny version av livrustning.se (Livrustning AB: HLR, första hjälpen och brand). Egen Next.js 16-app, helt statisk, samma stack som byråns övriga sajter. Designriktning: **EKG-remsan**, där loggans EKG-linje löper genom sidan på rosa EKG-papper.

## Kom igång

```bash
npm install
npm run dev      # http://localhost:3002
npm run build
npm run lint
npm run bilder   # tonar om bilder/ -> src/bilder/ (behövs bara när bilder byts)
```

Från repo-roten finns även startkonfigurationen `livrustning` i `.claude/launch.json`.

## Var saker finns

- `src/lib/site.ts`: alla fakta (kontakt, utbildningar, mejlämnen, kundnamn). Ändra inga siffror utan kundens ok.
- `src/app/`: en mapp per sida. Startsida, Utbildningar (+4 undersidor), Så går det till, Hjärtsäker zon, Om oss, Kontakt och tre policysidor.
- `src/components/Ekg.tsx`: EKG-kurvan som ritas fram och slutar i Kontakta oss-knappen.
- `src/app/globals.css`: färger och EKG-papperet.
- `PRODUCT.md`: produktfakta och vad som inte får påstås. `BILDKALLOR.md`: var varje bild kommer ifrån.

Kontakta oss öppnar besökarens mejlprogram (mailto) med förifylld ämnesrad och en kort mall, precis som gamla sajten. Det finns inga formulär och inga kakor.

## Chattwidgeten (Snajp Support)

Den lilla chattknappen nere till höger kommer från Snajp och läggs in på ett
enda ställe: `src/components/Chattwidget.tsx`, som rotlayouten
(`src/app/layout.tsx`) renderar på alla sidor. Den laddar Snajps `widget.js`
när sidan är färdigladdad; själva chatten hämtas först när besökaren pekar på
eller öppnar knappen. Knapp och panel ligger i en egen Shadow DOM, så sajtens
CSS och widgetens rör inte varandra.

Två miljövariabler i Vercel-projektet styr den:

| Variabel | Värde |
|---|---|
| `NEXT_PUBLIC_SNAJP_WIDGET_NYCKEL` | Livrustnings publika widgetnyckel (`pk_livrustning_…`, står i Snajps `lib/tenants/livrustning.ts`). Ingen hemlighet. **Utan variabeln visas ingen widget**, så den är också strömbrytaren. |
| `NEXT_PUBLIC_SNAJP_WIDGET_URL` | Varifrån widgeten hämtas. Utelämnad: `https://www.snajp.se`. En förhandsversion pekar på Snajps utvecklingsmiljö. |

Båda bakas in vid bygget, så en ändring kräver en ny deploy. Snajp släpper bara
in widgeten på domäner som står i deras lista (`livrustning.se`,
`www.livrustning.se`, `livrustning.vercel.app`); en annan adress, till exempel en
förhandsdeploy, måste läggas till hos Snajp först.

Sidfoten får mer luft nedtill när widgeten är på (`Footer.tsx`), så att knappen
inte ligger över sista raden. Färgen på knappen och kontaktuppgifterna som visas
om chatten inte går att öppna skickas med från `Chattwidget.tsx` och `site.ts`.
Utseende, texter och beteende i övrigt ägs av Snajp (deras `docs/WIDGET.md`).

## Att stämma av med Livrustning före publicering

1. **Kundnamnen** på startsidan (Handelsbanken, Svenska Filminstitutet, Spritmuseum, Armémuseum, Kraftringen, Tyska skolan) är hämtade ur deras egna Facebookinlägg. Det är ett förslag och kräver godkännande.
2. **Integritetspolicyn** är nyskriven för den nya sajten. Den gamla hade fel adress (Nacka) och nämnde "Musikbutikens webbplats".
3. **Kvalitets- och miljöpolicyn** är hämtade från gamla sajten, men leden om att utrusta kunder med CE-märkta hjärtstartare och att hjärtstartare levereras från generalagenten är borttagna, eftersom Livrustning inte säljer fysiska hjärtstartare. Stäm av att policyerna i övrigt stämmer.
4. **Köpvillkoren** (som handlade om webbutiken hjartstartarbutiken.com) följde inte med. `/kopia-pa-integritetspolicy` skickas vidare till /kontakt.
5. **Hjärtsäker zon**: all hårdvara och alla garantier är borttagna. Länken till PDF:en med standarden låg på gamla Wix-sajten och följde inte med.
6. **Reco** är borttaget från hela sajten på kundens begäran (2026-11-26). Kontrollera att **100 % nöjdhetsgaranti** fortfarande stämmer (står på Om oss och Så går det till).
7. Telefonlänken på gamla sajten ringde 08-97 22 47 fast texten visade 070-733 32 54. Här ringer den 070-numret.

## Driftsättning

Vercel-projektet `livrustning` (team snajp-support, `prj_lgoImvM65IuAp6M9u8PF0vHQLDNG`) är sedan 2026-12-15 kopplat till GitHub-repot `bergmansebastian2002/Umea-Webbdesign`, med `main` som produktionsgren och **Root Directory `kunder/livrustning`**. Varje push till `main` bygger och publicerar sajten på livrustning.vercel.app, och varje push till en annan gren ger en förhandsdeploy. Före 2026-12-15 deployades projektet bara med CLI.

Ändra inte Root Directory (Settings → Build and Deployment). Utan den bygger Vercel repots rotmapp, som inte är någon Next.js-app: bygget går igenom på några hundra millisekunder utan någon sajt, och livrustning.vercel.app pekar ändå om till det. Det hände 2026-12-15 mellan kopplingen och att Root Directory sattes.

**Ignored Build Step** (satt 2026-12-15, samma ställe i Vercel): `git diff --quiet "${VERCEL_GIT_PREVIOUS_SHA:-HEAD^}" HEAD -- .`. Kommandot körs i `kunder/livrustning` och hoppar över bygget när inget i mappen har ändrats sedan förra deployen av samma gren (till exempel merges som bara rör Gaffla eller `session-logs`). Kan föregående commit inte läsas avslutas kommandot med fel, och då byggs sajten ändå.

En deploy för hand görs med CLI från **repots rotmapp** (inte från den här mappen, eftersom Root Directory läggs till sökvägen):

```bash
vercel deploy --prod --yes --scope snajp-support
```

En felaktig produktionsdeploy backas med `vercel promote <senaste fungerande deploy-url> --scope snajp-support`.

Förhandsversionen är **inte sökbar**: `robots.txt` stänger ute sökmotorer och alla sidor har `noindex`. Ett undantag: Snajps läsare (`snajp-pilot-kb`), som läser in sajten till kunskapsbasen bakom chatten, släpps in i `src/app/robots.ts`. Vid lansering, när kunden godkänt innehållet och domänen livrustning.se pekats om från Wix, sätt miljövariabeln `INDEXERA=ja` i Vercel-projektet och deploya igen.
