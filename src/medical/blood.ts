import {
  type Tool,
  number as n,
  mmol,
  kPa,
  na,
  albumin,
  bench,
  heval,
  formula as f,
  fmt,
  vital,
} from "./model";
const h = n(
  "Aktuellt bikarbonat",
  mmol,
  0.1,
  80,
  undefined,
  "HCO₃⁻ från samma prov, inte standardbikarbonat",
);
const co = n(
    "PaCO₂",
    "kPa",
    0.1,
    40,
    ["mmHg", kPa],
    "Arteriellt koldioxidtryck",
  ),
  o = n("PaO₂", "kPa", 0.1, 100, ["mmHg", kPa]),
  fi = n(
    "FiO₂",
    "%",
    21,
    100,
    ["fraktion", 100],
    "Inandad syrgashalt. Rumsluft motsvarar 21 %.",
  );
const gap = [na, n("P-Klorid", mmol, 20, 200), h];
const limit =
  "För vuxna. Jämför med lokala referensintervall. Albumin och mätmetod påverkar anjongapet. Bedöm även laktat, ketoner och njurfunktion.";
const context =
  "För övning med arteriella prover från vuxna. Kontrollera provtyp, provkvalitet och tidsförlopp. Kompensationsregler är approximationer. Normalt pH utesluter inte blandrubbning.";
const method =
  "Winters formel ger förväntat PaCO₂ i mmHg vid metabol acidos som 1,5 × HCO₃⁻ + 8 ± 2. Multiplicera med 0,133322368 för kPa.";
const comp =
  "Vid primär respiratorisk rubbning beräknas HCO₃⁻ från 24 mmol/L. Per 10 mmHg över 40 stiger det akut med 1 och kroniskt med 3,5. Per 10 mmHg under 40 sjunker det med 2 respektive 4.";
