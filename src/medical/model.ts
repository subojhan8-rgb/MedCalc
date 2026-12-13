export const specialties = [
  "Kardiologi",
  "Lungmedicin",
  "Akutmedicin",
  "Gastroenterologi",
  "Njurmedicin",
  "Blodgas",
  "Endokrinologi",
  "Neurologi",
  "Infektionsmedicin",
  "Hematologi",
  "Psykiatri",
  "Kirurgi",
  "Reumatologi",
  "Geriatrik",
  "Obstetrik",
  "Pediatrik",
] as const;
export type Kind =
  | "Beräkning"
  | "Riskmodell"
  | "Screening"
  | "Klassifikation"
  | "Diagnostiska kriterier"
  | "Bedömningsskala"
  | "Algoritm";
export type Field = {
  label: string;
  help?: string;
  unit?: string;
  alt?: [string, number];
  min?: number;
  max?: number;
  integer?: boolean;
  date?: boolean;
  options?: string[];
  points?: (value: number) => number;
};
export type Result = {
  value: number | string;
  unit?: string;
  meaning?: string;
  tone?: "green" | "yellow" | "orange" | "red";
  steps?: string[];
  parts?: [string, number][];
};
export type Source = [string, string];
export type Tool = {
  id: string;
  title: string;
  specialty: number;
  desc: string;
  keywords: string;
  kind: Kind;
  fields: Field[];
  method: string;
  context: string;
  sources: Source[];
  calc: (...values: number[]) => Result;
  validate?: (...values: number[]) => string | undefined;
  lab?: boolean;
  criteria?: boolean;
};
export const number = (
  label: string,
  unit: string,
  min: number,
  max: number,
  alt?: [string, number],
  help?: string,
  integer = false,
): Field => ({ label, unit, min, max, alt, help, integer });
export const choice = (
  label: string,
  options: string[],
  help?: string,
): Field => ({ label, options, help });
export const yes = (label: string, help?: string) =>
  choice(label, ["Nej", "Ja"], help);
export const age = number("Ålder", "år", 18, 125, undefined, "Fyllda år", true),
  sex = choice("Kön enligt formeln", ["Man", "Kvinna"]),
  weight = number("Kroppsvikt", "kg", 10, 650, ["g", 0.001]),
  height = number("Längd", "cm", 50, 280, ["m", 100]);
export const mmol = "mmol/L",
  na = number("P-Natrium", mmol, 60, 220),
  glucose = number("P-Glukos", mmol, 0.1, 150, ["mg/dL", 1 / 18]),
  albumin = number("P-Albumin", "g/L", 1, 100, ["g/dL", 10]),
  urea = number("P-Urea", mmol, 0, 200, ["BUN mg/dL", 1 / 2.8]),
  creat = number("P-Kreatinin", "µmol/L", 1, 5000, ["mg/dL", 88.4]),
  bili = number("P-Bilirubin", "µmol/L", 0, 3000, ["mg/dL", 17.1]),
  plt = number("Trombocyter", "×10⁹/L", 0, 4000),
  inr = number("PK(INR)", "", 0.1, 30);
export const sbp = number("Systoliskt blodtryck", "mmHg", 1, 400),
  dbp = number("Diastoliskt blodtryck", "mmHg", 0, 300),
  hr = number("Hjärtfrekvens", "slag/min", 1, 350),
  rr = number("Andningsfrekvens", "andetag/min", 0, 150);
export const pressure = (s: number, d: number) =>
  s <= d ? "Systoliskt tryck måste överstiga diastoliskt tryck." : undefined;
