import {
  type Tool,
  formula as f,
  number as n,
  yes,
  age,
  sex,
  weight,
  height,
  mmol,
  na,
  glucose,
  albumin,
  urea,
  creat,
  plt,
  bili,
  inr,
  hr,
  sbp,
  dbp,
  pressure,
  bench,
  heval,
  pub,
  cran,
  fmt,
} from "./model";
const kidney = cran("nephro", "1.5", "nephro"),
  pk = cran("clinPK", "0.13.0", "calc_egfr"),
  liver = cran("transplantr", "0.2.0", "liver");
const gfr = "mL/min/1,73 m²",
  stable =
    "För vuxna med stabil kreatininnivå. Akut njurskada, graviditet och avvikande muskelmassa kan ge missvisande skattning. Relativt GFR är normaliserat till 1,73 m².";
const ast = n("ASAT", "µkat/L", 0, 500, ["U/L", 1 / 60]),
  alt = n("ALAT", "µkat/L", 0.001, 500, ["U/L", 1 / 60]);
const body = [weight, height];
const qt = n(
  "QT-intervall",
  "ms",
  1,
  1500,
  ["s", 1000],
  "Uppmätt tid från QRS-start till slutet av T-vågen",
);
const qtMethods: [string, string, (qt: number, hr: number) => number][] = [
  ["Bazett", "QT / √RR", (q, h) => q / Math.sqrt(60 / h)],
  ["Fridericia", "QT / ∛RR", (q, h) => q / Math.cbrt(60 / h)],
  ["Framingham", "QT + 154 × (1 − RR)", (q, h) => q + 154 * (1 - 60 / h)],
  ["Hodges", "QT + 1,75 × (puls − 60)", (q, h) => q + 1.75 * (h - 60)],
  ["Rautaharju", "QT × (120 + puls) / 180", (q, h) => (q * (120 + h)) / 180],
];
const ibw = (s: number, h: number) => (s ? 45.5 : 50) + 2.3 * (h / 2.54 - 60);
const tall = { ...height, min: 152.4 };
const devine =
  "Devine ger 50 kg för män eller 45,5 kg för kvinnor plus 2,3 kg per tum över 152,4 cm.";
const menstrual = { label: "Senaste menstruationens första dag", date: true },
  pregnancy =
    "Vid regelbunden cykel med känt mensdatum. Oregelbunden ägglossning eller assisterad befruktning kan ge fel datering. Ultraljudsdatering kan avvika.";
const meldFields = [
  bili,
  inr,
  creat,
  yes(
    "Dialys minst två gånger på sju dygn eller kontinuerlig dialys i minst 24 timmar under perioden?",
  ),
];
function meld(b: number, i: number, c: number, d: number) {
  return Math.round(
    10 *
      (0.957 * Math.log(d ? 4 : Math.min(4, Math.max(1, c / 88.4))) +
        0.378 * Math.log(Math.max(1, b / 17.1)) +
        1.12 * Math.log(Math.max(1, i)) +
        0.643),
  );
}
const meldText =
  "10 × (0,957 ln kreatinin + 0,378 ln bilirubin + 1,12 ln INR + 0,643), avrundat till heltal. Dela kreatinin med 88,4 och bilirubin med 17,1 för mg/dL. Alla tre har golv 1, kreatinin högst 4 eller 4 vid angiven dialys. Högst 40 poäng.";
const cirrhosis =
  "Äldre prognosmodell för vuxna med avancerad leversjukdom. Högre poäng talar för sämre korttidsprognos. Antikoagulantia påverkar INR. Inte för organfördelning.";
