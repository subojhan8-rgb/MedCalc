# Medicinsk kvalitet, användning och rättigheter

## Avsett ändamål i utbildningsversionen

MedicinGuiden visar hur beräkningar och kriterier fungerar i fiktiva övningsfall. Undvik verkliga patientvärden. Resultat, färggrupper och journalutkast är övningsmaterial. De ska inte användas för triage, patientdiagnostik, ordination, behandling eller journalföring i vården. Vid akut fara i Sverige, ring 112.

De två interaktiva diagnostiska definitionerna avser Sepsis-3 och KDIGO vid akut njurskada hos vuxna. De förutsätter att användaren kan bedöma de bakomliggande fynden. Screening, klassifikation och riskmodeller har andra syften. Flera modeller har olika versioner och nationella anpassningar. Diagnostik och medicinska beslut får aldrig vila på de här exemplen.

## Vad som har kontrollerats

- [Statuslistan](STATUS.md) visar enskilda verktyg och tekniska jämförelsekällor. I appen anges även primärpublikationer som vidare läsning där sådana identifierats. Det angivna kontrolldatumet avser jämförelse med tekniska referenser. Åtkomst till hela originalpublikationer, aktuella svenska vårdprogram och flera riktlinjesidor var begränsad under arbetet.
- Formlerna är självständigt implementerade. De tekniska källorna omfattar bland annat [MedCalc-Bench Verified](https://github.com/nikhilk7153/MedCalc-Bench-Verified), [MIT-LCP MIMIC](https://github.com/MIT-LCP/mimic-code), [CRAN](https://cran.r-project.org/), [VitalDB](https://github.com/vitaldb/medcalc), [Caliper](https://github.com/NahButch/caliper-mcp), [Heval](https://github.com/radioxoma/heval) och [rheumtools](https://github.com/fragla/rheumtools). Sekundära implementationer kan innehålla fel. En del har standardvärden för okända fynd. MedicinGuiden kräver i stället att alla efterfrågade uppgifter lämnas innan ett slutresultat visas.
- Tester omfattar syntetiska räkneexempel, tomma och felaktiga fält, enhetsbyte, poängskalornas ändpunkter samt utvalda gränser och motexempel. Alla kombinationer av biologiska variabler och alla kliniska trösklar är inte verifierade. Inmatningsintervall är tekniska spärrar och ska inte tolkas som normalintervall.
- Oberoende medicinsk granskning, fullständig kontroll av referenslänkar och rättigheter samt validering i avsedd svensk vårdmiljö återstår. Inga patienter, personnummer, testjournaler eller träningsdata har importerats.

## Innan klinisk användning övervägs

Detta är en preliminär bedömning, daterad 13 december 2026. Aktuell rättstext och vägledning behöver verifieras i sin helhet av ansvarig aktör. Ingen myndighet har godkänt denna produkt.

1. Beskriv faktiska användare, patientgrupper, medicinska påståenden, gränssnitt, journalfunktion och vilka beslut resultaten är tänkta att påverka. En utbildningsetikett ensam avgör inte produktens rättsliga status. Den ursprungliga ambitionen att använda patientdata för diagnostik, riskbedömning och fortsatt utredning kan innebära medicinteknisk programvara.
2. Pröva avsett ändamål mot [EU-förordning 2017/745, MDR](https://eur-lex.europa.eu/eli/reg/2017/745/oj), särskilt artiklarna 2, 5 och 10 samt bilaga VIII, regel 11. Programvara som lämnar information för diagnostiska eller terapeutiska beslut tillhör normalt klass IIa enligt regeln. Konsekvenser som allvarlig försämring eller kirurgiskt ingrepp kan medföra IIb och död eller irreversibel försämring kan medföra III. Särskilda regler gäller övervakning. Bedöm även om någon funktion utifrån sitt syfte och användningen av provsvar omfattas av [IVDR, EU 2017/746](https://eur-lex.europa.eu/eli/reg/2017/746/oj). Ingen slutlig klass har fastställts.
3. Läs senaste versionen av MDCG 2019-11 om kvalificering och klassificering och MDCG 2020-1 om klinisk respektive prestandautvärdering i [kommissionens vägledningsbibliotek](https://health.ec.europa.eu/medical-devices-sector/new-regulations/guidance-mdcg-endorsed-documents-and-other-guidance_en). Stäm av svensk kompletterande lagstiftning, däribland lag (2021:600), och krav för nationella medicinska informationssystem med [Läkemedelsverket](https://www.lakemedelsverket.se/).
4. Utse ansvarig tillverkare. Vid tillämpliga krav behövs bland annat kvalitetsledning, riskhantering, användbarhet, cybersäkerhet, ändringskontroll, teknisk dokumentation, klinisk utvärdering, bedömning av överensstämmelse, eventuellt anmält organ, registrering, CE-märkning och uppföljning. Kostnadsfri och öppen distribution ger inte i sig undantag.
5. Utred GDPR, svensk patientdatalagstiftning, vårdgivarens ansvar och behov av konsekvensbedömning. Lokala beräkningar minskar dataöverföringen men eliminerar inte risker med urklipp, utskrift, delade enheter och skärmdumpar.

## Kontroll före tillägg av instrument

För varje instrument ska ansvarig kontrollera vem som äger frågetext, översättning, diagram, namn och elektronisk användning. Dokumentera tillåtet användningsområde, version, källadress, rättighetsinnehavare, datum och eventuellt skriftligt tillstånd. Offentligt åtkomliga formulär är inte automatiskt fria att återpublicera eller översätta. Instrument med oklara villkor ska hållas utanför appen. Första versionen innehåller inga kopior av exempelvis MMSE, MoCA eller psykiatriska frågeformulär.

| Material | Börja hos utgivaren eller rättighetsinnehavaren |
|---|---|
| MoCA | [MoCA Cognition](https://www.mocatest.org/) |
| MMSE och MMSE-2 | [PAR](https://www.parinc.com/) |
| DSM | [American Psychiatric Association](https://www.psychiatry.org/psychiatrists/practice/dsm) |
| ICD | [WHO ICD](https://icd.who.int/) |
| NEWS2 | [Royal College of Physicians](https://www.rcp.ac.uk/) |
| Clinical Frailty Scale | [Dalhousie University](https://www.dal.ca/sites/gmr/our-tools/clinical-frailty-scale.html) |
| MUST | [BAPEN](https://www.bapen.org.uk/) |
| MNA | [MNA](https://www.mna-elderly.com/) |

Källkod, typsnitt, återanvändning av data och medicinska instrument har skilda villkor. MedCalc-Bench Verified uppger CC BY-SA 4.0 för sitt material. Beräkningar och beskrivningar har formulerats separat för appen. Inga patientfall eller datamängder därifrån följer med. Licensmeddelanden för distribuerade programbibliotek finns i [third-party.txt](public/third-party.txt) och för typsnitten i [Inter](public/inter-LICENSE.txt) och [Manrope](public/manrope-LICENSE.txt).
