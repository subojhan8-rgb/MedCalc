import {
  caliper,
  type Tool,
  type Result,
  number as n,
  choice,
  age,
  sex,
  weight,
  glucose,
  na,
  creat,
  plt,
  bili,
  inr,
  hr,
  sbp,
  albumin,
  urea,
  rr,
  score,
  scoreField as p,
  item as y,
  bench,
  cran,
  vital,
  pub,
  mimic,
} from "./model";
const higher = (meaning: string) => () => ({ meaning });
const classes = (x: number, lo: number, hi: number): Omit<Result, "value"> =>
  x <= lo
    ? { meaning: "Låg risk enligt modellen.", tone: "green" }
    : x <= hi
      ? { meaning: "Intermediär risk enligt modellen.", tone: "yellow" }
      : { meaning: "Hög risk enligt modellen.", tone: "red" };
const age65 = p(age, (a) => +(a >= 65));
const group = (label: string, options: string[], start = 0, help?: string) =>
  p(choice(label, options, help), (i) => i + start);
const risk = "Riskmodell",
  screen = "Screening";
const af = [
  p(age, (a) => (a >= 75 ? 2 : +(a >= 65))),
  y("Hjärtsvikt"),
  y("Hypertoni"),
  y("Diabetes mellitus"),
  y("Tidigare stroke, TIA eller systemisk emboli", 2),
  y(
    "Kärlsjukdom",
    1,
    "Tidigare hjärtinfarkt, perifer artärsjukdom eller aortaplack",
  ),
];
const vte =
  "Hos stabila, icke-gravida vuxna med misstänkt venös tromboembolism. Använd inte vid cirkulatorisk instabilitet. En låg poäng utesluter inte trombos.";
const prev = y("Tidigare objektivt verifierad DVT eller lungemboli", 1.5);
const cancer = y(
  "Aktiv cancer",
  1,
  "Pågående behandling, behandling senaste sex månaderna eller palliation",
);
const cardiac =
  "Akut bröstsmärta kräver skyndsam klinisk bedömning med EKG och hjärtmarkörer. En låg poäng utesluter inte infarkt.";
const rf =
  "Hypertoni, diabetes, rökning, hyperlipidemi och hereditet för kranskärlssjukdom.";
const pneumonia =
  "För vuxna med samhällsförvärvad pneumoni. Bedömer prognos efter diagnos. Beakta särskilt hypoxi, samsjuklighet och snabb försämring som kan missas av modellen.";
