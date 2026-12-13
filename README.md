# MedicinGuiden – Medicinska kalkylatorer och kliniska kriterier

[Öppna MedicinGuiden](https://subojhan8-rgb.github.io/MedCalc/) · [Installera appen](https://subojhan8-rgb.github.io/MedCalc/#/app) · [Se alla verktyg och återstående arbete](STATUS.md)

MedicinGuiden är ett svenskt utbildningsprojekt för fiktiva övningsfall. **Använd inga verkliga patientuppgifter.** Oberoende medicinsk granskning saknas. Beräkningarna får inte ligga till grund för vårdbeslut eller verklig journalföring. [Läs om källor, villkor och regulatoriska frågor](MEDICINSK-KVALITET.md).

## Installera på telefonen

Det går att använda appen utan konto, terminal eller betalning. På datorn kan du öppna [installationsguiden med QR-kod (PDF)](docs/MedicinGuiden-installation.pdf) och skanna koden med mobilkameran.

1. Öppna [installationssidan](https://subojhan8-rgb.github.io/MedCalc/#/app) i telefonens egen webbläsare.
2. **På iPhone och iPad** använder du Safari. Tryck på Dela, välj Lägg till på hemskärmen och aktivera Öppna som webbapp om alternativet visas. Tryck på Lägg till.
3. **På Android** använder du Chrome. Välj Installera MedicinGuiden om knappen visas. Annars öppnar du menyn med tre prickar, väljer Lägg till på startskärmen och sedan Installera.
4. Öppna MedicinGuiden med den nya ikonen medan du är uppkopplad. Vänta tills appen visar Tillgänglig offline. Öppna ett övningsfall i flygplansläge för att kontrollera att appen fungerar på din enhet.

I Chrome och Edge på datorn finns installation i adressfältet eller webbläsarens meny. På Mac kan du välja Arkiv och Lägg till i Dock i Safari. Lokala favoriter kan skilja sig mellan en installerad app och webbläsaren.

## Använd verktygen

- Sök på namn, förkortning, symtom eller användningsområde. På datorn kan du trycka på snedstreck för att söka och använda piltangenterna och Enter.
- Stjärnan sparar ett verktyg på din enhet. Senast använda innehåller högst tolv verktyg. Historiken kan rensas.
- Ange fiktiva värden med komma eller punkt. Där enheten har en pil kan du byta enhet. En ny tryckning på ett valt Ja eller Nej tar bort svaret. Tomma svar blockerar slutsumman.
- Välj Spara PDF och använd enhetens utskriftsdialog. På iOS kan du öppna förhandsvisningen och välja Dela och Spara i Filer. Funktionen beror på enhet och webbläsare.
- Kopiera länk delar en tom kalkylator. Kopiera till journal skapar ett utkast för en övning. Undvik att lägga texten i en riktig journal.
- Alla verktyg räknar lokalt. Appen lagrar tema, verktygs-ID och programfiler. Svar och beräkningsresultat lagras inte av appen. Externa referenser kräver internet. Operativsystemets urklipp, PDF-filer, säkerhetskopior och utskrifter hanteras utanför appen.

## Ändra text på GitHub utan terminal

1. Öppna [projektet på GitHub](https://github.com/subojhan8-rgb/MedCalc) och logga in som ägare. Välj fliken **Code**.
2. Öppna [src/main.tsx](src/main.tsx) för startsidan eller [src/Install.tsx](src/Install.tsx) för installationshjälpen. Välj pennan **Edit this file**. Använd webbläsarens sökning för att hitta den text du vill ändra.
3. Ändra bara själva texten. Låt taggar, citattecken och parenteser stå kvar. Klicka på **Commit changes** och skriv en kort beskrivning. Välj gärna alternativet att skapa en ny gren och ett ändringsförslag, en så kallad pull request. Granska skillnaden och välj **Merge pull request** när du är nöjd. Du kan också be Codex göra och testa ändringen i MedCalc.
4. När ändringen finns på huvudgrenen **main** börjar publiceringen. Öppna [Actions](https://github.com/subojhan8-rgb/MedCalc/actions/workflows/pages.yml) och välj den senaste körningen av **MedicinGuiden**. Kontrollera att alla tre jobb, inklusive **public-test**, är gröna. Det sista öppnar webbplatsen utan konto, kontrollerar Chromes installationskrav och provar en beräkning med och utan nätverk.
5. Stäng öppna appfönster och flikar. Öppna appen med internet och starta vid behov om den en gång till så att den nya offlineversionen tar över. Du behöver normalt inte installera om webbappen.

GitHub kan samtidigt köra sin standardpublicering från huvudgrenen. Den kan tillfälligt visa ett laddningsmeddelande under en uppdatering. Under [Settings → Pages](https://github.com/subojhan8-rgb/MedCalc/settings/pages) är **GitHub Actions** som *Source* lämpligt för att bara publicera det testade bygget. Arbetsflödet finns redan. Vid fel kan du köra om senaste lyckade versionen i Actions och återställa felaktig ändring med **Revert** på ett sammanslaget ändringsförslag.

## Lägg till en kalkylator

Du kan ge Codex ett uppdrag i stil med ”Lägg till [namn och version] i MedCalc. Kontrollera medicinska källor och rättigheter, lägg in oberoende testfall inklusive gränser och saknade värden, uppdatera STATUS och visa mig ändringen före publicering.” Ange gärna den riktlinje som ska användas. Använd aldrig en riktig patientjournal som testfall.

För utvecklaren gäller följande arbetsgång.

1. Välj typ och permanent ID. Beskriv population, indikation, undantag, felkällor och källversion. Spara vilken formel och vilka enheter som faktiskt verifierats. Återge inga skyddade formulär utan rättigheter.
2. Lägg verktyget i en modul i [src/medical](src/medical). Använd modellen i [model.ts](src/medical/model.ts) och registrera nya moduler i [catalog.ts](src/catalog.ts). Använd enhetens omräkningsfaktor till grundvärdet. Gränser i formulär är tekniska ingångsvillkor. Medicinska gränser ska härledas ur den angivna modellen.
3. Lägg ett förväntat räkneexempel i [tests/cases.ts](tests/cases.ts). Testa gränser och motexempel i [tests/medical.test.ts](tests/medical.test.ts). Lägg till egna webbläsarprov för nya typer av interaktion.
4. Koppla önskemålet i [scripts/status.ts](scripts/status.ts) och kör `npm run status`. Kontrollera att checklistan är rätt och att inga felaktiga granskningspåståenden förekommer. Kör alla tester före publicering.

## Teknisk miljö

React, TypeScript, Vite, Tailwind CSS och Capacitor. Inga API-nycklar, databaser eller betaltjänster behövs för webbappen. Node 24 och npm används i CI. I kodkatalogen kan en utvecklare köra följande.

```sh
npm ci
npm test
npm run build
npm run test:e2e
npm run dev -- --port 5173
```

Playwright använder systemets Chromium i molnmiljön. På en dator som saknar Chromium används `npx playwright install chromium`. GitHub Actions använder Chrome. Installationsdialogen och fristående läge simuleras i vissa tester. Fysisk enhetstestning, medicinsk granskning och fullständig WCAG-revision återstår.

## Android och iOS

[Arbetsflödet Mobilappar](https://github.com/subojhan8-rgb/MedCalc/actions/workflows/mobile.yml) genererar plattformsprojekt från den låsta Capacitor-versionen. Öppna en grön körning för att hitta dess **Artifacts**. GitHub kräver inloggning för dessa tillfälliga testfiler. Använd webbappen för installation utan konto. Efter bygget provas start på en virtuell Android-telefon och i en iPhone-simulator. Arbetsflödet sparar skärmbilder och söker efter appens färger i startvyn för att upptäcka till exempel en vit skärm. Detta enkla starttest täcker inte hela appen.

- Androidprojektet skapas med `npm run mobile:android`. JDK 21, Android SDK 36 och Gradle-wrappern används för APK. Testpaketet har en testsignatur som kan bytas mellan byggen. Det är ingen uppdateringsbar butiksversion.
- iOS-projektet skapas med `npm run mobile:ios`. Xcode på Mac krävs för att bygga det. Simulatorpaketet fungerar bara i simulator. Installation av den fristående webbappen i Safari fungerar utan Xcode.
- Ändra [capacitor.config.json](capacitor.config.json) och [scripts/mobile.mjs](scripts/mobile.mjs) för bestående plattformsändringar. Genererade mappar ingår inte i Git. Båda apparna får samma lokala filer som webbbygget. Publicering via App Store eller Google Play kräver egna utvecklarkonton, signering, granskning av produktens ändamål och butikernas godkännande.

## Koppla en egen domän senare

1. Skaffa en domän. Välj gärna en underdomän som `www`. Verifiera domänägarskapet hos GitHub enligt [GitHubs instruktioner](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages).
2. Gå till **Settings → Pages → Custom domain** i projektet. Ange det riktiga värdnamnet och välj **Save**.
3. Hos din domänleverantör skapar du en CNAME-post för `www` med målet `subojhan8-rgb.github.io` utan snedstreck eller projektnamn. För själva huvuddomänen följer du [GitHubs aktuella DNS-anvisningar](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
4. Vänta på DNS-kontroll och certifikat. Aktivera **Enforce HTTPS**. Kontrollera med ett privat webbläsarfönster. Uppdatera länkarna i handboken, statusgeneratorn och [src/platform.ts](src/platform.ts). En ny domän har egen offlinecache och egna lokala favoriter.
