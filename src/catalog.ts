import { kidneyTools } from "./medical/kidney";
import { additional } from "./medical/additional";
import { scales } from "./medical/scales";
import { specialties, type Tool } from "./medical/model";
import { formulas } from "./medical/formulas";
import { scores } from "./medical/scores";
import { critical } from "./medical/critical";
import { blood } from "./medical/blood";
export const tools = [
  ...kidneyTools,
  ...additional,
  ...scales,
  ...scores,
  ...critical,
  ...blood,
  ...formulas,
].sort((a, b) => a.title.localeCompare(b.title, "sv"));
export const byId = (id: string) => tools.find((t) => t.id === id);
export function list(ids: string[]) {
  return ids.map(byId).filter((t): t is Tool => !!t);
}
export const popular = list([
  "cha2ds2-vasc",
  "curb-65",
  "ckd-epi",
  "gcs",
  "wells-le",
  "bmi",
]);
const clean = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
function fuzzy(a: string, b: string) {
  if (a.length < 4 || Math.abs(a.length - b.length) > 1) return false;
  let p = 0;
  while (p < a.length && a[p] === b[p]) p++;
  if (a.length !== b.length)
    return a.length > b.length
      ? a.slice(p + 1) === b.slice(p)
      : b.slice(p + 1) === a.slice(p);
  return (
    a.slice(p + 1) === b.slice(p + 1) ||
    (a[p] === b[p + 1] &&
      a[p + 1] === b[p] &&
      a.slice(p + 2) === b.slice(p + 2))
  );
}
export function search(q: string, pool = tools) {
  const query = clean(q);
  if (!query) return pool;
  return pool
    .map((t) => {
      const name = clean(t.title + " " + t.id),
        terms = clean(
          [t.desc, t.keywords, t.kind, specialties[t.specialty]].join(" "),
        );
      const all = name + " " + terms;
      const compact = query.replaceAll(" ", "");
      const rank = name.replaceAll(" ", "").includes(compact)
        ? 4
        : terms.includes(query)
          ? 3
          : query.split(" ").every((w) => all.includes(w))
            ? 2
            : name.split(" ").some((s) => fuzzy(query, s))
              ? 1.5
              : query
                    .split(" ")
                    .every((w) =>
                      all.split(" ").some((s) => s.includes(w) || fuzzy(w, s)),
                    )
                ? 1
                : 0;
      return { rank, t };
    })
    .filter((x) => x.rank)
    .sort((a, b) => b.rank - a.rank)
    .map((x) => x.t);
}