export const formulas: Tool[] = [
  ...qtMethods.map(([name, expr, fn]) =>
    f(
      "qtc-" + name.toLowerCase(),
      "QTc enligt " + name,
      0,
      "Korrigera QT-tiden för hjärtfrekvens.",
      "ekg arytmi long qt syndrome torsade",
      [qt, hr],
      "ms",
      expr + ". QT anges i ms och RR i sekunder (60 / puls).",
      fn,
      "För vuxna med regelbunden rytm och smala QRS. Granska mätningen manuellt. Extrem hjärtfrekvens och breda QRS begränsar jämförbarheten.",
      [
        bench(
          "qt_calculator_" +
            (name === "Fridericia" ? "fredericia" : name.toLowerCase()),
        ),
      ],
    ),
  ),
  f(
    "map",
    "MAP",
    0,
    "Beräkna medelartärtryck från blodtryck.",
    "mean arterial pressure hypotoni",
    [sbp, dbp],
    "mmHg",
    "(Systoliskt + 2 × diastoliskt tryck) / 3.",
    (s, d) => (s + 2 * d) / 3,
    "Approximation för vuxna vid normal puls. Vid takykardi eller instabil cirkulation kan tidsmedelvärdet från en artärkurva avvika.",
    [bench("mean_arterial_pressure"), heval("human")],
    pressure,
  ),
  f(
    "bmi",
    "BMI",
    6,
    "Beräkna kroppsmasseindex utifrån längd och vikt.",
    "body mass index övervikt fetma obesitas nutrition",
    body,
    "kg/m²",
    "Vikt i kg / längd i meter i kvadrat.",
    (w, h) => w / (h / 100) ** 2,
    "För vuxna. BMI skiljer inte mellan fett, vätska och muskelmassa. Graviditet och ödem påverkar tolkningen.",
    [bench("bmi_calculator"), cran("clinPK", "0.13.0", "calc_bmi")],
  ),
  f(
    "bsa",
    "BSA",
    6,
    "Beräkna kroppsyta enligt Mosteller.",
    "body surface area",
    body,
    "m²",
    "√(vikt i kg × längd i cm / 3 600).",
    (w, h) => Math.sqrt((w * h) / 3600),
    "Skattad kroppsyta för vuxna. Osäker vid extrem kroppssammansättning. Ger ingen läkemedelsdos.",
    [bench("bsa_calculator"), pub("Mosteller, 1987", "3657876")],
  ),
  f(
    "ibw",
    "Ideal kroppsvikt",
    6,
    "Skatta referensvikt enligt Devine.",
    "ibw ideal body weight",
    [sex, tall],
    "kg",
    devine,
    ibw,
    "För vuxna från 152,4 cm. Beräknad referensvikt är inget personligt viktmål.",
    [bench("ideal_body_weight")],
  ),
  f(
    "abw",
    "Justerad kroppsvikt",
    6,
    "Beräkna vikt med justeringsfaktor 0,4.",
    "abw obesity obesitas",
    [sex, tall, weight],
    "kg",
    devine + " Lägg till 40 % av skillnaden mellan faktisk vikt och idealvikt.",
    (s, h, w) => ibw(s, h) + 0.4 * (w - ibw(s, h)),
    "För vuxna med övervikt. Val av viktmått varierar mellan läkemedel. Inte för självständig dosering.",
    [bench("adjusted_body_weight"), bench("ideal_body_weight")],
    (s, h, w) =>
      w < ibw(s, h) ? "Vikten understiger referensvikten." : undefined,
  ),
  f(
    "bmr",
    "BMR · Mifflin–St Jeor",
    13,
    "Skatta vuxnas energiförbrukning i vila.",
    "ree metabolism nutrition basalmetabolism",
    [age, sex, ...body],
    "kcal/dygn",
    "9,99 × kg + 6,25 × cm − 4,92 × år + 5 för män eller − 161 för kvinnor.",
    (a, s, w, h) => 9.99 * w + 6.25 * h - 4.92 * a + (s ? -161 : 5),
    "Modellen skattar vilometabolism hos friska vuxna. Varken uppmätt basalmetabolism eller totalt energibehov. Olämplig vid kritisk sjukdom.",
    [heval("human"), pub("Mifflin m.fl., 1990", "2305711")],
  ),
  f(
    "homa-ir",
    "HOMA-IR",
    6,
    "Skatta insulinresistens från fasteprover.",
    "diabetes insulin resistance",
    [
      { ...glucose, label: "Fasteglukos" },
      n("Fasteinsulin", "mIE/L", 0.01, 2000),
    ],
    "",
    "Fasteinsulin × fasteglukos i mmol/L / 22,5.",
    (g, i) => (g * i) / 22.5,
    "HOMA1 för fastande vuxna. Insulinbehandling och nedsatt betacellsfunktion påverkar utfallet. Saknar en universell diagnostisk gräns.",
    [bench("homa_ir"), pub("Matthews m.fl., 1985", "3899825")],
  ),
  f(
    "ckd-epi",
    "eGFR (CKD-EPI)",
    4,
    "Skatta njurfunktion med kreatinin enligt CKD-EPI 2021.",
    "njursvikt kidney renal failure filtration glomerulär",
    [age, sex, creat],
    gfr,
    "142 × min(r,1)^α × max(r,1)^−1,2 × 0,9938^ålder × F. r är kreatinin i mg/dL (µmol/L ÷ 88,4) delat med 0,7 för kvinnor eller 0,9 för män. α är −0,241 respektive −0,302 och F är 1,012 respektive 1.",
    (a, s, c) => {
      const r = c / 88.4 / (s ? 0.7 : 0.9);
      return (
        142 *
        Math.min(r, 1) ** (s ? -0.241 : -0.302) *
        Math.max(r, 1) ** -1.2 *
        0.9938 ** a *
        (s ? 1.012 : 1)
      );
    },
    stable,
    [
      kidney,
      pk,
      bench("ckd-epi_2021_creatinine"),
      pub("Inker m.fl., 2021", "34554658"),
    ],
  ),
  f(
    "lund-malmo",
    "Lund–Malmö reviderad",
    4,
    "Skatta relativt GFR med LMR-formeln.",
    "egfr kidney filtration njurfunktion",
    [age, sex, creat],
    gfr,
    "exp(X − 0,0158 × ålder + 0,438 × ln ålder). För kvinnor/män är basen 2,50/2,56 och gränsen 150/180 µmol/L. Under gränsen adderas 0,0121/0,00968 × (gräns − kreatinin) till basen, annars subtraheras 0,926 × ln(kreatinin/gräns).",
    (a, s, c) => {
      const k = s ? 150 : 180;
      return Math.exp(
        (s ? 2.5 : 2.56) +
          (c < k
            ? (s ? 0.0121 : 0.00968) * (k - c)
            : -0.926 * Math.log(c / k)) -
          0.0158 * a +
          0.438 * Math.log(a),
      );
    },
    stable,
    [pk, pub("Nyman m.fl., 2014", "24334413")],
  ),
  f(
    "cockcroft-gault",
    "Cockcroft–Gault",
    4,
    "Skatta kreatininclearance hos vuxna.",
    "crcl njurfunktion renal clearance",
    [age, sex, weight, creat],
    "mL/min",
    "(140 − ålder) × vikt / (72 × kreatinin i mg/dL), multiplicerat med 0,85 för kvinnor. µmol/L divideras med 88,4.",
    (a, s, w, c) => (((140 - a) * w) / ((72 * c) / 88.4)) * (s ? 0.85 : 1),
    "Vid stabil njurfunktion. Ger absolut skattat clearance, inte uppmätt clearance. Viktvalet har stor betydelse vid obesitas eller ödem.",
    [kidney, pub("Cockcroft och Gault, 1976", "1244564")],
  ),
  f(
    "schwartz",
    "Schwartz-formeln",
    15,
    "Skatta njurfunktion hos barn med bedside Schwartz.",
    "egfr njure pediatrics",
    [{ ...height, min: 30 }, creat],
    gfr,
    "0,413 × längd i cm / kreatinin i mg/dL (µmol/L ÷ 88,4).",
    (h, c) => (0.413 * h) / (c / 88.4),
    "För barn 1–17 år med stabilt kreatinin, utvecklad vid kronisk njursjukdom. Inte för spädbarn eller akut förändring.",
    [kidney, pk, pub("Schwartz m.fl., 2009", "19158356")],
  ),
  f(
    "fena",
    "FENa",
    4,
    "Beräkna fraktionell natriumutsöndring.",
    "aki fraktionell exkretion akut njurskada",
    [
      na,
      creat,
      n("U-Natrium", mmol, 0, 500),
      n("U-Kreatinin", mmol, 0.001, 150, ["µmol/L", 0.001]),
    ],
    "%",
    "100 × U-Na × P-kreatinin / (P-Na × U-kreatinin × 1 000), med U-kreatinin i mmol/L och P-kreatinin i µmol/L.",
    (s, c, u, k) => (100 * u * c) / (s * k * 1000),
    "Använd samtidiga urin- och blodprover hos vuxna. Diuretika och kronisk njursjukdom kan påverka resultatet. Avgör inte ensamt orsaken till njurskada.",
    [bench("compute_fena")],
  ),
  f(
    "natrium",
    "Korrigerat natrium",
    4,
    "Skatta natrium vid hyperglykemi enligt Hillier.",
    "hyponatremi diabetes högt blodsocker",
    [na, glucose],
    mmol,
    "Na + 0,024 × (glukos i mg/dL − 100). Glukos i mmol/L multipliceras med 18.",
    (s, g) => s + 0.024 * (18 * g - 100),
    "Utbildningsexempel för hyperglykemi hos vuxna. Sambandet varierar vid uttalad hyperglykemi. Jämför med uppmätt natrium och osmolalitet.",
    [
      bench("sodium_correction_hyperglycemia"),
      pub("Hillier m.fl., 1999", "10225241"),
    ],
    (_, g) =>
      g * 18 <= 100 ? "Metoden avser glukos över 100 mg/dL." : undefined,
  ),
  f(
    "osmolalitet",
    "Beräknad plasmaosmolalitet",
    4,
    "Skatta osmolalitet från natrium, glukos och urea.",
    "serum osmolality",
    [na, glucose, urea],
    "mOsm/kg",
    "2 × Na + glukos + urea (alla i mmol/L).",
    (s, g, u) => 2 * s + g + u,
    "Approximation för vuxna. Andra osmotiskt aktiva ämnen kan göra att uppmätt osmolalitet avviker. Utesluter inte intoxikation.",
    [bench("sOsm")],
  ),
  f(
    "tonicitet",
    "Effektiv osmolalitet",
    6,
    "Skatta tonicitet utan urea vid hyperglykemi.",
    "hhs diabetes osmolaritet",
    [na, glucose],
    "mOsm/L",
    "2 × uppmätt Na + glukos (mmol/L).",
    (s, g) => 2 * s + g,
    "Beräknad effektiv osmolaritet hos vuxna, ett närmevärde för tonicitet. Skilj från uppmätt osmolalitet i mOsm/kg. Avgör inte ensam om HHS föreligger.",
    [heval()],
  ),
  f(
    "vatten",
    "Fritt vattenunderskott",
    4,
    "Skatta vattenunderskott vid hypernatremi.",
    "hypernatremia dehydration dehydrering",
    [na, age, sex, weight],
    "L",
    "Vikt × vattenandel × (Na / 140 − 1). Under 65 år används 0,6 för män och 0,5 för kvinnor. Från 65 år används 0,5 respektive 0,45.",
    (s, a, k, w) =>
      w * (a < 65 ? (k ? 0.5 : 0.6) : k ? 0.45 : 0.5) * (s / 140 - 1),
    "Teoretisk uppskattning hos vuxna med hypernatremi. Pågående förluster ingår inte. Resultatet är ingen ordination eller korrigeringstakt.",
    [bench("free_water_deficit")],
    (s) =>
      s <= 140 ? "Beräkningen avser natrium över 140 mmol/L." : undefined,
  ),
  f(
    "adrogue",
    "Adrogué–Madias",
    4,
    "Modellera förändring i natrium efter en liter vätska.",
    "hyponatremi hypernatremi",
    [
      na,
      n("Totalt kroppsvatten", "L", 1, 300),
      n("Natrium i lösningen", mmol, 0, 1200),
      n("Kalium i lösningen", mmol, 0, 1000),
    ],
    mmol,
    "(Na i lösningen + K i lösningen − P-Na) / (totalt kroppsvatten + 1).",
    (s, w, a, k) => (a + k - s) / (w + 1),
    "Teoretisk förändring hos vuxna i ett slutet system. Diures och pågående förluster kan ge stora avvikelser. Inte för behandlingsplanering.",
    [heval("human"), pub("Adrogué och Madias, 2000", "10816188")],
  ),
  f(
    "kalcium",
    "Korrigerat kalcium",
    4,
    "Justera totalt kalcium för albumin.",
    "hypokalcemi hyperkalcemi calcium",
    [n("P-Kalcium", mmol, 0.1, 10, ["mg/dL", 1 / 4.008]), albumin],
    mmol,
    "Totalt kalcium + 0,8 × (4 − albumin/10) / 4,008. Albumin anges i g/L.",
    (c, a) => c + (0.8 * (4 - a / 10)) / 4.008,
    "Klassisk approximation för vuxna med lågt albumin. Otillförlitlig vid kritisk sjukdom och rubbat pH. Joniserat kalcium är ett separat prov.",
    [bench("calcium_correction")],
  ),
  f(
    "fib-4",
    "FIB-4",
    3,
    "Skatta risk för leverfibros med ASAT, ALAT och TPK.",
    "masld nafld hepatit cirros liver fibrosis",
    [age, ast, alt, { ...plt, min: 1 }],
    "",
    "Ålder × ASAT / (TPK × √ALAT). Båda enzymerna i U/L, multiplicera µkat/L med 60.",
    (a, s, l, p) => (a * s * 60) / (p * Math.sqrt(l * 60)),
    "För vuxna med kronisk leversjukdom. Akut hepatit, annan trombocytopeni och ålder påverkar värdet. Bedöm tillsammans med etiologi och eventuell elastografi.",
    [bench("fibrosis_4"), pub("Sterling m.fl., 2006", "16729309")],
  ),
  f(
    "apri",
    "APRI",
    3,
    "Beräkna ASAT–trombocytindex vid leversjukdom.",
    "hepatit leverfibros cirros",
    [
      ast,
      { ...ast, label: "Övre referensgräns för ASAT", min: 0.001 },
      { ...plt, min: 1 },
    ],
    "",
    "100 × (ASAT / övre referensgräns) / TPK.",
    (s, u, p) => (100 * s) / u / p,
    "Utvecklat vid kronisk hepatit C hos vuxna. Kräver laboratoriets egen ASAT-gräns. Andra orsaker till lågt TPK kan höja indexet.",
    [liver, pub("Wai m.fl., 2003", "12883497")],
  ),
  f(
    "meld",
    "MELD",
    3,
    "Beräkna äldre MELD-poäng vid leversjukdom.",
    "cirros levertransplantation",
    meldFields,
    "poäng",
    meldText,
    (b, i, c, d) => Math.min(40, meld(b, i, c, d)),
    cirrhosis,
    [liver, bench("meldna")],
  ),
  f(
    "meld-na",
    "MELD-Na",
    3,
    "Justera MELD-poäng för natrium.",
    "cirros levertransplantation",
    [...meldFields, na],
    "poäng",
    meldText +
      " Vid MELD > 11 adderas (137 − Na) × (1,32 − 0,033 × MELD) före slutavrundning. Begränsa Na till 125–137.",
    (b, i, c, d, s) => {
      const m = meld(b, i, c, d);
      return Math.min(
        40,
        m <= 11
          ? m
          : Math.round(
              m + (137 - Math.max(125, Math.min(137, s))) * (1.32 - 0.033 * m),
            ),
      );
    },
    cirrhosis,
    [bench("meldna")],
  ),
  f(
    "bf",
    "Beräknat förlossningsdatum",
    14,
    "Beräkna BF från senaste menstruation.",
    "due date pregnancy graviditet naegeles regel",
    [
      menstrual,
      n(
        "Cykellängd",
        "dagar",
        15,
        60,
        undefined,
        "Vanlig tid mellan två menstruationer",
        true,
      ),
    ],
    "",
    "Första mensdagen + 280 dagar + (cykellängd − 28) dagar.",
    (d, c) =>
      new Date((d + 280 + c - 28) * 86400000).toISOString().slice(0, 10),
    pregnancy,
    [bench("estimated_due_date")],
  ),
  f(
    "graviditetslangd",
    "Graviditetslängd",
    14,
    "Visa fullgångna veckor och dagar.",
    "gestationsålder pregnancy graviditetsvecka",
    [menstrual, { date: true, label: "Datum för bedömning" }],
    "",
    "Antal dagar sedan senaste mensstart delat i hela veckor och kvarvarande dagar.",
    (d, t) =>
      Math.floor((t - d) / 7) +
      (t - d >= 7 && t - d < 14 ? " vecka + " : " veckor + ") +
      ((t - d) % 7) +
      ((t - d) % 7 === 1 ? " dag" : " dagar"),
    pregnancy,
    [bench("estimated_gestational_age")],
    (d, t) =>
      t < d || t - d > 315
        ? "Kontrollera datum och ordningsföljd. Verktyget visar 0–45 veckor."
        : undefined,
  ),
  f(
    "holliday-segar",
    "Holliday–Segar",
    15,
    "Beräkna teoretiskt underhållsbehov av vätska.",
    "barn vätskebehov pediatrics",
    [n("Barnets vikt", "kg", 2, 100)],
    "mL/dygn",
    "100 mL/kg för de första 10 kg, 50 mL/kg för nästa 10 kg och därefter 20 mL/kg.",
    (w) =>
      100 * Math.min(w, 10) +
      50 * Math.min(Math.max(0, w - 10), 10) +
      20 * Math.max(w - 20, 0),
    "För stabila barn efter nyföddhetsperioden. Omfattar inte dehydrering, chock eller pågående förluster. Vid njur- eller hjärtsjukdom krävs individuell bedömning. Ingen ordination.",
    [heval("human"), pub("Holliday och Segar, 1957", "13431307")],
  ),
];
