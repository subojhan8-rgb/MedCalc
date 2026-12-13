import {
  type Tool,
  choice,
  age,
  sex,
  creat,
  plt,
  bili,
  albumin,
  inr,
  na,
  hr,
  rr,
  score,
  scoreField as p,
  item as y,
  bench,
  cran,
  vital,
  pub,
  mimic,
  yes,
  formula,
  number as n,
} from "./model";
const criteria = "Diagnostiska kriterier";
const sepsis: Tool = {
  id: "sepsis-3",
  title: "Sepsis-3",
  specialty: 2,
  kind: criteria,
  criteria: true,
  desc: "Pröva kriterier för infektion och akut organdysfunktion.",
  keywords: "sepsis infektion blodförgiftning organpåverkan",
  fields: [
    yes("Misstänkt eller bekräftad infektion"),
    yes(
      "Akut ökning av SOFA med minst 2 poäng till följd av infektionen",
      "Jämför med organfunktion före infektionen. Lämna obesvarat om sambandet är oklart.",
    ),
  ],
  method:
    "Både infektion och nytillkommen infektionsrelaterad organdysfunktion med ΔSOFA ≥ 2 krävs.",
  context:
    "För vuxna. Bedöm orsakssamband och tidigare organsvikt separat. Överväg även blödning, kardiogen chock eller intoxikation. Kontrollera vitalparametrar, organfunktion och infektionsfokus. Misstänkt sepsis kräver omedelbar bedömning.",
  sources: [pub("Singer m.fl., 2016", "26903338"), mimic("sepsis/sepsis3")],
  calc: (a, b) => ({
    value: a + b + " av 2 kriterier",
    meaning:
      a && b
        ? "Båda villkoren för Sepsis-3 är angivna som uppfyllda."
        : "Villkoren är inte båda uppfyllda. Detta utesluter inte sepsis.",
  }),
};
const kdigo: Tool = {
  id: "kdigo-aki",
  title: "KDIGO · Akut njurskada",
  specialty: 4,
  kind: criteria,
  criteria: true,
  desc: "Identifiera och stadieindela akut njurskada.",
  keywords: "renal failure aki njursvikt oliguri anuri",
  fields: [
    yes(
      "Kreatinin har ökat ≥ 0,3 mg/dL inom 48 timmar",
      "Motsvarar cirka 26,5 µmol/L",
    ),
    choice("Kreatinin jämfört med basvärde inom 7 dygn", [
      "< 1,5 gånger",
      "1,5 till < 2 gånger",
      "2 till < 3 gånger",
      "≥ 3 gånger",
    ]),
    yes("Akut ökning till ≥ 4,0 mg/dL (cirka 354 µmol/L)"),
    choice(
      "Urinproduktion",
      [
        "Inget av följande",
        "< 0,5 mL/kg/h i 6 till < 12 timmar",
        "< 0,5 mL/kg/h i minst 12 timmar",
        "< 0,3 mL/kg/h i minst 24 timmar eller anuri i minst 12 timmar",
      ],
      "Välj den svåraste uppfyllda nivån.",
    ),
    yes("Njurersättningsterapi påbörjad på grund av akut njurskada"),
  ],
  method:
    "Högsta stadium enligt kreatinin, urinproduktion eller akut njurersättningsterapi gäller. Gränsen 4 mg/dL tillämpas vid samtidig akut ökning enligt något av de två första kriterierna.",
  context:
    "KDIGO 2012, vuxna. Kräver tillförlitligt utgångsvärde och mätperiod. Överväg hypovolemi, avflödeshinder och läkemedel. Följ kreatinin, elektrolyter och diures. Anuri eller misstänkt hyperkalemi kräver skyndsam bedömning.",
  sources: [
    mimic("organfailure/kdigo_stages"),
    cran("clinPK", "0.13.0", "calc_aki_stage"),
    pub("Khwaja, 2012", "22890468"),
  ],
  calc: (a, b, c, d, e) => {
    const cr = c && (a || b) ? 3 : Math.max(a, b),
      stage = Math.max(cr, d, e * 3);
    return {
      value: stage ? "Stadium " + stage : "Inget stadium",
      meaning: stage
        ? "Angivna fynd uppfyller kriterier för akut njurskada."
        : "Kriterierna är inte uppfyllda utifrån angivna fynd.",
      steps: [
        "Kreatinin ger stadium " + (cr || "–") + ".",
        "Urinproduktion ger stadium " + (d || "–") + ".",
        ...(e ? ["Akut njurersättningsterapi ger stadium 3."] : []),
      ],
    };
  },
};
const sirs = score(
  "sirs",
  "SIRS",
  2,
  "Pröva kriterier för systemisk inflammation.",
  "infektion inflammation feber sepsis",
  "Screening",
  [
    y("Temperatur < 36 eller > 38 °C"),
    p(hr, (x) => +(x > 90)),
    y(
      "Andningsfrekvens > 20/min eller PaCO₂ < 32 mmHg",
      1,
      "32 mmHg motsvarar cirka 4,27 kPa",
    ),
    y("LPK < 4 eller > 12 × 10⁹/L eller > 10 % stavkärniga neutrofiler"),
  ],
  4,
  "Äldre inflammationskriterier för vuxna. Även trauma, brännskada och pankreatit kan ge utslag. Utred utlösande orsak och organpåverkan. SIRS diagnostiserar inte sepsis.",
  [mimic("score/sirs"), pub("ACCP/SCCM, 1992", "1597042"), vital(3595)],
  (x) => ({
    meaning:
      x >= 2
        ? "Minst två fynd. SIRS-kriterierna är uppfyllda."
        : "SIRS-kriterierna är inte uppfyllda.",
  }),
);
const table = (label: string, options: string[], help?: string) =>
  p(choice(label, options, help));
