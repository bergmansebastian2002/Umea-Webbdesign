# Session Log - 2026-12-15

## Session Summary
Livrustnings sajt (Nice To Be Alive AB, `kunder/livrustning`) har fått två nya AI-bilder
från Sebbe: en hjärtstartare på en hallbänk (Spanien) och en familj vid middagsbordet med
hjärtstartaren på skänken (Hemma). De används nu på paketsidorna Spanien och Hemma, på
korten under Köp hjärtstartare, på eHLR-Familj och på eHLR-Familj-raden på Utbildningar.
Därefter togs alla bilder bort som ingen sida använde. Allt är mergat till `main` (PR #77,
#78, #79, #80) och fört över till `development` (PR #81), och bildbytena är deployade till
livrustning.vercel.app. Vercel-projektet visade sig vara kopplat till GitHub sedan samma dag
men utan Root Directory, vilket gav tomma produktionsdeployer. Produktionen återställdes,
Root Directory sattes till `kunder/livrustning` och README:n rättades. Sist fick projektet en
Ignored Build Step, så att merges som inte rör Livrustning inte bygger om sajten.

## What Changed

| Ändring | main | development | Deploy |
|---|---|---|---|
| Nya bilder på paketsidorna Spanien och Hemma | PR #77 (`3d09361`) | PR #81 (`3e404a4`) | `livrustning-32ge0d552` |
| Nya bilder på eHLR-Familj och Utbildningar | PR #78 (`23ab211`) | PR #81 (`a27dbe5`) | `livrustning-4drnkn3f4` |
| Alla oanvända bilder borttagna | PR #79 (`8c07ee5`) | PR #81 (`a40380c`, `71a7a06`) | Ingen deploy behövs (ingen synlig ändring) |
| Sessionslogg | PR #80 (`076844d`) | PR #81 (`22440dc`) | - |
| README om Vercels git-koppling och Root Directory, rättad logg | PR #87 (`119b715`) | PR #88 | Git-bygge av `0169686`: `livrustning-hap3rf0t2`, därefter automatiskt av `119b715`: `livrustning-ptnsjh3ql` |
| Ignored Build Step i Vercel, dokumenterad i README | PR #91 (`e3fa825`) | PR #92 | Git-bygge `livrustning-hugje5llj`, sedan CLI från repots rot `livrustning-cjtzen7zv` |
| Sebbes Gaffla-logg (`2026-12-15-session-log-2.md`) | PR #95 (cherry-pick av `fead859`) | PR #86 (Sebbes egen) | Ingen: bara en logg. Livrustnings bygge stoppades av Ignored Build Step |

### Files Created
- `kunder/livrustning/bilder/hjartstartarpaket-spanien.webp`, `hjartstartarpaket-hemma-familj.webp` - Sebbes original.
- `kunder/livrustning/src/bilder/hjartstartarpaket-spanien.webp`, `hjartstartarpaket-hemma-familj.webp` - skalade webp (1448x1086), ograderade.
- `session-logs/2026-12-15-session-log.md` - denna logg.

### Files Modified
- `kunder/livrustning/src/lib/hjartstartare.ts` - nya bilder och utsnitt (`fokus`) för Hemma och Spanien, ny alt-text för familjebilden.
- `kunder/livrustning/src/app/[sprak]/kop-hjartstartare/page.tsx` - utsnitten på korten centrerade (bilderna är 4:3 som korten).
- `kunder/livrustning/src/app/[sprak]/utbildningar/ehlr-familj/page.tsx` - familjebilden (utsnitt 76 %) och Spanienbilden (100 %).
- `kunder/livrustning/src/app/[sprak]/utbildningar/page.tsx` - familjebilden på eHLR-Familj-raden.
- `kunder/livrustning/scripts/bilder.mjs` - nya bilder in; borttagna bilder, `reco()` och `LJUS` ut. `FOTON` innehåller bara `kurs-kontor`.
- `kunder/livrustning/BILDKALLOR.md` - nya rader, borttagna rader och en notis om vad som togs bort.
- `kunder/livrustning/README.md` - avsnittet Driftsättning: git-kopplingen med Root Directory `kunder/livrustning` sköter deployerna; Ignored Build Step; CLI-deploy från repots rotmapp och `vercel promote` som reserv.

### Files Moved/Deleted
- 52 bildfiler borttagna (webp, json-sidofiler och original): hallbilderna `hjartstartare-hemma`/`-spanien`, de oanvända Facebookfotona (allt utom `kurs-kontor`), Träning på plats 1/2 med uppskalade versioner, `instruktorsutbildning-skarp`, den färdiga `sakerhetsdag-kollage`, `logga-ljus-botten`/`logga-mork-botten`, `bilder/logga.png` samt Reco-märket. Allt finns kvar i git-historiken.

## Decisions Made
- **Nya filnamn i stället för att skriva över:** bilder cachas per URL (regel i `BILDKALLOR.md`).
- **Utsnitt mot hjärtstartaren:** paketsidans första bild är kvadratisk, så utsnittet flyttades åt höger (Hemma 90 %, Spanien 88 %). På Hemma klipps pappan och pojken bort; mamman, dottern, hunden och hjärtstartaren syns. På eHLR-Familj (4:5) ligger utsnittet på 76 %, så att både mammans ansikte och hela hjärtstartaren syns.
- **Utbildningar fick också familjebilden:** raden eHLR-Familj hade samma gamla hallbild.
- **Kvar trots borttagningen:** `kurs-kontor` (används på Säkerhetsdagen), originalet `sakerhetsdag-kollage.jpg` (källa för `scripts/sakerhetsdag-bildspel.py`) och originalen som `scripts/ta-bort-loggor.py` läser. `scripts/bildkallor.json` (källänkar) är orörd.
- **Överföring till `development` med cherry-pick:** dagens commits gjordes mot `main`. `kunder/livrustning` var identisk i båda grenarna före dem, så de plockades rakt ovanpå `development` (PR #81) i stället för att slå ihop grenarna.
- **Root Directory `kunder/livrustning` och ramverk Next.js i Vercel (via API):** git-kopplingen behölls i stället för att tas bort, eftersom den nu deployar automatiskt vid varje merge till `main` och ger förhandsdeployer för andra grenar.
- **Ignored Build Step `git diff --quiet "${VERCEL_GIT_PREVIOUS_SHA:-HEAD^}" HEAD -- .` (via API):** körs i Root Directory och jämför mot förra deployen av samma gren, så att flera commits i en push räknas. Kan föregående commit inte läsas (grund kloning) avslutas kommandot med fel och sajten byggs ändå, det säkra hållet. Provat lokalt mot #89 (bara logg: hoppa över), #87 och #77 (bygg).
- **Bara logg-commiten från PR #86 till `main`:** samma princip som `release/gaffla`, så att osläppta ändringar i `development` inte följer med.
- **Sista deployen med CLI från repots rotmapp:** för att pröva README:ns instruktion med Root Directory satt. Den fungerade (Next.js 16.3.5, 50 sidor).
- **Deploy med Vercel CLI från den här miljön:** en Vercel-token sparades som nätverkshemlighet för `api.vercel.com` i Sebbes Default-miljö. Deployen körs med `VERCEL_ORG_ID=team_qCBzm5hLMbtfbFzoTzWpA30J`, `VERCEL_PROJECT_ID=prj_lgoImvM65IuAp6M9u8PF0vHQLDNG` och `vercel deploy --prod --yes --token proxyinjected` (proxyn byter in den riktiga tokenen; CLI:t godtar inget bindestreck i värdet).

## Context & Discussion
- Efter PR #77 syntes inget på sajten, eftersom projektet då bara deployades med CLI. Kl. 12:53 svensk tid kopplades Vercel-projektet till GitHub-repot med `main` som produktionsgren, men utan Root Directory. Därefter gav varje merge till `main` (#78, #79, #80, #82 och Gaffla-mergen #85) en produktionsdeploy av repots rotmapp: klar på under en sekund, utan någon Next.js-app, och livrustning.vercel.app pekade om till den.
- Upptäckt när README:n skulle rättas. Åtgärd: Root Directory och ramverk sattes via API:t, `livrustning-4drnkn3f4` promotades tillbaka, och ett nytt git-bygge av `main` (`0169686`) gick igenom med Next.js 16.3.5 och 50 sidor. Det bygget, `livrustning-hap3rf0t2`, är nu produktion. Projektet står inte i rollback-läge, så automatisk domänkoppling är på.
- Sist mergades Sebbes PR #86 (Gaffla-loggen) till `development`. Till `main` fördes bara logg-commiten över (#95), eftersom grenen bygger på `development` med osläppta ändringar (t.ex. Ruccola). Ingen deploy gjordes: ingen sajt ändrades. Tokenen når bara projektet `livrustning`, så Gaffla och byråsajten kunde inte deployas eller kontrolleras härifrån.
- Sidorna kunde inte öppnas härifrån (nätverket släpper bara fram `api.vercel.com`, inte `livrustning.vercel.app`). Deployerna kontrollerades via API:t: status, byggloggar och vilken deploy livrustning.vercel.app pekar på.

## Open Threads
- **Vercel-token:** sparad i Default-miljön. Utgångsdatumet går inte att läsa med tokenen själv (API:t svarar forbidden). Nästa steg: Sebbe kontrollerar det under Account Settings → Tokens och förnyar vid behov.
- Löst från 2026-12-04: Träning på plats 1/2 är nu borttagna.
- Löst i sessionen: dagens ändringar är förda över till `development` (PR #81).
- Löst i sessionen: README och Vercel stämmer överens; Root Directory är satt och produktionen är återställd.
- Löst i sessionen: CLI-deploy från repots rotmapp fungerar med Root Directory satt.
- Löst i sessionen: merges som inte rör Livrustning bygger inte längre om sajten (Ignored Build Step).

## Cross-Project Handoffs
- None this session.

## Current State After This Session
livrustning.vercel.app visar `livrustning-cjtzen7zv` (CLI från repots rot, `main` `e3fa825`).
Varje merge till `main` som rör `kunder/livrustning` deployas automatiskt; övriga hoppas över. `kunder/livrustning` och `session-logs` (med båda dagens loggar) är
identiska i `main` och `development`, och inga PR:er är öppna.
`src/bilder/` innehåller bara bilder som någon sida använder.

<!-- session-state
date: 2026-12-15
type: kundsajt-bildandringar
files_created:
  - kunder/livrustning/bilder/hjartstartarpaket-spanien.webp
  - kunder/livrustning/bilder/hjartstartarpaket-hemma-familj.webp
  - kunder/livrustning/src/bilder/hjartstartarpaket-spanien.webp
  - kunder/livrustning/src/bilder/hjartstartarpaket-hemma-familj.webp
  - session-logs/2026-12-15-session-log.md
files_modified:
  - kunder/livrustning/src/lib/hjartstartare.ts
  - kunder/livrustning/src/app/[sprak]/kop-hjartstartare/page.tsx
  - kunder/livrustning/src/app/[sprak]/utbildningar/ehlr-familj/page.tsx
  - kunder/livrustning/src/app/[sprak]/utbildningar/page.tsx
  - kunder/livrustning/scripts/bilder.mjs
  - kunder/livrustning/BILDKALLOR.md
  - kunder/livrustning/README.md
files_deleted: 52
decisions_made: 10
open_threads: 1
handoffs_pending: []
priority_changes: false
status_updated: false
goals_updated: "skipped -- projektet har ingen GOALS.md och sessionen var bildändringar"
next_session_focus: "Nästa önskemål på Livrustning; kontrollera Vercel-tokenens utgångsdatum"
session-state -->
