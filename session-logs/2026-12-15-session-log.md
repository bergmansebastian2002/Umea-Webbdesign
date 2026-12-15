# Session Log - 2026-12-15

## Session Summary
Livrustnings sajt (Nice To Be Alive AB, `kunder/livrustning`) har fått två nya AI-bilder
från Sebbe: en hjärtstartare på en hallbänk (Spanien) och en familj vid middagsbordet med
hjärtstartaren på skänken (Hemma). De används nu på paketsidorna Spanien och Hemma, på
korten under Köp hjärtstartare, på eHLR-Familj och på eHLR-Familj-raden på Utbildningar.
Därefter togs alla bilder bort som ingen sida använde. Allt är mergat till `main` (PR #77,
#78, #79, #80) och fört över till `development` (PR #81), och bildbytena är deployade till
livrustning.vercel.app.

## What Changed

| Ändring | main | development | Deploy |
|---|---|---|---|
| Nya bilder på paketsidorna Spanien och Hemma | PR #77 (`3d09361`) | PR #81 (`3e404a4`) | `livrustning-32ge0d552` |
| Nya bilder på eHLR-Familj och Utbildningar | PR #78 (`23ab211`) | PR #81 (`a27dbe5`) | `livrustning-4drnkn3f4` |
| Alla oanvända bilder borttagna | PR #79 (`8c07ee5`) | PR #81 (`a40380c`, `71a7a06`) | Ingen deploy behövs (ingen synlig ändring) |
| Sessionslogg | PR #80 (`076844d`) | PR #81 (`22440dc`) | - |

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

### Files Moved/Deleted
- 52 bildfiler borttagna (webp, json-sidofiler och original): hallbilderna `hjartstartare-hemma`/`-spanien`, de oanvända Facebookfotona (allt utom `kurs-kontor`), Träning på plats 1/2 med uppskalade versioner, `instruktorsutbildning-skarp`, den färdiga `sakerhetsdag-kollage`, `logga-ljus-botten`/`logga-mork-botten`, `bilder/logga.png` samt Reco-märket. Allt finns kvar i git-historiken.

## Decisions Made
- **Nya filnamn i stället för att skriva över:** bilder cachas per URL (regel i `BILDKALLOR.md`).
- **Utsnitt mot hjärtstartaren:** paketsidans första bild är kvadratisk, så utsnittet flyttades åt höger (Hemma 90 %, Spanien 88 %). På Hemma klipps pappan och pojken bort; mamman, dottern, hunden och hjärtstartaren syns. På eHLR-Familj (4:5) ligger utsnittet på 76 %, så att både mammans ansikte och hela hjärtstartaren syns.
- **Utbildningar fick också familjebilden:** raden eHLR-Familj hade samma gamla hallbild.
- **Kvar trots borttagningen:** `kurs-kontor` (används på Säkerhetsdagen), originalet `sakerhetsdag-kollage.jpg` (källa för `scripts/sakerhetsdag-bildspel.py`) och originalen som `scripts/ta-bort-loggor.py` läser. `scripts/bildkallor.json` (källänkar) är orörd.
- **Överföring till `development` med cherry-pick:** dagens commits gjordes mot `main`. `kunder/livrustning` var identisk i båda grenarna före dem, så de plockades rakt ovanpå `development` (PR #81) i stället för att slå ihop grenarna.
- **Deploy med Vercel CLI från den här miljön:** en Vercel-token sparades som nätverkshemlighet för `api.vercel.com` i Sebbes Default-miljö. Deployen körs med `VERCEL_ORG_ID=team_qCBzm5hLMbtfbFzoTzWpA30J`, `VERCEL_PROJECT_ID=prj_lgoImvM65IuAp6M9u8PF0vHQLDNG` och `vercel deploy --prod --yes --token proxyinjected` (proxyn byter in den riktiga tokenen; CLI:t godtar inget bindestreck i värdet).

## Context & Discussion
- Efter PR #77 syntes inget på sajten: en merge till `main` startar ingen deploy. Enligt Vercels API är projektet ändå kopplat till GitHub-repot med `main` som produktionsgren, men alla deployer har kommit från CLI.
- Sidorna kunde inte öppnas härifrån (nätverket släpper bara fram `api.vercel.com`, inte `livrustning.vercel.app`). Deployerna kontrollerades via API:t: READY, kopplade till livrustning.vercel.app, och de nya bildfilerna finns med.

## Open Threads
- **README och Vercel säger olika saker:** `kunder/livrustning/README.md` säger att projektet inte är git-kopplat, men Vercel visar en GitHub-koppling som aldrig har startat någon deploy. Nästa steg: bestäm om kopplingen ska användas (rätt rotmapp i Vercel) eller tas bort, och rätta README:n.
- **Vercel-token:** sparad i Default-miljön. Kontrollera utgångsdatumet och förnya den vid behov.
- Löst från 2026-12-04: Träning på plats 1/2 är nu borttagna.
- Löst i sessionen: dagens ändringar är förda över till `development` (PR #81).

## Cross-Project Handoffs
- None this session.

## Current State After This Session
`main` är deployad till livrustning.vercel.app med de nya bilderna. `kunder/livrustning` och
`session-logs` är identiska i `main` och `development`, och inga PR:er är öppna.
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
files_deleted: 52
decisions_made: 6
open_threads: 2
handoffs_pending: []
priority_changes: false
status_updated: false
goals_updated: "skipped -- projektet har ingen GOALS.md och sessionen var bildändringar"
next_session_focus: "Reda ut Vercels git-koppling mot README; nästa önskemål på Livrustning"
session-state -->