const curb = [
  y(
    "Nytillkommen förvirring",
    1,
    "Desorientering till person, plats eller tid",
  ),
  p({ ...rr, help: "Minst 30 andetag/min ger en poäng" }, (x) => +(x >= 30)),
  y("Lågt blodtryck", 1, "Systoliskt < 90 eller diastoliskt ≤ 60 mmHg"),
  age65,
];
const gcs = n(
  "Glasgow Coma Scale",
  "poäng",
  3,
  15,
  undefined,
  "Sammanlagd bedömbar GCS",
  true,
);
export const scores: Tool[] = [
  score(
    "cha2ds2-vasc",
    "CHA₂DS₂-VASc",
    0,
    "Bedöm strokerisk vid förmaksflimmer.",
    "af atrial fibrillation stroke tia neurologi flimmer",
    risk,
    [...af, p(sex)],
    9,
    "För vuxna med förmaksflimmer. Äldre modell där kvinnligt kön är en riskmodifierare. Inte för enskilt beslut om antikoagulation. Jämför med aktuell ESC-rekommendation.",
    [
      bench("cha2ds2_vasc_score"),
      vital(1174),
      pub("Lip m.fl., 2010", "19762550"),
    ],
    higher(
      "Högre poäng motsvarar i regel högre tromboembolisk risk. Kön som enda faktor ska bedömas separat.",
    ),
  ),
  score(
    "has-bled",
    "HAS-BLED",
    0,
    "Bedöm blödningsrisk vid förmaksflimmer.",
    "blödning bleeding anticoagulation warfarin",
    risk,
    [
      y("Okontrollerat systoliskt tryck > 160 mmHg"),
      y(
        "Njurpåverkan",
        1,
        "Dialys, njurtransplantation eller kreatinin > 200 µmol/L",
      ),
      y(
        "Leverpåverkan",
        1,
        "Cirros eller bilirubin > 2 gånger övre gränsen tillsammans med ASAT, ALAT eller ALP > 3 gånger gränsen",
      ),
      y("Tidigare stroke"),
      y("Större blödning eller blödningsbenägenhet"),
      y(
        "Instabilt INR",
        1,
        "Exempelvis mindre än 60 % av tiden i målområdet under warfarin",
      ),
      p(age, (a) => +(a > 65)),
      y("Trombocythämmare eller NSAID"),
      y("Alkohol, minst 8 standardglas per vecka"),
    ],
    9,
    "För vuxna med förmaksflimmer. Uppmärksamma påverkbara riskfaktorer. En hög poäng utgör inte ensam skäl att avstå från antikoagulation.",
    [
      bench("has_bled_score"),
      vital(2590),
      caliper("has_bled"),
      pub("Pisters m.fl., 2010", "20299623"),
    ],
    (x) =>
      x >= 3
        ? {
            meaning: "Förhöjd blödningsrisk. Värdera påverkbara faktorer.",
            tone: "orange",
          }
        : { meaning: "Under modellens gräns för förhöjd blödningsrisk." },
  ),
  score(
    "heart",
    "HEART Score",
    0,
    "Värdera kardiell risk vid akut bröstsmärta.",
    "chest pain hjärtinfarkt acs aks",
    risk,
    [
      group(
        "Anamnes",
        ["Svag misstanke", "Måttlig misstanke", "Stark misstanke"],
        0,
        "Hur väl stämmer symtomen med ischemi?",
      ),
      group("EKG", [
        "Normalt",
        "Ospecifik repolarisationsstörning",
        "Betydande ST-sänkning",
      ]),
      p(age, (a) => (a >= 65 ? 2 : +(a >= 45))),
      group(
        "Riskfaktorer",
        ["Inga", "En eller två", "Minst tre eller känd ateroskleros"],
        0,
        rf + " Inkludera även obesitas.",
      ),
      group("Initialt troponin", [
        "Högst övre referensgränsen",
        "Över gränsen till och med 3 × gränsen",
        "Över 3 × gränsen",
      ]),
    ],
    10,
    "För vuxna med misstänkt akut koronart syndrom utan diagnostisk ST-höjning. " +
      cardiac,
    [
      bench("heart_score"),
      cran("RiskScorescvd", "0.2.0", "01_HEART_func"),
      pub("Six m.fl., 2008", "18665203"),
    ],
    (x) => classes(x, 3, 6),
  ),
  score(
    "timi-nstemi",
    "TIMI · NSTEMI",
    0,
    "Skatta händelserisk vid instabil angina eller NSTEMI.",
    "bröstsmärta ua hjärtinfarkt",
    risk,
    [
      age65,
      y("Minst tre koronara riskfaktorer", 1, rf),
      y("Känd kranskärlsstenos ≥ 50 %"),
      y("ASA senaste sju dygnen"),
      y("Minst två anginaepisoder senaste dygnet"),
      y("ST-avvikelse ≥ 0,5 mm"),
      y("Förhöjd hjärtmarkör"),
    ],
    7,
    "Vuxna med instabil angina eller NSTEMI. Avser risk inom 14 dagar. " +
      cardiac,
    [
      vital(5214),
      cran("RiskScorescvd", "0.2.0", "07_TIMIUAN_func"),
      pub("Antman m.fl., 2000", "10938172"),
    ],
    higher(
      "Stigande poäng motsvarar ökande risk för död, infarkt eller akut revaskularisering.",
    ),
  ),
  score(
    "timi-stemi",
    "TIMI · STEMI",
    0,
    "Skatta prognos vid ST-höjningsinfarkt.",
    "hjärtinfarkt bröstsmärta",
    risk,
    [
      p(age, (a) => (a >= 75 ? 3 : a >= 65 ? 2 : 0)),
      y("Diabetes, hypertoni eller angina"),
      p(sbp, (x) => (x < 100 ? 3 : 0)),
      p(hr, (x) => (x > 100 ? 2 : 0)),
      y("Killip-klass II–IV", 2),
      p(weight, (x) => +(x < 67)),
      y("Anterior ST-höjning eller vänstergrenblock"),
      y("Tid till behandling över fyra timmar"),
    ],
    14,
    "Historisk modell för vuxna med STEMI i fibrinolysstudier. Prognosen kan skilja sig vid modern PCI. Beräkning får aldrig fördröja akut bedömning.",
    [vital(5152), pub("Morrow m.fl., 2000", "11044416")],
    higher(
      "Högre poäng indikerar högre 30-dagarsmortalitet i ursprungspopulationen.",
    ),
  ),
  score(
    "crb-65",
    "CRB-65",
    1,
    "Bedöm pneumoni utan ureaprov.",
    "pneumonia hosta feber lunginflammation",
    risk,
    curb,
    4,
    pneumonia,
    [caliper("crb_65"), pub("Lim m.fl., Thorax 2003", "12728155")],
    (x) => classes(x, 0, 2),
  ),
  score(
    "curb-65",
    "CURB-65",
    1,
    "Bedöm svårighetsgrad vid samhällsförvärvad pneumoni.",
    "pneumonia lunginflammation hosta feber dyspné",
    risk,
    [
      curb[0],
      p({ ...urea, help: "Över 7 mmol/L ger en poäng" }, (u) => +(u > 7)),
      ...curb.slice(1),
    ],
    5,
    pneumonia,
    [
      bench("curb_65"),
      vital(3211),
      caliper("curb_65"),
      pub("Lim m.fl., Thorax 2003", "12728155"),
    ],
    (x) => classes(x, 1, 2),
  ),
  score(
    "wells-le",
    "Wells · Lungemboli",
    1,
    "Skatta sannolikhet för lungemboli.",
    "pe pulmonary embolism dyspné andnöd bröstsmärta vte",
    risk,
    [
      y("Kliniska tecken på DVT", 3, "Bensvullnad och ömhet längs djupa vener"),
      y("Lungemboli mer sannolik än alternativ diagnos", 3),
      p(hr, (x) => (x > 100 ? 1.5 : 0)),
      y("Immobilisering ≥ 3 dygn eller operation senaste 4 veckorna", 1.5),
      prev,
      y("Hemoptys"),
      cancer,
    ],
    12.5,
    vte +
      " Den tvådelade modellen kombineras med bedömning av D-dimer eller bilddiagnostik.",
    [
      bench("wells_criteria_pe"),
      vital(1601),
      pub("Wells m.fl., 2000", "10744147"),
    ],
    (x) =>
      x > 4
        ? {
            meaning: "Lungemboli är sannolik enligt tvånivåmodellen.",
            tone: "orange",
          }
        : {
            meaning: "Lungemboli är mindre sannolik enligt tvånivåmodellen.",
            tone: "green",
          },
  ),
  score(
    "wells-dvt",
    "Wells · DVT",
    1,
    "Skatta sannolikhet för djup ventrombos.",
    "deep vein thrombosis bensvullnad benvärk",
    risk,
    [
      cancer,
      y("Sängläge > 3 dygn eller större kirurgi senaste 12 veckorna"),
      y(
        "Vadomfång > 3 cm större på symtomsidan",
        1,
        "Mätt 10 cm nedanför tuberositas tibiae",
      ),
      y("Ytliga kollateralvener, ej varicer"),
      y("Hela benet svullet"),
      y("Lokal ömhet längs djupa vener"),
      y("Ensidigt pittingödem på symtomsidan"),
      y("Pares, paralys eller nylig gipsfixering av ben"),
      y("Tidigare dokumenterad DVT"),
      y("Alternativ diagnos minst lika sannolik", -2),
    ],
    9,
    vte +
      " Här används jämförelsekällans tre nivåer och strikt över 3 cm respektive över 3 dygn. Andra versioner har andra gränser. Jämför med ultraljudsfynd.",
    [bench("wells_criteria_dvt"), vital(4423)],
    (x) => classes(x, 0, 2),
  ),
  score(
    "perc",
    "PERC",
    1,
    "Kontrollera åtta fynd vid låg misstanke om lungemboli.",
    "pulmonary embolism rule out dyspné",
    screen,
    [
      p(age, (x) => +(x >= 50)),
      p(hr, (x) => +(x >= 100)),
      p(n("Saturation på rumsluft", "%", 0, 100), (x) => +(x < 95)),
      y("Ensidig bensvullnad"),
      y("Hemoptys"),
      y("Operation eller trauma med narkos senaste 4 veckorna"),
      y("Tidigare lungemboli eller DVT"),
      y("Östrogenbehandling"),
    ],
    8,
    "Endast för stabila vuxna med redan mycket låg klinisk sannolikhet för lungemboli. Inte validerat för graviditet. Överväg även pneumoni och pneumothorax. Positivt utfall kräver fortsatt sannolikhetsbedömning.",
    [bench("perc_rule"), vital(3097)],
    (x) => ({
      meaning: x
        ? "PERC är positivt. Regeln kan inte utesluta lungemboli."
        : "PERC är negativt. Förutsätter mycket låg klinisk förtest­sannolikhet.",
    }),
  ),
  score(
    "psi",
    "PSI",
    1,
    "Summera Pneumonia Severity Index vid pneumoni.",
    "port pneumonia lunginflammation",
    risk,
    [
      p(age),
      p(sex, (x) => -10 * x),
      y("Bor på vårdboende", 10),
      y("Malignitet", 30),
      y("Leversjukdom", 20),
      y("Hjärtsvikt", 10),
      y("Cerebrovaskulär sjukdom", 10),
      y("Njursjukdom", 10),
      y("Förändrat mentalt status", 20),
      p(rr, (x) => (x >= 30 ? 20 : 0)),
      p(sbp, (x) => (x < 90 ? 20 : 0)),
      y("Temperatur < 35 eller ≥ 40 °C", 15),
      p(hr, (x) => (x >= 125 ? 10 : 0)),
      y("Arteriellt pH < 7,35", 30),
      y("Urea ≥ 11 mmol/L", 20),
      p(na, (x) => (x < 130 ? 20 : 0)),
      y("Glukos ≥ 14 mmol/L", 10),
      y("Hematokrit < 30 %", 10),
      y("PaO₂ < 8 kPa", 10),
      y("Pleuravätska på röntgen", 10),
    ],
    410,
    pneumonia +
      " Här visas den numeriska delen med avrundade SI-gränser. Det separata urvalet för klass I ingår inte.",
    [bench("psi_score"), vital(4042)],
    higher("Stigande poäng motsvarar högre mortalitetsrisk i modellen."),
  ),
  score(
    "gcs",
    "Glasgow Coma Scale",
    2,
    "Bedöm medvetandegrad utifrån ögon, tal och motorik.",
    "gcs unconscious trauma medvetslös medvetslöshet neurologi",
    "Bedömningsskala",
    [
      group(
        "Ögonöppning",
        ["Ingen", "Vid tryckstimulus", "Vid tilltal", "Spontan"],
        1,
      ),
      group(
        "Bästa verbala svar",
        ["Inget", "Ljud", "Enstaka ord", "Förvirrat samtal", "Orienterad"],
        1,
      ),
      group(
        "Bästa motoriska svar",
        [
          "Inget",
          "Sträcker",
          "Avvikande böjning",
          "Normal undanrörelse",
          "Lokaliserar stimulus",
          "Följer uppmaning",
        ],
        1,
      ),
    ],
    15,
    "För bedömbara vuxna. Intubation, sedering eller lokal skada kan hindra testning. Lämna då delmomentet obesvarat. Nytillkommen medvetandesänkning kräver akut bedömning.",
    [bench("glasgow_coma_score"), vital(2705)],
    higher(
      "Lägre summa anger mer nedsatt respons. Redovisa även varje delmoment och utveckling över tid.",
    ),
  ),
  score(
    "qsofa",
    "qSOFA",
    2,
    "Identifiera risktecken vid misstänkt infektion.",
    "sepsis quick sofa blodförgiftning feber",
    screen,
    [
      p(rr, (x) => +(x >= 22)),
      p(sbp, (x) => +(x <= 100)),
      p(gcs, (x) => +(x < 15)),
    ],
    3,
    "För vuxna med misstänkt infektion utanför IVA. Inte ett fristående sepsistest. Även hypovolemi och läkemedel kan påverka. Bedöm vitalparametrar och organfunktion.",
    [
      [
        "SepsisScores · SOFAs",
        "https://github.com/michaelwoodworth/SepsisScores/blob/5588161bec5f5e3a2e0a042d5b04151a22fab583/R/SOFAs.R#L109",
      ],
      caliper("qsofa"),
      pub("Singer m.fl., Sepsis-3, 2016", "26903338"),
    ],
    (x) =>
      x >= 2
        ? {
            meaning:
              "Minst två risktecken. Förhöjd risk för ogynnsamt förlopp.",
            tone: "orange",
          }
        : { meaning: "Färre än två risktecken. Sepsis kan inte uteslutas." },
  ),
  score(
    "child-pugh",
    "Child–Pugh",
    3,
    "Klassificera leverfunktion vid cirros.",
    "levercirros liver cirrhosis hepatologi",
    "Klassifikation",
    [
      p(bili, (x) => (x < 34.2 ? 1 : x <= 51.3 ? 2 : 3)),
      p(albumin, (x) => (x > 35 ? 1 : x >= 28 ? 2 : 3)),
      p(inr, (x) => (x < 1.7 ? 1 : x <= 2.3 ? 2 : 3)),
      group("Ascites", ["Ingen", "Lätt", "Måttlig eller mer"], 1),
      group("Leverencefalopati", ["Ingen", "Grad I–II", "Grad III–IV"], 1),
    ],
    15,
    "Vid levercirros hos vuxna. Standardvariant med INR. Kolestas och antikoagulantia kan påverka klassificeringen. Ascites och encefalopati bedöms kliniskt.",
    [bench("child_pugh_score"), vital(2180), caliper("child_pugh")],
    (x) => ({
      meaning:
        "Child–Pugh klass " +
        (x <= 6 ? "A" : x <= 9 ? "B" : "C") +
        ". Högre klass speglar sämre leverfunktion.",
    }),
  ),
  score(
    "mcisaac",
    "McIsaac Score",
    8,
    "Bedöm streptokockmisstanke vid halsont.",
    "modified centor sore throat tonsillit faryngit halsfluss",
    screen,
    [
      p({ ...age, min: 3 }, (x) => (x < 15 ? 1 : x < 45 ? 0 : -1)),
      y("Beläggning eller svullnad på tonsiller"),
      y("Ömma främre cervikala lymfkörtlar"),
      y("Temperatur > 38 °C"),
      y("Frånvaro av hosta"),
    ],
    5,
    "Åldersjusterad Centor från tre års ålder. Skiljer sig från svenska Centor. Virus och mononukleos kan ge liknande fynd. Poängen bekräftar inte streptokocker.",
    [bench("centor_score"), vital(2651)],
    higher(
      "Högre poäng talar för högre sannolikhet för grupp A-streptokocker.",
    ),
  ),
  score(
    "feverpain",
    "FeverPAIN",
    8,
    "Värdera tecken på streptokocker vid halsont.",
    "sore throat halsfluss faryngit tonsillit",
    screen,
    [
      y("Feber senaste dygnet"),
      y("Var på tonsillerna"),
      y("Kontakt inom tre dagar från symtomstart"),
      y("Kraftigt inflammerade tonsiller"),
      y("Varken hosta eller snuva"),
    ],
    5,
    "Vid akut halsont i primärvård, från tre års ålder. Skilj från virussjukdom och peritonsillit. Andningssvårigheter eller svårighet att svälja saliv kräver akut bedömning.",
    [bench("feverpain")],
    higher(
      "Högre summa talar för större sannolikhet för streptokocker. Ger inget antibiotikabeslut.",
    ),
  ),
  score(
    "rcri",
    "Revised Cardiac Risk Index",
    11,
    "Skatta hjärtrisk inför icke-kardiell kirurgi.",
    "lee index perioperativ operation",
    risk,
    [
      y(
        "Högriskkirurgi",
        1,
        "Intraperitonealt, intratorakalt eller suprainguinal kärlkirurgi",
      ),
      y("Ischemisk hjärtsjukdom"),
      y("Hjärtsvikt i anamnesen"),
      y("Tidigare stroke eller TIA"),
      y("Insulinbehandling före kirurgi"),
      p(creat, (c) => +(c > 176.8)),
    ],
    6,
    "Inför större planerad icke-kardiell kirurgi hos vuxna. Akuta tillstånd och instabila hjärtsymtom kräver separat värdering.",
    [
      bench("cardiac_risk_index"),
      vital(2079),
      pub("Lee m.fl., 1999", "10477528"),
    ],
    higher(
      "Fler riskfaktorer motsvarar högre risk för perioperativa hjärtkomplikationer.",
    ),
  ),
  score(
    "padua",
    "Padua Prediction Score",
    9,
    "Skatta trombosrisk hos inneliggande medicinpatienter.",
    "vte profylax dvt lungemboli",
    risk,
    [
      y("Aktiv cancer", 3),
      y("Tidigare venös tromboembolism", 3),
      y("Nedsatt rörlighet i minst tre dygn", 3),
      y("Känd trombofili", 3),
      y("Trauma eller kirurgi senaste månaden", 2),
      p(age, (x) => +(x >= 70)),
      y("Hjärt- eller andningssvikt"),
      y("Akut hjärtinfarkt eller ischemisk stroke"),
      y("Akut infektion eller reumatisk sjukdom"),
      y("BMI ≥ 30 kg/m²"),
      y("Pågående hormonbehandling"),
    ],
    20,
    "För vuxna inlagda på medicinavdelning. Inte för kirurgiska patienter eller diagnostik av pågående trombos. Blödningsrisk behöver värderas separat.",
    [vital(4294), caliper("padua_vte"), pub("Barbar m.fl., 2010", "20738765")],
    (x) =>
      x >= 4
        ? {
            meaning: "Hög risk för venös tromboembolism enligt Padua.",
            tone: "red",
          }
        : {
            meaning: "Låg risk för venös tromboembolism enligt Padua.",
            tone: "green",
          },
  ),
];
