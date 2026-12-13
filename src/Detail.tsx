import { site, copyText, printNote } from "./platform";
import { useState, type ReactNode } from "react";
import {
  Copy,
  RotateCcw,
  Printer,
  FileDown,
  Link2,
  BookOpen,
  ClipboardCopy,
  Info,
  ChevronDown,
  ExternalLink,
} from "lucide-react";
import {
  type Tool,
  display,
  journal,
  evaluate,
  fmt,
  specialties,
} from "./medical/model";
import { SymbolBox } from "./Art";

export function Detail({ t, favorite }: { t: Tool; favorite: ReactNode }) {
  const [inputs, set] = useState<string[]>([]),
    [alts, convert] = useState<boolean[]>([]),
    [notice, say] = useState(""),
    [fallback, manual] = useState("");
  const { result: r, error, count, values } = evaluate(t, inputs, alts);
  const url = site + "#/" + t.id;
  function change(i: number, v: string) {
    const inputsNext = inputs.slice();
    inputsNext[i] = v;
    set(inputsNext);
    say("");
    manual("");
  }
  function unit(i: number) {
    const next = alts.slice();
    next[i] = !next[i];
    convert(next);
    const field = t.fields[i],
      x = values[i];
    change(
      i,
      x === undefined ? "" : fmt(x / (next[i] ? field.alt![1] : 1), 12),
    );
  }
  async function copy(txt: string, msg: string) {
    try {
      await copyText(txt);
      say(msg);
      manual("");
    } catch {
      manual(txt);
      say("Markera och kopiera texten nedan.");
    }
  }
  const note = r ? journal(t, r) : "";
  async function printResult() {
    try {
      await printNote(note);
    } catch {
      say("Utskriften kunde inte slutföras på den här enheten.");
    }
  }
  return (
    <>
      <div className="detailHeading flex items-center gap-4">
        <SymbolBox s={t.specialty} id={t.id} />
        <div>
          <span className="eyebrow">
            {specialties[t.specialty]} · {t.kind}
          </span>
          <h1>{t.title}</h1>
        </div>
        {favorite}
      </div>
      <p className="intro">
        {t.desc} {t.context}
      </p>
      <div className="notice">
        <Info size={18} />
        Utbildningsversion för fiktiva fall. Ej oberoende medicinskt granskad.
      </div>
      <div className="columnsDetail">
        <div>
          <section className="panel fields">
            <div className="flex items-center justify-between">
              <h2>{t.criteria ? "Bedöm fynd" : "Ange värden"}</h2>
              <button
                className="link"
                onClick={() => {
                  set([]);
                  convert([]);
                  say("");
                  manual("");
                }}
              >
                <RotateCcw size={16} /> Återställ
              </button>
            </div>
            <p>Alla uppgifter behövs. Lämna okända värden tomma.</p>
            {t.fields.map((f, i) => {
              const v = values[i],
                text = inputs[i] ?? "",
                id = "field" + i,
                invalid = !!text && v === undefined,
                alt = alts[i] && f.alt;
              const help = f.help,
                points = v !== undefined ? f.points?.(v) : undefined;
              return (
                <div key={i} className="row">
                  <div>
                    <label
                      id={id + "label"}
                      htmlFor={f.options?.join() === "Nej,Ja" ? undefined : id}
                    >
                      {f.label}
                    </label>
                    {help && <small id={id + "help"}>{help}</small>}
                    {points !== undefined && (
                      <span className="points">
                        {points > 0 ? "+" : ""}
                        {fmt(points)} p
                      </span>
                    )}
                  </div>
                  <div>
                    {f.options ? (
                      f.options.join() === "Nej,Ja" ? (
                        <div
                          role="group"
                          aria-labelledby={id + "label"}
                          className="binary"
                        >
                          {["Nej", "Ja"].map((x, j) => (
                            <button
                              id={j ? undefined : id}
                              aria-pressed={v === j}
                              key={j}
                              onClick={() =>
                                change(i, v === j ? "" : String(j))
                              }
                            >
                              {x}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <select
                          id={id}
                          value={text}
                          onChange={(e) => change(i, e.target.value)}
                        >
                          <option value="">Välj svar</option>
                          {f.options.map((x, j) => (
                            <option value={j} key={x}>
                              {x}
                            </option>
                          ))}
                        </select>
                      )
                    ) : (
                      <div className="inputwrap">
                        <input
                          id={id}
                          type={f.date ? "date" : "text"}
                          aria-invalid={invalid}
                          min={f.date ? "1900-01-01" : undefined}
                          max={f.date ? "2100-12-31" : undefined}
                          inputMode={
                            f.date
                              ? undefined
                              : f.integer
                                ? "numeric"
                                : "decimal"
                          }
                          value={text}
                          autoComplete="off"
                          autoCorrect="off"
                          spellCheck={false}
                          aria-describedby={
                            invalid
                              ? id + "err"
                              : help
                                ? id + "help"
                                : undefined
                          }
                          onChange={(e) => change(i, e.target.value)}
                        />
                        {f.alt ? (
                          <select
                            aria-label={"Enhet för " + f.label}
                            value={alt ? "alt" : "base"}
                            onChange={() => unit(i)}
                          >
                            <option value="base">{f.unit}</option>
                            <option value="alt">{f.alt[0]}</option>
                          </select>
                        ) : (
                          <span>{f.unit}</span>
                        )}
                      </div>
                    )}
                    {invalid && (
                      <small className="err" id={id + "err"}>
                        {f.date
                          ? "Kontrollera datumet."
                          : "Ange " +
                            (f.integer ? "ett heltal" : "ett tal") +
                            " mellan " +
                            fmt(f.min! / (alt ? alt[1] : 1), 4) +
                            " och " +
                            fmt(f.max! / (alt ? alt[1] : 1), 4) +
                            "."}
                      </small>
                    )}
                  </div>
                </div>
              );
            })}
          </section>
          <section className="panel reference prose">
            <h2>
              <BookOpen size={21} /> Bakgrund och metod
            </h2>
            <h3>Användning och begränsningar</h3>
            <p>{t.context}</p>
            <h3>Så görs beräkningen</h3>
            <p>{t.method}</p>
            <h3>Källor och vidare läsning</h3>
            <p>
              Teknisk källkontroll 13 december 2026. Publikationslänkar är
              vidare läsning. Oberoende klinisk granskning saknas.
            </p>
            {t.sources.map(([label, href]) => (
              <a
                target="_blank"
                rel="noreferrer"
                className="link"
                key={href}
                href={href}
              >
                {label}
                <ExternalLink size={15} />
              </a>
            ))}
          </section>
        </div>
        <aside>
          <section className="panel results">
            <h2>Resultat</h2>
            <div aria-live="polite">
              {r ? (
                <div className={"summary " + (r.tone ?? "")}>
                  <strong>{display(r)}</strong>
                  <p>{r.meaning}</p>
                  {r.steps && (
                    <ol>
                      {r.steps.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ol>
                  )}
                </div>
              ) : (
                <>
                  <div className="progress">
                    <div
                      style={{ width: (100 * count) / t.fields.length + "%" }}
                    />
                  </div>
                  <p>
                    {count} av {t.fields.length} besvarade
                  </p>
                  {error ? (
                    <p className="err">{error}</p>
                  ) : (
                    <p>Fyll i resterande uppgifter för att se resultatet.</p>
                  )}
                </>
              )}
            </div>
            {(r?.parts || t.criteria) && (
              <details open={t.criteria}>
                <summary>
                  {t.criteria ? "Kriterieöversikt" : "Delpoäng"}{" "}
                  <ChevronDown size={17} />
                </summary>
                {t.fields.map((f, i) => {
                  const v = values[i],
                    positive =
                      v === undefined
                        ? undefined
                        : f.options?.join() === "Nej,Ja"
                          ? v
                          : f.points?.(v);
                  return (
                    <div className="part" key={i}>
                      <span>{f.label}</span>
                      <strong>
                        {v === undefined
                          ? "Saknas"
                          : t.criteria
                            ? positive === undefined
                              ? (f.options?.[v] ?? fmt(v))
                              : positive > 0
                                ? "Uppfyllt"
                                : "Ej uppfyllt"
                            : null}
                        {r?.parts && " " + fmt(r.parts[i][1]) + " p"}
                      </strong>
                    </div>
                  );
                })}
              </details>
            )}
            {r && (
              <details>
                <summary>
                  Journalunderlag <ChevronDown size={17} />
                </summary>
                <p>{note}</p>
              </details>
            )}
            <div className="buttons">
              <button
                className="primary"
                disabled={!r}
                onClick={() => copy(note, "Journalunderlaget kopierades.")}
              >
                <ClipboardCopy /> Kopiera till journal
              </button>
              <button
                disabled={!r}
                onClick={() =>
                  copy(
                    t.title + " · " + display(r!) + " " + (r!.meaning ?? ""),
                    "Resultatet kopierades.",
                  )
                }
              >
                <Copy />
                Kopiera resultat
              </button>
              <div className="flex gap-2">
                <button disabled={!r} onClick={() => printResult()}>
                  <Printer />
                  Skriv ut
                </button>
                <button
                  disabled={!r}
                  onClick={() => {
                    say("Välj Spara som PDF i utskriftsdialogen.");
                    printResult();
                  }}
                >
                  <FileDown />
                  Spara PDF
                </button>
              </div>
              <button
                onClick={() =>
                  copy(url, "Länken kopierades utan inmatade värden.")
                }
              >
                <Link2 />
                Kopiera länk
              </button>
            </div>
            <p role="status">{notice}</p>
            {fallback && (
              <textarea
                readOnly
                aria-label="Text att kopiera"
                value={fallback}
                onFocus={(e) => e.target.select()}
              />
            )}
            <small>
              Beräkningen sker lokalt. Inmatade värden sparas inte. För PDF
              väljer du Spara som PDF i utskriftsdialogen.
            </small>
          </section>
        </aside>
      </div>
      {r && (
        <section className="printonly">
          <h2>{display(r)}</h2>
          <p>{note}</p>
          <p>{t.method}</p>
          <p>{t.context}</p>
          {t.sources.map(([label]) => (
            <p key={label}>{label}</p>
          ))}
        </section>
      )}
    </>
  );
}
