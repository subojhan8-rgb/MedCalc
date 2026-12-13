import { test } from "node:test";
import assert from "node:assert/strict";
import { cases } from "./cases";
import { tools, search, byId } from "../src/catalog";
import { evaluate, parse, journal, kPa } from "../src/medical/model";
test("Alla verktyg har unika länkar och egna testfall", () =>
  assert.deepEqual(tools.map((t) => t.id).sort(), Object.keys(cases).sort()));
for (const t of tools) {
  test(
    t.title +
      " – syntetiskt fall, varje saknad uppgift, enheter och ogiltiga värden",
    () => {
      const [v, answer] = cases[t.id];
      const args = v.map(String);
      assert.equal(t.fields.length, v.length);
      const r = evaluate(t, args).result!;
      assert.ok(r);
      assert.ok(
        t.sources.length && t.sources.every((s) => s[1].startsWith("https://")),
      );
      if (typeof answer === "number")
        assert.ok(
          Math.abs(+r.value - answer) < 0.0001,
          r.value + " ≠ " + answer,
        );
      else assert.equal(r.value, answer);
      assert.ok(!/undefined|NaN|Infinity/.test(journal(t, r)));
      t.fields.forEach((f, i) => {
        for (const invalid of [
          "",
          " ",
          "abc",
          "-1",
          "1.2.3",
          "1,5.1",
          "NaN",
          "1e5",
          "2025-02-29",
          "9999999999",
        ]) {
          assert.equal(
            evaluate(t, args.with(i, invalid)).result,
            undefined,
            t.id + " " + i + " " + invalid,
          );
        }
        if (f.options) {
          assert.equal(parse(f, String(f.options.length)), undefined);
          return;
        }
        if (f.date) return;
        assert.equal(parse(f, String(f.min)), f.min);
        assert.equal(parse(f, String(f.max)), f.max);
        assert.equal(parse(f, String(f.max! + 1)), undefined);
        assert.equal(parse(f, String(f.min! - 0.01)), undefined);
        if (f.integer) assert.equal(parse(f, "25,5"), undefined);
        else assert.equal(parse(f, "5.43"), parse(f, "5,43"));
        if (f.alt) {
          const alt = String(+v[i] / f.alt[1]).replace(".", ",");
          const res = evaluate(
            t,
            args.with(i, alt),
            args.map((_, j) => i === j),
          ).result;
          assert.ok(res);
          if (typeof r.value === "number")
            assert.ok(Math.abs(+res.value - r.value) < 1e-6);
          else assert.equal(res.value, r.value);
        }
      });
    },
  );
  if (t.fields.every((f) => f.points))
    test(t.title + " – minsta och högsta poäng", () => {
      const ends = t.fields.map((f) => {
        let xs = f.options ? f.options.map((_, i) => i) : [f.min!, f.max!];
        if (t.id === "ariscat" && f.label === "Ålder") xs.push(50);
        return xs.sort((a, b) => f.points!(a) - f.points!(b));
      });
      const highest = ends.map((a) => a.at(-1)!);
      if (t.id === "edacs") highest[2] = 0;
      const max = t.calc(...highest),
        min = t.calc(...ends.map((a) => a[0]));
      assert.equal(
        max.unit,
        "av " + String(max.value).replace(".", ",") + " poäng",
      );
      assert.equal(
        min.value,
        (
          {
            grace: 1,
            edacs: -8,
            gcs: 3,
            "child-pugh": 5,
            psi: 8,
            "wells-dvt": -2,
            mcisaac: -1,
          } as Record<string, number>
        )[t.id] ?? 0,
      );
    });
}
const limits: [string, number, number, number, number, number][] = [
  ["crb-65", 1, 30, 0, 1, 1],
  ["crb-65", 3, 65, 0, 1, 1],
  ["curb-65", 1, 7, 0, 0, 1],
  ["curb-65", 2, 30, 0, 1, 1],
  ["curb-65", 4, 65, 0, 1, 1],
  ["cha2ds2-vasc", 0, 65, 0, 1, 1],
  ["cha2ds2-vasc", 0, 75, 1, 2, 2],
  ["has-bled", 6, 65, 0, 0, 1],
  ["heart", 2, 45, 0, 1, 1],
  ["heart", 2, 65, 1, 2, 2],
  ["wells-le", 2, 100, 0, 0, 1.5],
  ["perc", 0, 50, 0, 1, 1],
  ["perc", 1, 100, 0, 1, 1],
  ["perc", 2, 95, 1, 0, 0],
  ["qsofa", 0, 22, 0, 1, 1],
  ["qsofa", 1, 100, 1, 1, 0],
  ["qsofa", 2, 15, 1, 0, 0],
  ["sirs", 1, 90, 0, 0, 1],
  ["rcri", 5, 176.8, 0, 0, 1],
  ["mcisaac", 0, 15, 1, 0, 0],
  ["mcisaac", 0, 45, 0, -1, -1],
  ["padua", 5, 70, 0, 1, 1],
  ["child-pugh", 0, 34.2, 1, 2, 2],
  ["child-pugh", 0, 51.3, 2, 2, 3],
  ["child-pugh", 1, 28, 3, 2, 2],
  ["child-pugh", 1, 35, 2, 2, 1],
  ["child-pugh", 2, 1.7, 1, 2, 2],
  ["child-pugh", 2, 2.3, 2, 2, 3],
  ["sofa", 1, 20, 4, 3, 3],
  ["sofa", 1, 50, 3, 2, 2],
  ["sofa", 1, 100, 2, 1, 1],
  ["sofa", 1, 150, 1, 0, 0],
  ["sofa", 2, 20.52, 0, 1, 1],
  ["sofa", 2, 34.2, 1, 2, 2],
  ["sofa", 2, 102.6, 2, 3, 3],
  ["sofa", 2, 205.2, 3, 4, 4],
  ["sofa", 4, 6, 4, 3, 3],
  ["sofa", 4, 10, 3, 2, 2],
  ["sofa", 4, 13, 2, 1, 1],
  ["sofa", 4, 15, 1, 0, 0],
  ["timi-stemi", 0, 65, 0, 2, 2],
  ["timi-stemi", 0, 75, 2, 3, 3],
  ["timi-stemi", 2, 100, 3, 0, 0],
  ["timi-stemi", 3, 100, 0, 0, 2],
  ["timi-stemi", 5, 67, 1, 0, 0],
  ["timi-nstemi", 0, 65, 0, 1, 1],
  ["ariscat", 0, 51, 0, 3, 3],
  ["ariscat", 0, 80, 3, 3, 16],
  ["ariscat", 1, 90, 24, 24, 8],
  ["ariscat", 1, 95, 8, 8, 0],
  ["ariscat", 5, 2, 0, 16, 16],
  ["ariscat", 5, 3, 16, 16, 23],
  ["psi", 9, 30, 0, 20, 20],
  ["psi", 10, 90, 20, 0, 0],
  ["psi", 12, 125, 0, 10, 10],
  ["psi", 15, 130, 20, 0, 0],
];
for (const [id, i, threshold, a, b, c] of limits)
  test(id + " fält " + i + " gräns " + threshold, () => {
    const f = byId(id)!.fields[i],
      eps = f.integer ? 1 : 0.001;
    assert.deepEqual(
      [threshold - eps, threshold, threshold + eps].map((x) => f.points!(x)),
      [a, b, c],
    );
  });