function expected(c: number) {
  const d = (c / kPa - 40) / 10;
  return (
    "Förväntat HCO₃⁻ vid primär respiratorisk rubbning är cirka " +
    fmt(24 + d * (d >= 0 ? 1 : 2)) +
    " akut och " +
    fmt(24 + d * (d >= 0 ? 3.5 : 4)) +
    " mmol/L kroniskt."
  );
}
function winter(b: number, c: number) {
  const mid = b * 1.5 + 8,
    lo = (mid - 2) * kPa,
    hi = (mid + 2) * kPa;
  return [
    "Förväntat PaCO₂ enligt Winter är " + fmt(lo) + "–" + fmt(hi) + " kPa.",
    c < lo - 1e-10
      ? "Lägre än förväntat. Överväg samtidig respiratorisk alkalos."
      : c > hi + 1e-10
        ? "Högre än förväntat. Överväg samtidig respiratorisk acidos."
        : "Inom förväntat intervall vid metabol acidos.",
  ];
}
const gas: Tool = {
  id: "blodgas",
  title: "Arteriell blodgastolkning",
  specialty: 5,
  lab: true,
  kind: "Algoritm",
  desc: "Tolka syra–basstatus steg för steg.",
  keywords:
    "abg acid base gas blandade syra basrubbningar metabol acidos alkalos respiratorisk kompensation",
  fields: [n("Arteriellt pH", "", 6.4, 8.2), co, h],
  method:
    "Jämför pH med 7,35–7,45, PaCO₂ med 35–45 mmHg och HCO₃⁻ med 22–26 mmol/L. " +
    method +
    " Vid metabol alkalos används 40 + 0,7 × (HCO₃⁻ − 24) mmHg. " +
    comp,
  context:
    context +
    " Komplettera med anjongap och kontrollera att de inmatade värdena hör ihop. Verktyget prövar möjliga mekanismer separat.",
  sources: [heval(), vital(5369)],
  calc: (ph, c, b) => {
    const mm = c / kPa,
      steps: string[] = [];
    const value =
      ph < 7.35 ? "Acidemi" : ph > 7.45 ? "Alkalemi" : "pH inom intervallet";
    steps.push("pH " + fmt(ph, 3) + " motsvarar " + value.toLowerCase() + ".");
    steps.push(
      "PaCO₂ är " +
        (mm > 45 + 1e-9
          ? "högt och verkar försurande"
          : mm < 35 - 1e-9
            ? "lågt och verkar alkaliserande"
            : "inom intervallet") +
        ". HCO₃⁻ är " +
        (b < 22
          ? "lågt och verkar försurande"
          : b > 26
            ? "högt och verkar alkaliserande"
            : "inom intervallet") +
        ".",
    );
    if (b < 22)
      steps.push(
        "Pröva metabol acidos som primär rubbning. " + winter(b, c).join(" "),
      );
    if (b > 26)
      steps.push(
        "Vid primär metabol alkalos förväntas PaCO₂ omkring " +
          fmt((40 + 0.7 * (b - 24)) * kPa) +
          " kPa. Jämför med uppmätt " +
          fmt(c) +
          " kPa.",
      );
    if (mm < 35 - 1e-9 || mm > 45 + 1e-9)
      steps.push(
        "Pröva primär respiratorisk " +
          (mm < 35 ? "alkalos" : "acidos") +
          ". " +
          expected(c),
      );
    if ((mm > 45 + 1e-9 && b < 22) || (mm < 35 - 1e-9 && b > 26))
      steps.push(
        "Båda komponenterna driver pH åt samma håll. Misstänk blandad rubbning eller felaktiga indata.",
      );
    steps.push(
      "Kontrollera även anjongap och kliniskt förlopp innan du drar slutsatser.",
    );
    return { value, steps };
  },
};
export const blood: Tool[] = [
  gas,
  {
    ...gas,
    id: "winter",
    title: "Winters formel",
    desc: "Bedöm respiratorisk kompensation vid metabol acidos.",
    keywords: "winter förväntad respiratorisk kompensation",
    fields: [{ ...h, max: 22 }, co],
    method,
    context,
    calc: (b, c) => ({
      value: fmt((b * 1.5 + 8) * kPa) + " ± " + fmt(2 * kPa),
      unit: "kPa",
      steps: winter(b, c),
    }),
  },
  {
    ...gas,
    id: "metabol-kompensation",
    title: "Metabol kompensation",
    desc: "Skatta förväntat bikarbonat vid respiratorisk rubbning.",
    keywords: "förväntad metabol kompensation respiratorisk acidos alkalos",
    fields: [co],
    method: comp,
    context,
    calc: (c) => ({ value: fmt(c / kPa) + " mmHg", meaning: expected(c) }),
  },
  f(
    "anjongap",
    "Anjongap",
    5,
    "Beräkna anjongap utan kalium.",
    "anion gap acidos ag",
    gap,
    mmol,
    "Na − (Cl + HCO₃⁻).",
    (s, l, b) => s - l - b,
    limit,
    [bench("anion_gap"), vital(4188)],
  ),
  f(
    "anjongap-albumin",
    "Albuminkorrigerat anjongap",
    5,
    "Korrigera anjongap för albuminnivå.",
    "anion gap hypoalbuminemi acidos",
    [...gap, albumin],
    mmol,
    "Na − Cl − HCO₃⁻ + 0,25 × (40 − albumin i g/L).",
    (s, l, b, a) => s - l - b + 0.25 * (40 - a),
    limit,
    [bench("albumin_corrected_anion")],
  ),
  f(
    "delta-gap",
    "Delta Gap",
    5,
    "Beräkna ökningen av anjongapet från 12.",
    "delta ag acidos",
    gap,
    mmol,
    "Na − Cl − HCO₃⁻ − 12. Här avses ΔAG.",
    (s, l, b) => s - l - b - 12,
    limit + " Beteckningen används även för andra formler.",
    [bench("delta_gap")],
  ),
  f(
    "delta-ratio",
    "Delta Ratio",
    5,
    "Jämför ökat anjongap med sänkt bikarbonat.",
    "delta kvot blandrubbning",
    gap,
    "",
    "(Na − Cl − HCO₃⁻ − 12) / (24 − HCO₃⁻).",
    (s, l, b) => (s - l - b - 12) / (24 - b),
    limit +
      " Endast vid förhöjt gap och sänkt bikarbonat. Små ändringar nära 24 ger stora utslag.",
    [bench("delta_ratio"), vital(5269)],
    (s, l, b) =>
      b >= 24 || s - l - b <= 12
        ? "Kvoten förutsätter HCO₃⁻ under 24 och anjongap över 12."
        : undefined,
  ),
  f(
    "pf-kvot",
    "PaO₂/FiO₂-kvot",
    1,
    "Beräkna P/F-kvoten för arteriell syresättning.",
    "ards pf ratio hypoxi oxygenation",
    [o, fi],
    "mmHg",
    "PaO₂ i kPa / 0,133322368 / (FiO₂ i procent / 100).",
    (a, b) => a / kPa / (b / 100),
    "För vuxna med känd FiO₂. Lägre kvot talar för sämre syresättning. Påverkas av PEEP och osäker syrehalt. Ger ingen ARDS-diagnos.",
    [heval(), bench("sofa")],
  ),
  f(
    "aa-gradient",
    "A–a-gradient",
    1,
    "Jämför alveolärt och arteriellt syrgastryck.",
    "hypoxemi hypoxi dyspné blodgas",
    [o, co, fi],
    "kPa",
    "(FiO₂ / 100) × (760 − 47) × 0,133322368 − PaCO₂ / 0,8 − PaO₂.",
    (a, c, b) => (b / 100) * 713 * kPa - c / 0.8 - a,
    "Förenklad alveolär gasekvation för vuxna vid havsnivå och respiratorisk kvot 0,8. Påverkas av ålder, höjd och syrgastillförsel. Stor gradient kan ses vid shunt eller störd ventilation/perfusion.",
    [vital(5325)],
  ),
];
