import {
  type Tool,
  choice,
  score,
  scoreField as p,
  item as y,
  vital,
  pub,
  bench,
  cran,
} from "./model";
function band(
  name: string,
  options: string[],
  points: number[],
  help?: string,
) {
  if (options.length !== points.length) throw Error(name);
  return p(choice(name, options, help), (i) => points[i]);
}
const killipField = choice(
  "Klinisk bild vid akut hjärtinfarkt",
  [
    "I · Inga kliniska tecken på hjärtsvikt",
    "II · Rassel eller halsvenstas utan lungödem",
    "III · Lungödem",
    "IV · Kardiogen chock",
  ],
  "Välj den högsta klass som motsvarar fynden.",
);
const killip: Tool = {
  id: "killip",
  title: "Killip-klassifikation",
  specialty: 0,
  desc: "Gradera klinisk hjärtsvikt vid akut hjärtinfarkt.",
  keywords: "lungödem hjärtsvikt infarkt heart failure",
  kind: "Klassifikation",
  fields: [killipField],
  method: "Klass I–IV utifrån tecken på svikt, lungödem eller chock.",
  context:
    "Förenklad klinisk indelning för vuxna med akut infarkt. Lungfynd kan ha annan orsak. Misstänkt chock eller lungödem kräver omedelbar bedömning.",
  sources: [vital(4714), pub("Killip och Kimball, 1967", "6059183")],
  calc: (i) => ({
    value: "Killip " + ["I", "II", "III", "IV"][i],
    meaning: killipField.options![i].split(" · ")[1] + ".",
  }),
};
const grace = score(
  "grace",
  "GRACE Score",
  0,
  "Skatta sjukhusrisk vid akut koronart syndrom.",
  "acs nstemi infarkt",
  "Riskmodell",
  [
    band(
      "Ålder i år",
      ["18–29", "30–39", "40–49", "50–59", "60–69", "70–79", "80–89", "≥ 90"],
      [0, 8, 25, 41, 58, 75, 91, 100],
    ),
    band(
      "Puls i slag/min",
      ["< 50", "50–69", "70–89", "90–109", "110–149", "150–199", "≥ 200"],
      [0, 3, 9, 15, 24, 38, 46],
    ),
    band(
      "Systoliskt blodtryck i mmHg",
      ["< 80", "80–99", "100–119", "120–139", "140–159", "160–199", "≥ 200"],
      [58, 53, 43, 34, 24, 10, 0],
    ),
    band(
      "Kreatinin i µmol/L",
      [
        "< 35,36",
        "35,36 till < 70,72",
        "70,72 till < 106,08",
        "106,08 till < 141,44",
        "141,44 till < 176,8",
        "176,8 till < 353,6",
        "≥ 353,6",
      ],
      [1, 4, 7, 10, 13, 21, 28],
      "Omräknat från mg/dL med faktorn 88,4.",
    ),
    p(killipField, (i) => [0, 20, 39, 59][i]),
    y("Hjärtstopp vid ankomst", 39),
    y("ST-avvikelse på EKG", 28),
    y("Förhöjd hjärtmarkör", 14),
  ],
  372,
  "Klassisk poängtabell för vuxna vid ankomst med akut koronart syndrom. Gäller mortalitet under vårdtillfället. Förväxla inte med GRACE 2.0 eller långtidsrisk. Kräver klinisk bedömning, EKG och hjärtmarkörer.",
  [vital(4714), pub("Granger m.fl., 2003", "14581255")],
  (x) =>
    x <= 108
      ? { meaning: "Låg risk i modellen.", tone: "green" }
      : x <= 140
        ? { meaning: "Intermediär risk i modellen.", tone: "yellow" }
        : { meaning: "Hög risk i modellen.", tone: "red" },
);
const edacs = score(
  "edacs",
  "EDACS",
  0,
  "Summera riskfaktorer vid akut bröstsmärta.",
  "chest pain koronart syndrom",
  "Riskmodell",
  [
    band(
      "Ålder i år",
      [
        "18–45",
        "46–50",
        "51–55",
        "56–60",
        "61–65",
        "66–70",
        "71–75",
        "76–80",
        "81–85",
        "≥ 86",
      ],
      [2, 4, 6, 8, 10, 12, 14, 16, 18, 20],
    ),
    y("Man", 6),
    y(
      "Ålder 18–50 år med känd kranskärlssjukdom eller minst tre koronara riskfaktorer",
      4,
      "Riskfaktorer omfattar diabetes, rökning, hypertoni, hyperlipidemi och hereditet. Välj nej över 50 års ålder.",
    ),
    y("Svettning", 3),
    y("Smärtutstrålning mot arm, skuldra, hals eller käke", 5),
    y("Smärta vid inandning", -4),
    y("Smärtan kan framkallas med palpation", -6),
  ],
  34,
  "Poängdelen av EDACS för vuxna på akutmottagning. Låg poäng räcker inte för att utesluta akut koronart syndrom. Fullständigt protokoll kräver även EKG och seriella troponinprov.",
  [cran("RiskScorescvd", "0.2.0", "03_EDACS_func")],
  (x) => ({
    meaning:
      x >= 16
        ? "Poängen når gränsen 16 i EDACS."
        : "Under 16 poäng. EKG och troponinvärden har inte vägts in.",
  }),
  (age, _, risk) =>
    age > 1 && risk
      ? "Riskfaktortillägget gäller bara i åldern 18–50 år."
      : undefined,
);
const apache = score(
  "apache-ii",
  "APACHE II",
  2,
  "Gradera sjukdomens svårighetsgrad under första IVA-dygnet.",
  "intensivvård icu",
  "Bedömningsskala",
  [
    band(
      "Ålder i år",
      ["18–44", "45–54", "55–64", "65–74", "≥ 75"],
      [0, 2, 3, 5, 6],
    ),
    band(
      "Svår kronisk organsvikt eller immunsuppression",
      [
        "Nej",
        "Ja, efter elektiv operation",
        "Ja, efter akut operation eller utan operation",
      ],
      [0, 2, 5],
    ),
    band(
      "Rektal temperatur i °C",
      [
        "< 30",
        "30 till < 32",
        "32 till < 34",
        "34 till < 36",
        "36 till < 38,5",
        "38,5 till < 39",
        "39 till < 41",
        "≥ 41",
      ],
      [4, 3, 2, 1, 0, 1, 3, 4],
    ),
    band(
      "MAP i mmHg",
      ["< 50", "50–69", "70–109", "110–129", "130–159", "≥ 160"],
      [4, 2, 0, 2, 3, 4],
    ),
    band(
      "Puls i slag/min",
      ["< 40", "40–54", "55–69", "70–109", "110–139", "140–179", "≥ 180"],
      [4, 3, 2, 0, 2, 3, 4],
    ),
    band(
      "Andetag/min",
      ["< 6", "6–9", "10–11", "12–24", "25–34", "35–49", "≥ 50"],
      [4, 2, 1, 0, 1, 3, 4],
    ),
    band(
      "Syresättning i mmHg",
      [
        "PaO₂ > 70",
        "PaO₂ 61–70",
        "PaO₂ 55–60",
        "PaO₂ < 55",
        "A–a < 200",
        "A–a 200–349",
        "A–a 350–499",
        "A–a ≥ 500",
      ],
      [0, 1, 3, 4, 0, 2, 3, 4],
      "Använd PaO₂ vid FiO₂ < 50 %, annars A–a-gradient. Hela mmHg.",
    ),
    band(
      "Arteriellt pH",
      [
        "< 7,15",
        "7,15 till < 7,25",
        "7,25 till < 7,33",
        "7,33 till < 7,50",
        "7,50 till < 7,60",
        "7,60 till < 7,70",
        "≥ 7,70",
      ],
      [4, 3, 2, 0, 1, 3, 4],
    ),
    band(
      "Natrium i mmol/L",
      [
        "< 111",
        "111–119",
        "120–129",
        "130–149",
        "150–154",
        "155–159",
        "160–179",
        "≥ 180",
      ],
      [4, 3, 2, 0, 1, 2, 3, 4],
    ),
    band(
      "Kalium i mmol/L",
      [
        "< 2,5",
        "2,5 till < 3",
        "3 till < 3,5",
        "3,5 till < 5,5",
        "5,5 till < 6",
        "6 till < 7",
        "≥ 7",
      ],
      [4, 2, 1, 0, 1, 3, 4],
    ),
    band(
      "Kreatinin i µmol/L",
      [
        "< 53,04",
        "53,04 till < 132,6",
        "132,6 till < 176,8",
        "176,8 till < 309,4",
        "≥ 309,4",
        "Akut svikt och < 53,04",
        "Akut svikt och 132,6 till < 176,8",
        "Akut svikt och 176,8 till < 309,4",
        "Akut svikt och ≥ 309,4",
      ],
      [2, 0, 2, 3, 4, 4, 4, 6, 8],
      "Vid akut njursvikt dubbleras poängen. Välj då alternativet för akut svikt om värdet ger poäng.",
    ),
    band(
      "Hematokrit i procent",
      [
        "< 20",
        "20 till < 30",
        "30 till < 46",
        "46 till < 50",
        "50 till < 60",
        "≥ 60",
      ],
      [4, 2, 0, 1, 2, 4],
    ),
    band(
      "LPK i ×10⁹/L",
      [
        "< 1",
        "1 till < 3",
        "3 till < 15",
        "15 till < 20",
        "20 till < 40",
        "≥ 40",
      ],
      [4, 2, 0, 1, 2, 4],
    ),
    p(
      choice(
        "Glasgow Coma Scale",
        Array.from({ length: 13 }, (_, i) => String(15 - i)),
        "Ange bedömbar GCS före eventuell sedering. Poäng = 15 − GCS.",
      ),
    ),
  ],
  71,
  "Vuxna på intensivvårdsavdelning. Välj mest avvikande värde i varje kategori första dygnet. Här krävs arteriell blodgas. Behandling och sedering kan förvränga resultaten. Modellen är inte avsedd för individuell behandlingsbegränsning.",
  [bench("apache_ii"), vital(4942), pub("Knaus m.fl., 1985", "3928249")],
  () => ({
    meaning:
      "Högre poäng motsvarar mer uttalad fysiologisk påverkan och högre risk i studiepopulationen.",
  }),
);
export const scales = [grace, edacs, apache, killip];