test("Svensk och engelsk sökning, skrivfel och förkortningar", () => {
  for (const [q, id] of [
    ["pneumonia", "curb-65"],
    ["cha2ds2vasc", "cha2ds2-vasc"],
    ["lungembloi", "wells-le"],
    ["gcs", "gcs"],
    ["njursvikt", "ckd-epi"],
  ])
    assert.ok(search(q).some((t) => t.id === id));
});
test("Beräkningsvillkor och datum", () => {
  for (const [id, x] of Object.entries({
    map: [75, 80],
    "delta-ratio": [140, 103, 24],
    natrium: [130, 5],
    vatten: [135, 70, 1, 75],
    graviditetslangd: ["2025-01-01", "2024-12-01"],
  }))
    assert.ok(evaluate(byId(id)!, x.map(String)).error);
  for (const [w, x] of [
    [9, 900],
    [10, 1000],
    [11, 1050],
    [19, 1450],
    [20, 1500],
    [21, 1520],
  ])
    assert.equal(byId("holliday-segar")!.calc(w).value, x);
  for (const [ph, x] of [
    [7.349, "Acidemi"],
    [7.35, "pH inom intervallet"],
    [7.45, "pH inom intervallet"],
    [7.451, "Alkalemi"],
  ] as const)
    assert.equal(byId("blodgas")!.calc(ph, 5, 24).value, x);
  for (const mm of [23.9, 24, 24.1, 27.9, 28, 28.1])
    assert.ok(
      byId("winter")!
        .calc(12, mm * kPa)
        .steps![1].startsWith(mm < 24 ? "Lägre" : mm > 28 ? "Högre" : "Inom"),
    );
});
test("KDIGO och sepsis – samtliga kombinationer", () => {
  for (let a = 0; a < 2; a++)
    for (let b = 0; b < 2; b++) {
      assert.equal(
        byId("sepsis-3")!.calc(a, b).meaning!.startsWith("Båda"),
        !!(a && b),
      );
      for (let i = 0; i < 4; i++)
        for (let j = 0; j < 4; j++)
          for (let d = 0; d < 2; d++) {
            const stage = d || (b && (a || i)) ? 3 : Math.max(i, j, a);
            assert.equal(
              byId("kdigo-aki")!.calc(a, i, b, j, d).value,
              stage ? "Stadium " + stage : "Inget stadium",
            );
          }
    }
});
test("Alla svarsalternativ och fullständiga svar", () => {
  for (const t of tools) {
    const answers = cases[t.id][0].map(String);
    t.fields.forEach((f, i) =>
      f.options?.forEach((_, j) => {
        const args = answers.with(i, String(j));
        if (t.id === "edacs" && i === 0 && j > 1) args[2] = "0";
        const r = evaluate(t, args).result;
        assert.ok(r, t.id + " " + i + " " + j);
        assert.ok(!/undefined|NaN|Infinity/.test(journal(t, r)));
      }),
    );
  }
});
test("Riskklasser på båda sidor om poänggränser", () => {
  for (const [id, lo, mid] of [
    ["crb-65", 0, 2],
    ["curb-65", 1, 2],
    ["wells-dvt", 0, 2],
    ["heart", 3, 6],
    ["grace", 108, 140],
  ] as const) {
    const t = byId(id)!;
    let totals = new Map<number, number[]>();
    totals.set(0, []);
    for (let i = 0; i < t.fields.length; i++) {
      const field = t.fields[i];
      const values = field.options?.map((_, i) => i) ?? [
        field.min!,
        field.max!,
        ...[7, 30, 45, 65].filter((x) => x >= field.min! && x <= field.max!),
      ];
      const next = new Map<number, number[]>();
      for (const [score, v] of totals)
        for (const x of values) next.set(score + field.points!(x), [...v, x]);
      totals = next;
    }
    for (const [x, v] of totals)
      assert.equal(
        t.calc(...v).tone,
        x <= lo ? "green" : x <= mid ? "yellow" : "red",
      );
  }
});
test("Alla GFR-stadier precis under, vid och över gränserna", () => {
  const stages = ["G5", "G4", "G3b", "G3a", "G2", "G1"];
  [15, 30, 45, 60, 90].forEach((x, i) =>
    assert.deepEqual(
      [x - 0.001, x, x + 0.001].map((g) => byId("ckd")!.calc(g).value),
      [stages[i], stages[i + 1], stages[i + 1]],
    ),
  );
});
