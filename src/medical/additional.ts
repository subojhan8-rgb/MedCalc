import {
  type Tool,
  type Source,
  choice,
  score,
  scoreField as p,
  item as y,
  caliper,
  bench,
  formula as f,
  number as n,
} from "./model";
const rheum = (name: string): Source => [
  "Morton och Nijjar · rheumtools · e5d3fc3",
  "https://github.com/fragla/rheumtools/blob/e5d3fc3a7d60ac50e7d9c3a0abbb6420fa697800/R/" +
    name +
    ".R",
];
const joints = [
  n("Ömma leder", "av 28", 0, 28, undefined, "Antal i 28-ledsstatus", true),
  n(
    "Svullna leder",
    "av 28",
    0,
    28,
    undefined,
    "Antal i samma 28-ledsstatus",
    true,
  ),
];
const vas = n(
  "Patientens globala hälsa",
  "mm",
  0,
  100,
  ["cm", 10],
  "VAS från bästa till sämsta hälsa",
);
const crp = n("CRP", "mg/L", 0, 1000, ["mg/dL", 10]);
const clinical = [
  ...joints,
  n("Patientens globala skattning", "cm", 0, 10, ["mm", 0.1]),
  n("Läkarens globala skattning", "cm", 0, 10, ["mm", 0.1]),
];
const ra =
  "För uppföljning av reumatoid artrit hos vuxna. Högre värde tyder på mer aktivitet. Ledstatus omfattar axlar, armbågar, handleder, MCP, PIP och knän. Fotleder och fötter ingår inte. Smärta av annan orsak och infektion kan påverka resultatet.";