export const kPa = 0.133322368;
export const bench = (name: string): Source => [
  "MedCalc-Bench Verified · 8015921",
  "https://github.com/nikhilk7153/MedCalc-Bench-Verified/blob/801592132bfd833f049b517a4e013e00a5fc40fa/calculator_implementations/" +
    name +
    ".py",
];
export const mimic = (name: string): Source => [
  "MIT-LCP · MIMIC-IV · e3e0310",
  "https://github.com/MIT-LCP/mimic-code/blob/e3e0310d9ad49dfba7947f630a55e4c7fdfa68f2/mimic-iv/concepts/" +
    name +
    ".sql",
];
export const heval = (name = "abg"): Source => [
  "Heval · 539b7e8 · teknisk jämförelse",
  "https://github.com/radioxoma/heval/blob/539b7e8fb13bac5f64ae7bd550fc85d21d2a55d4/heval/" +
    name +
    ".py",
];
export const cran = (p: string, v: string, file: string): Source => [
  p + " " + v + " · CRAN",
  "https://github.com/cran/" + p + "/blob/" + v + "/R/" + file + ".R",
];
export const pub = (name: string, pmid: string): Source => [
  name,
  "https://pubmed.ncbi.nlm.nih.gov/" + pmid + "/",
];
export function fmt(x: number, digits = 2) {
  return x.toLocaleString("sv-SE", {
    maximumFractionDigits: digits,
    useGrouping: false,
  });
}
export function parse(
  field: Field,
  raw: string,
  alt = false,
): number | undefined {
  if (!raw?.trim()) return;
  if (field.date) {
    if (
      !/^\d{4}-\d\d-\d\d$/.test(raw) ||
      raw < "1900-01-01" ||
      raw > "2100-12-31"
    )
      return;
    const ms = Date.parse(raw);
    return Number.isFinite(ms) &&
      new Date(ms).toISOString().slice(0, 10) === raw
      ? ms / 86400000
      : undefined;
  }
  if (!/^\d+(?:[.,]\d+)?$/.test(raw.trim())) return;
  const n = Number(
    (
      Number(raw.replace(",", ".")) * (alt && field.alt ? field.alt[1] : 1)
    ).toPrecision(14),
  );
  if (
    !Number.isFinite(n) ||
    (field.integer && !Number.isInteger(n)) ||
    (field.options && !field.options[n]) ||
    n < (field.min ?? 0) ||
    n > (field.max ?? Infinity)
  )
    return;
  return n;
}
export function evaluate(t: Tool, inputs: string[], alts: boolean[] = []) {
  const values = t.fields.map((f, i) => parse(f, inputs[i], alts[i]));
  const count = values.filter((x) => x !== undefined).length;
  if (count !== values.length) return { values, count };
  const v = values as number[];
  const error = t.validate?.(...v);
  if (error) return { values, count, error };
  const result = t.calc(...v);
  if (typeof result.value === "number" && !Number.isFinite(result.value))
    return { values, count, error: "Kontrollera värdena." };
  return { values, count, result };
}
export const display = (r: Result) =>
  [typeof r.value === "number" ? fmt(r.value) : r.value, r.unit]
    .filter(Boolean)
    .join(" ");
export function journal(t: Tool, r: Result) {
  const scored = r.parts
    ?.filter(([, n]) => n !== 0)
    .map(([label, n]) => label + " (" + fmt(n) + " p)");
  return [
    t.title + " gav " + display(r) + ".",
    scored?.length ? "Poänggivande faktorer: " + scored.join(", ") + "." : "",
    r.meaning,
    r.steps?.join(" "),
  ]
    .filter(Boolean)
    .join(" ");
}
export function formula(
  id: string,
  title: string,
  specialty: number,
  desc: string,
  keywords: string,
  fields: Field[],
  unit: string,
  method: string,
  fn: (...v: number[]) => number | string,
  context: string,
  sources: Source[],
  validate?: Tool["validate"],
): Tool {
  return {
    id,
    title,
    specialty,
    desc,
    keywords,
    fields,
    kind: "Beräkning",
    method,
    context,
    sources,
    calc: (...v) => ({ value: fn(...v), unit }),
    validate,
    lab: fields.some((f) => f.unit?.includes("/L") || f.unit === "kPa"),
  };
}
export const scoreField = (
  f: Field,
  points: (x: number) => number = (x) => x,
): Field => ({ ...f, points });
export const item = (label: string, weight = 1, help?: string) =>
  scoreField(yes(label, help), (x) => x * weight);
export function score(
  id: string,
  title: string,
  specialty: number,
  desc: string,
  keywords: string,
  kind: Kind,
  fields: Field[],
  max: number,
  context: string,
  sources: Source[],
  interpret: (n: number) => Omit<Result, "value">,
  validate?: Tool["validate"],
): Tool {
  return {
    id,
    title,
    specialty,
    desc,
    keywords,
    kind,
    fields,
    context,
    sources,
    method:
      "Summera delpoängen vid varje svar. Högsta möjliga poäng är " +
      fmt(max) +
      ".",
    validate,
    criteria: kind === "Screening" || kind === "Diagnostiska kriterier",
    calc: (...v) => {
      const parts = fields.map((f, i): [string, number] => [
        f.label,
        f.points!(v[i]),
      ]);
      const value = parts.reduce((s, [, p]) => s + p, 0);
      return {
        value,
        unit: "av " + fmt(max) + " poäng",
        parts,
        ...interpret(value),
      };
    },
  };
}
export const vital = (line: number): Source => [
  "VitalDB · teknisk jämförelse · bed17b9",
  "https://github.com/vitaldb/medcalc/blob/bed17b93acb83246ad86e6338ebea23e95480ec7/medcalc/calculator.py#L" +
    line,
];
export const caliper = (id: string): Source => [
  "Caliper · teknisk jämförelse · cff87f5",
  "https://github.com/NahButch/caliper-mcp/blob/cff87f56bb272bbca0316c9007d0c03ee3e0f4a3/src/scores/" +
    id +
    ".rs",
];