const sofa = score(
  "sofa",
  "SOFA",
  2,
  "Gradera organdysfunktion i sex organsystem.",
  "sepsis intensivvård iva",
  "Bedömningsskala",
  [
    table("PaO₂/FiO₂ i mmHg", [
      "≥ 400",
      "300 till < 400",
      "< 300 utan andningsstöd eller 200 till < 300 med stöd",
      "100 till < 200 med stöd",
      "< 100 med stöd",
    ]),
    p(plt, (x) => (x < 20 ? 4 : x < 50 ? 3 : x < 100 ? 2 : x < 150 ? 1 : 0)),
    p(bili, (x) =>
      x >= 205.2 ? 4 : x >= 102.6 ? 3 : x >= 34.2 ? 2 : x >= 20.52 ? 1 : 0,
    ),
    table(
      "Cirkulation",
      [
        "MAP ≥ 70 utan stöd",
        "MAP < 70 utan stöd",
        "Dopamin ≤ 5 eller dobutamin i valfri dos",
        "Dopamin > 5 till 15 eller adrenalin/noradrenalin ≤ 0,1",
        "Dopamin > 15 eller adrenalin/noradrenalin > 0,1",
      ],
      "Välj högsta tillämpliga nivå. Positiva doser i µg/kg/min under minst en timme. MAP i mmHg.",
    ),
    p(
      n(
        "Glasgow Coma Scale",
        "poäng",
        3,
        15,
        undefined,
        "Värdera påverkan av sedering",
        true,
      ),
      (x) => (x < 6 ? 4 : x < 10 ? 3 : x < 13 ? 2 : x < 15 ? 1 : 0),
    ),
    table(
      "Njurfunktion",
      [
        "< 106,08",
        "106,08 till < 176,8",
        "176,8 till < 309,4",
        "309,4 till < 442 eller diures < 500 mL/dygn",
        "≥ 442 eller diures < 200 mL/dygn",
      ],
      "Välj högsta tillämpliga nivå efter kreatinin i µmol/L och dygnsdiures.",
    ),
  ],
  24,
  "Ursprunglig SOFA för vuxna inom intensivvård. Använd sämsta värden under samma dygn. Gränser omräknade från mg/dL. Sedering och kronisk svikt kan påverka. Inte en fristående sepsisdiagnos.",
  [mimic("score/sofa"), bench("sofa"), pub("Vincent m.fl., 1996", "8844239")],
  () => ({
    meaning:
      "Högre poäng speglar mer uttalad organpåverkan. Bedöm även förändring från tidigare nivå.",
  }),
);
const meld3 = formula(
  "meld-3",
  "MELD 3.0",
  3,
  "Skatta prognos vid avancerad leversjukdom.",
  "cirros lever",
  [
    sex,
    bili,
    inr,
    creat,
    albumin,
    na,
    yes(
      "Dialys minst två gånger på sju dygn eller kontinuerlig dialys minst 24 timmar under perioden",
    ),
  ],
  "poäng",
  "Avrunda 6 + 1,33 vid kvinnligt kön + 4,56B + 0,82N − 0,24NB + 9,09 ln(INR) + 11,14C + 1,85A − 1,83AC. B och C är naturliga logaritmer av bilirubin respektive kreatinin i mg/dL (dela med 17,1 och 88,4). Golv 1 för båda samt INR. Kreatinin högst 3, sätts till 3 vid dialys. N = 137 − Na (125–137). A = 3,5 − albumin i g/dL (1,5–3,5).",
  (s, b, i, c, a, na, d) => {
    const B = Math.log(Math.max(1, b / 17.1)),
      C = Math.log(d ? 3 : Math.max(1, Math.min(3, c / 88.4))),
      N = 137 - Math.max(125, Math.min(137, na)),
      A = 3.5 - Math.max(1.5, Math.min(3.5, a / 10));
    return Math.round(
      6 +
        1.33 * s +
        4.56 * B +
        0.82 * N -
        0.24 * N * B +
        9.09 * Math.log(Math.max(i, 1)) +
        11.14 * C +
        1.85 * A -
        1.83 * A * C,
    );
  },
  "Vuxenformeln, råpoäng utan administrativt tak. Stigande värde indikerar sämre korttidsprognos. Antikoagulantia kan påverka INR. Inte för organfördelning.",
  [vital(3261), pub("Kim m.fl., 2021", "34481845")],
);
const ariscat = score(
  "ariscat",
  "ARISCAT",
  11,
  "Skatta risk för postoperativa lungkomplikationer.",
  "anestesi perioperativ",
  "Riskmodell",
  [
    p(age, (a) => (a > 80 ? 16 : a >= 51 ? 3 : 0)),
    p(n("SpO₂ på rumsluft", "%", 0, 100), (x) =>
      x <= 90 ? 24 : x <= 95 ? 8 : 0,
    ),
    y("Luftvägsinfektion senaste månaden med feber och antibiotika", 17),
    y("Preoperativt Hb ≤ 100 g/L", 11),
    p(
      choice("Operationsområde", ["Perifert", "Övre buken", "Intratorakalt"]),
      (x) => [0, 15, 24][x],
    ),
    p(n("Operationstid", "timmar", 0.01, 100), (x) =>
      x > 3 ? 23 : x >= 2 ? 16 : 0,
    ),
    y("Akut ingrepp", 8),
  ],
  123,
  "Preoperativ riskbedömning för vuxna. Skattad operationstid kan avvika från verklig tid och påverka resultatet. Ger ingen anestesirekommendation.",
  [vital(3516)],
  () => ({
    meaning:
      "Högre poäng talar för större risk för lungkomplikationer efter kirurgi.",
  }),
);
export const critical = [sepsis, kdigo, sirs, sofa, meld3, ariscat];