const das = "0,56 × √ömma + 0,28 × √svullna + 0,014 × VAS i mm";
const avpuField = choice("Bästa reaktion", [
  "Vaken och alert",
  "Reagerar på tilltal",
  "Reagerar endast på smärtstimulus",
  "Reagerar inte",
]);
const avpu: Tool = {
  id: "avpu",
  title: "AVPU",
  desc: "Beskriv reaktionsgrad vid en första bedömning.",
  specialty: 2,
  keywords: "medvetande vakenhetsgrad medvetslös",
  kind: "Klassifikation",
  fields: [avpuField],
  sources: [caliper("mews")],
  method:
    "Välj den bästa observerade reaktionen. A står för alert, V för röstsvar, P för smärtreaktion och U för utebliven reaktion.",
  context:
    "Grov klassifikation av medvetandegrad hos vuxna. Språk, hörsel och sedering kan försvåra bedömningen. Nytillkommen medvetandesänkning kräver akut bedömning.",
  calc: (x) => ({
    value: "AVPU " + "AVPU"[x],
    meaning: avpuField.options![x] + ".",
  }),
};
function band(label: string, options: string[], points?: number[]) {
  return p(choice(label, options), (i) => (points ? points[i] : i));
}
export const additional: Tool[] = [
  avpu,
  score(
    "mews",
    "MEWS",
    2,
    "Bedöm tecken på fysiologisk försämring.",
    "early warning vitalparametrar",
    "Screening",
    [
      band(
        "Systoliskt blodtryck i mmHg",
        ["≤ 70", "71–80", "81–100", "101–199", "≥ 200"],
        [3, 2, 1, 0, 2],
      ),
      band(
        "Puls per minut",
        ["≤ 40", "41–50", "51–100", "101–110", "111–129", "≥ 130"],
        [2, 1, 0, 1, 2, 3],
      ),
      band(
        "Andetag per minut",
        ["< 9", "9–14", "15–20", "21–29", "≥ 30"],
        [2, 0, 1, 2, 3],
      ),
      band("Temperatur i °C", ["< 35,0", "35,0–38,4", "≥ 38,5"], [2, 0, 2]),
      p(avpuField),
    ],
    14,
    "Subbe-varianten för medicinpatienter, vuxna. Lokala varianter skiljer sig. Utesluter inte försämring och ersätter inte lokal övervakningsrutin. Kontrollera särskilt nytillkommen medvetandesänkning.",
    [caliper("mews")],
    (x) =>
      x >= 5
        ? { meaning: "Förhöjd risk enligt MEWS.", tone: "orange" }
        : { meaning: "Under 5 poäng. Beakta enskilda avvikande fynd." },
  ),
  score(
    "apgar",
    "Apgar Score",
    14,
    "Sammanfatta det nyfödda barnets tillstånd.",
    "neonatal förlossning barn",
    "Bedömningsskala",
    [
      band("Hudfärg", [
        "Generellt blek eller blå",
        "Rosig bål med blå extremiteter",
        "Helt rosig",
      ]),
      band("Hjärtfrekvens", ["Ingen", "Påvisbar men < 100/min", "≥ 100/min"]),
      band("Reflexsvar", [
        "Inget",
        "Grimas",
        "Aktiv undanrörelse, hosta, nysning eller skrik",
      ]),
      band("Muskeltonus", ["Slapp", "Viss böjning", "Aktiva rörelser"]),
      band("Andning", [
        "Ingen",
        "Svag eller oregelbunden",
        "God med kraftigt skrik",
      ]),
    ],
    10,
    "För nyfödda. Bedöm ett mättillfälle i taget. Färg är svårvärderad, prematuritet och läkemedel kan påverka. Vänta aldrig på poängen vid behov av akut hjälp. Ger ingen individuell långtidsprognos.",
    [caliper("apgar")],
    (x) =>
      x <= 3
        ? { meaning: "Låg Apgarpoäng.", tone: "red" }
        : x <= 6
          ? { meaning: "Måttligt avvikande Apgarpoäng.", tone: "yellow" }
          : { meaning: "Apgarpoäng i den högre gruppen.", tone: "green" },
  ),
  score(
    "westley",
    "Westley Croup Score",
    15,
    "Gradera symtom vid krupp hos barn.",
    "stridor andning skällhosta pseudokrupp",
    "Bedömningsskala",
    [
      y("Desorienterad", 5),
      band("Cyanos", ["Ingen", "Vid oro", "I vila"], [0, 4, 5]),
      band("Stridor", ["Ingen", "Vid oro", "I vila"]),
      band("Luftinflöde", ["Normalt", "Minskat", "Kraftigt minskat"]),
      band("Indragningar", ["Inga", "Lätta", "Måttliga", "Kraftiga"]),
    ],
    17,
    "För barn med krupp. Skilj från epiglottit, främmande kropp och anafylaxi. Cyanos eller påverkat medvetande kräver omedelbar bedömning oavsett totalpoäng.",
    [caliper("westley_croup")],
    (x) =>
      x <= 2
        ? { meaning: "Lindrig krupp enligt skalan.", tone: "green" }
        : x <= 7
          ? { meaning: "Måttlig krupp enligt skalan.", tone: "yellow" }
          : x <= 11
            ? { meaning: "Svår krupp enligt skalan.", tone: "orange" }
            : { meaning: "Tecken på hotande andningssvikt.", tone: "red" },
  ),
  score(
    "pews",
    "PEWS · Brighton",
    15,
    "Summera redan bedömda delpoäng för barn.",
    "pediatric early warning score",
    "Bedömningsskala",
    [
      band("Beteende", [
        "Åldersadekvat aktivitet",
        "Sover",
        "Irritabel",
        "Slö, förvirrad eller nedsatt smärtreaktion",
      ]),
      band("Cirkulation enligt Brighton", [
        "0 poäng",
        "1 poäng",
        "2 poäng",
        "3 poäng",
      ]),
      band("Andning enligt Brighton", [
        "0 poäng",
        "1 poäng",
        "2 poäng",
        "3 poäng",
      ]),
      y(
        "Inhalation var 15:e minut eller ihållande postoperativa kräkningar",
        2,
      ),
    ],
    11,
    "Brighton 2005, enbart summering för barn på vårdavdelning. Kräver redan bedömda åldersanpassade andnings- och cirkulationspoäng. Skilj från svensk Swe-PEWS. Följ lokal rutin vid försämring.",
    [caliper("pews")],
    () => ({
      meaning:
        "Högre poäng indikerar mer avvikande fynd. Lokala larmgränser varierar.",
    }),
  ),
  score(
    "gbs",
    "Glasgow–Blatchford",
    3,
    "Skatta interventionsbehov vid övre gastrointestinal blödning.",
    "gbs hematemes melena upper gi bleed",
    "Riskmodell",
    [
      band(
        "Urea i mmol/L",
        ["< 6,5", "6,5 till < 8", "8 till < 10", "10 till < 25", "≥ 25"],
        [0, 2, 3, 4, 6],
      ),
      band(
        "Hemoglobin i g/L",
        [
          "Man ≥ 130",
          "Man 120–129",
          "Man 100–119",
          "Kvinna ≥ 120",
          "Kvinna 100–119",
          "< 100 oavsett kön",
        ],
        [0, 1, 3, 0, 1, 6],
      ),
      band("Systoliskt tryck i mmHg", ["≥ 110", "100–109", "90–99", "< 90"]),
      y("Puls ≥ 100/min"),
      y("Melena"),
      y("Synkope", 2),
      y("Leversjukdom", 2),
      y("Hjärtsvikt", 2),
    ],
    23,
    "Före endoskopi hos vuxna med misstänkt övre gastrointestinal blödning. Här används SI-gränser enligt Caliper. Cirkulationspåverkan och pågående blödning kräver akut bedömning. Poängen lokaliserar inte blödningskällan.",
    [caliper("glasgow_blatchford"), bench("glasgow_bleeding_score")],
    (x) =>
      x === 0
        ? { meaning: "Mycket låg risk i ursprungsmodellen.", tone: "green" }
        : {
            meaning:
              "Poängen överstiger noll. Stigande värde talar för ökat interventionsbehov.",
          },
  ),
  f(
    "das28-crp",
    "DAS28-CRP",
    12,
    "Skatta sjukdomsaktivitet vid reumatoid artrit med CRP.",
    "ra rheumatoid arthritis leder",
    [...joints, vas, crp],
    "",
    das + " + 0,36 × ln(CRP i mg/L + 1) + 0,96.",
    (t, s, v, c) =>
      0.56 * Math.sqrt(t) +
      0.28 * Math.sqrt(s) +
      0.014 * v +
      0.36 * Math.log(1 + c) +
      0.96,
    ra + " CRP- och SR-varianten är inte direkt utbytbara.",
    [rheum("das")],
  ),
  f(
    "das28-sr",
    "DAS28-SR",
    12,
    "Skatta sjukdomsaktivitet vid reumatoid artrit med SR.",
    "das28 esr rheumatoid arthritis",
    [...joints, vas, n("Sänkningsreaktion", "mm/h", 1, 300)],
    "",
    das + " + 0,70 × ln(SR).",
    (t, s, v, r) =>
      0.56 * Math.sqrt(t) + 0.28 * Math.sqrt(s) + 0.014 * v + 0.7 * Math.log(r),
    ra,
    [rheum("das")],
  ),
  f(
    "cdai-ra",
    "CDAI vid RA",
    12,
    "Summera klinisk sjukdomsaktivitet vid reumatoid artrit.",
    "clinical disease activity index",
    clinical,
    "poäng",
    "Antal ömma + antal svullna leder + patientens och läkarens skattningar i cm.",
    (t, s, v, l) => t + s + v + l,
    ra + " Detta index gäller RA, inte Crohns sjukdom.",
    [rheum("cdai")],
  ),
  f(
    "sdai",
    "SDAI",
    12,
    "Beräkna förenklat aktivitetsindex vid reumatoid artrit.",
    "simplified disease activity index ra",
    [...clinical, crp],
    "poäng",
    "Antal ömma + antal svullna leder + båda skattningarna i cm + CRP i mg/L delat med 10.",
    (t, s, v, l, c) => t + s + v + l + c / 10,
    ra,
    [rheum("sdai")],
  ),
];
