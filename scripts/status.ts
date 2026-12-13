import { readFileSync, writeFileSync } from "node:fs";
import { tools, byId } from "../src/catalog";
import { specialties } from "../src/medical/model";
const requested: Record<string, string[]> = JSON.parse(
  readFileSync("scripts/inventory.json", "utf8"),
);
const mapping: Record<number, Record<number, string>> = {
  0: {
    0: "cha2ds2-vasc",
    2: "has-bled",
    3: "heart",
    4: "edacs",
    5: "timi-stemi timi-nstemi",
    6: "grace",
    7: "killip",
    13: "qtc-bazett",
    14: "qtc-fridericia",
    15: "qtc-framingham",
    16: "map",
  },
  1: {
    0: "curb-65",
    1: "crb-65",
    3: "psi",
    4: "wells-le",
    5: "wells-dvt",
    7: "perc",
    16: "aa-gradient",
    17: "pf-kvot",
  },
  2: {
    1: "sofa",
    2: "qsofa",
    3: "sirs",
    4: "sepsis-3",
    5: "apache-ii",
    6: "gcs",
    8: "avpu",
    9: "mews",
  },
  3: {
    0: "child-pugh",
    1: "meld",
    2: "meld-na",
    3: "meld-3",
    7: "fib-4",
    8: "apri",
    10: "gbs",
  },
  4: {
    0: "ckd-epi",
    1: "lund-malmo",
    2: "cockcroft-gault",
    4: "kdigo-aki",
    5: "ckd",
    16: "uacr upcr",
    6: "fena",
    8: "anjongap",
    9: "anjongap-albumin",
    10: "natrium",
    11: "osmolalitet",
    13: "vatten",
    14: "adrogue",
    15: "kalcium",
  },
  5: {
    0: "blodgas",
    1: "blodgas",
    2: "blodgas",
    3: "blodgas",
    4: "blodgas",
    5: "winter",
    6: "blodgas",
    7: "metabol-kompensation",
    8: "delta-gap",
    9: "delta-ratio",
    10: "blodgas",
  },
  6: {
    3: "tonicitet",
    5: "homa-ir",
    6: "bmi",
    7: "ibw",
    8: "abw",
    9: "bsa",
    10: "bmr",
  },
  7: { 10: "cha2ds2-vasc" },
  8: { 1: "mcisaac", 2: "feverpain" },
  9: { 2: "padua" },
  11: { 9: "rcri" },
  12: { 1: "das28-crp", 2: "das28-sr" },
  14: { 0: "bf", 1: "graviditetslangd", 3: "apgar" },
  15: { 1: "pews", 3: "westley", 5: "holliday-segar", 6: "schwartz" },
};
const partial: Record<string, string> = {
  uacr: "Kvoterna beräknas. Klassifikation återstår",
  ckd: "G-stadium. Fullständig CGA-bedömning återstår",
  psi: "Numerisk del, klass I-urval saknas",
  pews: "Brighton, förbedömda delpoäng",
  bmr: "Vilometabolism som approximation",
  blodgas: "Del av stegvis tolkning, inga separata diagnossidor",
  edacs: "Poängdelen, ej fullständigt protokoll",
  tonicitet: "Beräknad osmolaritet som approximation",
};
const used = new Set<string>();
let complete = 0,
  part = 0,
  todo = 0;
const link = (id: string) => {
  const t = byId(id);
  if (!t) throw Error(id);
  return (
    "[" + t.title + "](https://subojhan8-rgb.github.io/MedCalc/#/" + id + ")"
  );
};
const sections = Object.entries(requested)
  .map(([name, items], i) => {
    return (
      "## " +
      name +
      "\n\n" +
      items
        .map((item, j) => {
          const ids = mapping[i]?.[j]?.split(" ") ?? [];
          if (!ids.length) {
            todo++;
            return (
              "- [ ] " +
              item +
              " — " +
              (i === 10 ||
              [
                "NEWS2",
                "MMSE",
                "MoCA",
                "MUST",
                "MNA",
                "Clinical Frailty Scale",
                "Caprini Score",
                "BASDAI",
                "NIHSS",
              ].includes(item)
                ? "Rättighets- och källkontroll återstår"
                : "Källkontroll, rättighetsbedömning och implementation återstår")
            );
          }
          ids.forEach((x) => used.add(x));
          const note = partial[ids[0]];
          if (note) part++;
          else complete++;
          return (
            "- [" +
            (note ? " " : "x") +
            "] " +
            item +
            " — " +
            (note ? "Delvis. " + note + ". " : "") +
            ids.map(link).join(" och ")
          );
        })
        .join("\n")
    );
  })
  .join("\n\n");
const text =
  "# Verktygsstatus\n\n" +
  tools.length +
  " interaktiva sidor för fiktiva övningsfall. Ingen är oberoende medicinskt granskad. Kryss betyder implementerad beräkning eller skala. Det innebär varken kliniskt godkännande eller att alla önskade fördjupningar finns.\n\n" +
  (complete + part + todo) +
  " rader i önskelistan. " +
  complete +
  " implementerade, " +
  part +
  " delvis täckta, " +
  todo +
  " återstår. TIMI-raden omfattar två verktyg. Strokerisk förekommer i två specialiteter och vissa blodgasdelar delar sida.\n\n## Alla implementerade sidor\n\n| Verktyg | Specialitet | Typ | Teknisk källa |\n|---|---|---|---|\n" +
  tools
    .map(
      (t) =>
        "| " +
        link(t.id) +
        " | " +
        specialties[t.specialty] +
        " | " +
        t.kind +
        " | " +
        t.sources
          .filter(([, href]) => href.includes("github.com"))
          .map(([s, href]) => "[" + s + "](" + href + ")")
          .join(", ") +
        " |",
    )
    .join("\n") +
  "\n\n## Tillkommande verktyg\n\n" +
  tools
    .filter((t) => !used.has(t.id))
    .map((t) => link(t.id))
    .join(", ") +
  "\n\n" +
  sections +
  "\n";
writeFileSync("STATUS.md", text);
console.log(text.split("\n").slice(0, 5).join("\n"));
