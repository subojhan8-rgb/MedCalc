import {
  type Tool,
  number as n,
  age,
  sex,
  creat,
  cran,
  formula as f,
  pub,
} from "./model";
const units = "mL/min/1,73 m²",
  helpers = cran("egfr", "2.0.0", "helpers"),
  nephro = cran("nephro", "1.5", "nephro"),
  rate = n("Relativt eGFR", units, 0, 350);
const urine = n("U-Kreatinin", "mmol/L", 0.001, 150, ["µmol/L", 0.001]);
const urineInfo =
  "För vuxna. Ange koncentrationerna från samma urinprov. Feber, ansträngning och avvikande muskelmassa kan påverka kvoten. Resultatet visar en kvot och fastställer inte kronisk njursjukdom.";
export const kidneyTools: Tool[] = [
  {
    kind: "Klassifikation",
    id: "ckd",
    title: "Kronisk njursjukdom · G-stadium",
    specialty: 4,
    lab: true,
    fields: [rate],
    desc: "Klassificera relativt GFR enligt KDIGO.",
    keywords: "ckd chronic kidney disease stadieindelning njursvikt",
    context:
      "Vid etablerad kronisk njursjukdom hos vuxna. Ett enda prov räcker inte för diagnos. Bedöm varaktighet över minst tre månader, orsak och albuminuri. G1 och G2 kräver andra tecken på njurskada för CKD-diagnos. Inte vid snabbt ändrad njurfunktion.",
    method:
      "G1 ≥ 90, G2 från 60 till < 90, G3a från 45 till < 60, G3b från 30 till < 45, G4 från 15 till < 30 och G5 < 15 mL/min/1,73 m².",
    sources: [
      helpers,
      [
        "epocakir · KDIGO 2012",
        "https://github.com/alwinw/epocakir/blob/45377a58e1b05ed84734262eee1b3219d408dfab/R/ckd.R#L621",
      ],
    ],
    calc: (g) => {
      const i = [15, 30, 45, 60, 90].filter((x) => g >= x).length;
      return {
        value: ["G5", "G4", "G3b", "G3a", "G2", "G1"][i],
        meaning: [
          "Njursvikt i G5-intervallet.",
          "Kraftigt nedsatt GFR.",
          "Måttligt till kraftigt nedsatt GFR.",
          "Lätt till måttligt nedsatt GFR.",
          "Lätt nedsatt GFR.",
          "Normalt eller högt GFR.",
        ][i],
      };
    },
  },
  f(
    "absolut-gfr",
    "Absolut GFR",
    4,
    "Räkna om relativt GFR med hjälp av kroppsyta.",
    "njurfunktion bsa egfr filtration",
    [rate, n("Kroppsyta", "m²", 0.1, 6)],
    "mL/min",
    "Relativt GFR × kroppsyta i m² / 1,73.",
    (g, b) => (g * b) / 1.73,
    "För omräkning av en vuxens kroppsytenormaliserade värde. Använd inte formeln om värdet redan är absolut. Osäkerhet i både GFR och kroppsyta påverkar resultatet.",
    [helpers, cran("clinPK", "0.13.0", "relative2absolute")],
  ),
  f(
    "ckd-epi-kombinerad",
    "eGFR · Kreatinin och cystatin C",
    4,
    "Skatta GFR med kombinerad CKD-EPI 2021.",
    "njurfunktion cys renal",
    [age, sex, creat, n("Cystatin C", "mg/L", 0.01, 30)],
    units,
    "135 × min(r,1)^α × max(r,1)^−0,544 × min(c,1)^−0,323 × max(c,1)^−0,778 × 0,9961^ålder × F. c är cystatin C / 0,8. r är kreatinin i µmol/L delat med 88,4 och därefter med 0,7 för kvinnor eller 0,9 för män. α är −0,219 respektive −0,144 och F är 0,963 respektive 1.",
    (a, s, k, c) => {
      const r = k / 88.4 / (s ? 0.7 : 0.9),
        q = c / 0.8;
      return (
        135 *
        Math.min(r, 1) ** (s ? -0.219 : -0.144) *
        Math.max(r, 1) ** -0.544 *
        Math.min(q, 1) ** -0.323 *
        Math.max(q, 1) ** -0.778 *
        0.9961 ** a *
        (s ? 0.963 : 1)
      );
    },
    "För vuxna med stabil funktion och standardiserade analyser. Muskelmassa, kortisonbehandling och tyreoidearubbningar kan påverka filtrationsmarkörerna.",
    [
      cran("egfr", "2.0.0", "ckd-epi"),
      nephro,
      pub("Inker m.fl., 2021", "34554658"),
    ],
  ),
  f(
    "uacr",
    "Albumin/kreatinin-kvot",
    4,
    "Beräkna U-ACR i ett stickprov.",
    "albuminuri uacr njurskada",
    [n("U-Albumin", "mg/L", 0, 50000), urine],
    "mg/mmol",
    "U-albumin i mg/L delat med U-kreatinin i mmol/L.",
    (a, c) => a / c,
    urineInfo,
    [nephro],
  ),
  f(
    "upcr",
    "Protein/kreatinin-kvot",
    4,
    "Beräkna U-PCR i ett stickprov.",
    "proteinuri upcr njurskada",
    [n("U-Protein", "mg/L", 0, 100000, ["g/L", 1000]), urine],
    "mg/mmol",
    "U-protein i mg/L delat med U-kreatinin i mmol/L.",
    (a, c) => a / c,
    urineInfo,
    [nephro],
  ),
];
