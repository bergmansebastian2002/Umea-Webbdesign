# Bildkällor - Livrustning

Kursfotona kommer från Livrustning AB:s egna kanaler och hämtades 2026-09-18 på uppdrag av kunden. Sedan 2026-11-19 finns också bilder som kunden själv levererat (se tabellen); flera av dem är miljö- och produktbilder som kunden tagit fram, och de används som de är. Originalen ligger i `bilder/`, de färdiga webp-filerna i `src/bilder/` (skapas med `npm run bilder`). Exakta källänkar finns i `scripts/bildkallor.json`.

| Fil i src/bilder | Källa |
|---|---|
| kurs-kontor | Livrustnings Facebooksida, kursfoto 2019-2022 |
| logga-ntba-ljus-botten, logga-ntba-mork-botten, src/app/icon.png, src/app/apple-icon.png | Nice To Be Alives logga och hjärta från nicetobealive.se 2026-11-22 (`bilder/logga-nicetobealive.png`, `bilder/ikon-nicetobealive.png`), se `loggor()` i `scripts/bilder.mjs` |
| ehlr-event-sal, instruktorsutbildning, hjartstartare-i-hand, hjartstartarpaket-kontor | Levererade av kunden 2026-11-19. Graderas inte (skyltar och hjärtstartare ska ha rätt färg), bara skalning och webp |
| praktisk-traning-stor, instruktorsutbildning-staende | Samma motiv som tidigare, omräknade 2026-11-25 i `scripts/bilder.mjs`: slutbilden på startsidan uppskalad till 2200 px (Lanczos + lätt skärpa), och toppbilden på Så går det till beskuren stående (4:5) ur den AI-uppskalade originalbilden |
| ehlr-traning-kontor | AI-bild levererad av Sebbe 2026-11-25 (deltagare och instruktör övar HLR med hjärtstartare på kontor). Ersätter hjartstartare-grupp på Utbildningar. Ograderad, bara skalning och webp |
| hjartstartarpaket-spanien, hjartstartarpaket-hemma-familj | AI-bilder levererade av Sebbe 2026-12-15 (hjärtstartare på hallbänk; familj vid middagsbordet med hjärtstartaren på skänken). Används på paketsidorna Spanien och Hemma, på eHLR-Familj och på Utbildningar (ersätter kundens hallbilder hjartstartare-hemma och hjartstartare-spanien, borttagna 2026-12-15). Ograderade, bara skalning och webp |
| hjartstartarpaket-utomhus | AI-bild levererad av Sebbe 2026-11-24 (grönt utomhusskåp på husfasad). Ograderad, bara skalning och webp |
| johnny-sundin, peter-jonsson | Porträtten ur kundens underlag (PDF 2026-11-19), 291 px breda: visas små |
| kunder/* (elva kundloggor) | Nio från nicetobealive.se (kundens egen sajt), Svenska kyrkan och Folkbildningsrådet som SVG från deras egna webbplatser, 2026-11-20. Egna färger; den vita bakgrunden görs genomskinlig i `scripts/bilder.mjs`. Folkbildningsrådets vita SVG får deras vinröda #980048 |
| *-utan-logga | Samma bilder som raderna ovan, men med loggor och tryck på personernas kläder borttagna 2026-12-12 på Sebbes begäran. Görs av `scripts/ta-bort-loggor.py`; originalen ligger kvar i `bilder/` |

**Borttaget 2026-12-15:** alla bilder som ingen sida använde, både webp-filerna och originalen: de övriga Facebookfotona, kundens två kursfoton "Träning på plats" (och de uppskalade versionerna), instruktorsutbildning-skarp, sakerhetsdag-kollage som färdig bild (originalet ligger kvar för `scripts/sakerhetsdag-bildspel.py`), de gamla Livrustningsloggorna, Reco-märket och hallbilderna hjartstartare-hemma/-spanien. De finns kvar i git-historiken. Källänkarna i `scripts/bildkallor.json` är orörda.

Graderingen (samma på alla foton, se `scripts/bilder.mjs`): färgsticket neutraliseras per bild (gråvärld, högst ±12 %), sedan mättnad 0,72, lyfta skuggor, matt svärta i bläckfärg och 14 % magenta i mjukt ljus. Byt alltid filnamn när ett motiv byts, skriv aldrig över samma sökväg på en publicerad sajt (bilder cachas per URL).

**Att stämma av med Livrustning:** att personerna på kursfotona är okej med att synas på hemsidan (bilderna är redan publicerade på Livrustnings Facebook).

**Saknas från kunden (2026-11-19):** nya bilder till sidan eHLR och eFörstaHjälpen (meningen i underlaget är avklippt), en andra hemmabild till Hjärtstartarpaket hemma samt kundloggorna till startsidan (namnen står i text tills filerna finns).
