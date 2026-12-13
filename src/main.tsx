import { InstallLink, InstallScreen, AppNav } from "./Install";
import { native, installed } from "./platform";
import { createRoot } from "react-dom/client";
import { useEffect, useState, useRef } from "react";
import {
  ArrowRight,
  ChevronDown,
  Search,
  Star,
  History,
  Moon,
  Sun,
  Menu,
  X,
  TrendingUp,
  Shapes,
  ClipboardList,
  HeartPulse,
  FlaskConical,
  ArrowUpAZ,
  Clock3,
  ShieldCheck,
} from "lucide-react";
import { byId, list, tools, popular, search } from "./catalog";
import { type Tool, specialties } from "./medical/model";
import { Art, SymbolBox } from "./Art";
import { Detail } from "./Detail";
import "./style.css";

const homeTitle =
  "MedicinGuiden – Medicinska kalkylatorer och kliniska kriterier";
const routes: Record<string, string> = {
  app: "Installera appen",
  alla: "Alla kalkylatorer A–Ö",
  kriterier: "Diagnostiska kriterier",
  specialiteter: "Medicinska specialiteter",
  favoriter: "Mina favoriter",
  senaste: "Senast använda",
  lab: "Laboratorieberäkningar",
  nya: "Nyligen uppdaterade verktyg",
  om: "Om MedicinGuiden",
};
function current() {
  return location.hash.slice(2);
}
function read(key: string): string[] {
  try {
    const arr = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(arr) ? arr.filter((x) => byId(x)) : [];
  } catch {
    return [];
  }
}
function save(key: string, ids: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify(ids));
  } catch {
    /* Session only */
  }
}
function Brand() {
  return (
    <a className="brand" href="#/" aria-label="MedicinGuiden – startsida">
      <img alt="" src="./icon.svg" width="38" height="38" />
      <span>
        Medicin<b>Guiden</b>
      </span>
    </a>
  );
}
function App() {
  const [route, go] = useState(current),
    [menu, setMenu] = useState(""),
    [dark, theme] = useState(() => {
      try {
        return localStorage.getItem("mg-theme") === "dark";
      } catch {
        return false;
      }
    });
  const [fav, star] = useState(() => read("mg-fav")),
    [recent, view] = useState(() => read("mg-history"));
  const tool = byId(route);
  const spec = route.startsWith("specialitet/")
    ? Number(route.split("/")[1])
    : -1;
  const title = tool?.title ?? specialties[spec] ?? routes[route];
  useEffect(() => {
    const onChange = () => {
      go(current());
      setMenu("");
      window.scrollTo(0, 0);
      document.querySelector("main")?.focus({ preventScroll: true });
    };
    function close(e: KeyboardEvent) {
      if (e.key === "Escape") setMenu("");
    }
    window.addEventListener("hashchange", onChange);
    window.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("hashchange", onChange);
      window.removeEventListener("keydown", close);
    };
  }, []);
  useEffect(() => {
    document.title = title ? title + " · MedicinGuiden" : homeTitle;
    if (tool)
      view((ids) => {
        const next = [tool.id, ...ids.filter((x) => x !== tool.id)].slice(
          0,
          12,
        );
        save("mg-history", next);
        return next;
      });
  }, [route]);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("mg-theme", dark ? "dark" : "light");
    } catch {}
  }, [dark]);
  function favorite(t: Tool) {
    const pressed = fav.includes(t.id);
    return (
      <button
        aria-pressed={pressed}
        aria-label={
          (pressed ? "Ta bort från favoriter" : "Lägg till i favoriter") +
          " – " +
          t.title
        }
        className="star icon"
        onClick={() => {
          const ids = pressed
            ? fav.filter((id) => id !== t.id)
            : [...fav, t.id];
          star(ids);
          save("mg-fav", ids);
        }}
      >
        <Star
          size={21}
          strokeWidth={1.8}
          fill={pressed ? "currentColor" : "none"}
        />
      </button>
    );
  }
  const tabs = [
    ["Mest använda kalkylatorer", TrendingUp, popular],
    ["Mina favoriter", Star, list(fav)],
    ["Senast använda", History, list(recent)],
  ] as const;
  const [tab, select] = useState(0);
  const pool =
    route === "kriterier"
      ? tools.filter((t) => t.criteria)
      : route === "favoriter"
        ? list(fav)
        : route === "senaste"
          ? list(recent)
          : route === "lab"
            ? tools.filter((t) => t.lab)
            : route === "nya"
              ? tools
              : spec >= 0
                ? tools.filter((t) => t.specialty === spec)
                : tools;
  const mobile = menu === "mobile";
  const clear = () => {
    save("mg-history", []);
    view([]);
  };
  return (
    <div
      className={installed ? "installed" : ""}
      onClick={(e) => {
        if (!(e.target as Element).closest("header button")) setMenu("");
      }}
    >
      <a
        href="#main"
        className="skip"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector("main")?.focus();
        }}
      >
        Till innehållet
      </a>
      <header>
        <div className="wrap flex items-center justify-between">
          <Brand />
          <nav className={mobile ? "mobile" : ""} aria-label="Huvudmeny">
            <a className={!route ? "active" : ""} href="#/">
              Start
            </a>
            <div className="drop">
              <button
                aria-expanded={menu === "tools"}
                onClick={() => setMenu(menu === "tools" ? "" : "tools")}
              >
                Kalkylatorer <ChevronDown size={16} />
              </button>
              {(menu === "tools" || mobile) && (
                <div className="dropdown">
                  {["alla", "lab", "nya", "senaste"].map((id) => (
                    <a key={id} href={"#/" + id}>
                      {routes[id]}
                    </a>
                  ))}
                </div>
              )}
            </div>
            <a
              href="#/kriterier"
              className={route === "kriterier" ? "active" : ""}
            >
              Diagnostiska kriterier
            </a>
            <a
              href="#/specialiteter"
              className={route === "specialiteter" ? "active" : ""}
            >
              Specialiteter
            </a>
            {mobile && !installed && <a href="#/app">Installera appen</a>}
            {mobile && <a href="#/om">Om MedicinGuiden</a>}
          </nav>
          <div className="actions flex items-center">
            <a href="#/favoriter" aria-label="Mina favoriter">
              <Star size={20} />
              <span>Favoriter</span>
            </a>
            <button
              className="icon"
              aria-label={dark ? "Ljust läge" : "Mörkt läge"}
              onClick={() => theme(!dark)}
            >
              {dark ? <Sun /> : <Moon />}
            </button>
            <button
              className="hamburger icon"
              onClick={() => setMenu(mobile ? "" : "mobile")}
              aria-expanded={mobile}
              aria-label="Meny"
            >
              {mobile ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1} key={route}>
        {!route ? (
          <>
            <Hero />
            <div className="wrap library">
              <div className="tabline flex items-center justify-between">
                <div className="tabs flex">
                  {tabs.map(([name, Icon], i) => (
                    <button
                      key={i}
                      aria-pressed={tab === i}
                      onClick={() => select(i)}
                    >
                      <Icon size={20} />
                      {name}
                    </button>
                  ))}
                </div>
                <a className="teal link" href="#/alla">
                  Visa alla <ArrowRight size={17} />
                </a>
              </div>
              {tab === 2 && recent.length > 0 && (
                <button className="link mb-4" onClick={clear}>
                  Rensa historik
                </button>
              )}
              <Grid
                items={tabs[tab][2].slice(0, 6)}
                favorite={favorite}
                empty={
                  tab === 1
                    ? "Tryck på stjärnan vid ett verktyg för att spara det här."
                    : "Här visas de senaste verktygen du har öppnat."
                }
              />
              {tabs[tab][2].length > 6 && (
                <a
                  className="link mt-4"
                  href={tab === 1 ? "#/favoriter" : "#/senaste"}
                >
                  Visa hela listan <ArrowRight size={16} />
                </a>
              )}
              <h2 className="section">
                <Shapes /> Medicinska specialiteter
              </h2>
              <Specialties />
              <h2 className="section">Utforska biblioteket</h2>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {(
                  [
                    ["kriterier", ClipboardList],
                    ["specialitet/2", HeartPulse],
                    ["lab", FlaskConical],
                    ["nya", Clock3],
                    ["alla", ArrowUpAZ],
                    ["om", ShieldCheck],
                  ] as const
                ).map(([id, I]) => (
                  <a className="tile" key={id} href={"#/" + id}>
                    <I />
                    {routes[id] ?? "Akutmedicin"}
                    <ArrowRight size={17} />
                  </a>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="wrap library sub">
            <div className="crumb">
              <a href="#/">Start</a>
              <span>/</span>
              {tool && (
                <>
                  <a href={"#/specialitet/" + tool.specialty}>
                    {specialties[tool.specialty]}
                  </a>
                  <span>/</span>
                </>
              )}
              {title ?? "Sidan saknas"}
            </div>
            {tool ? (
              <Detail t={tool} favorite={favorite(tool)} />
            ) : (
              <>
                <h1>{title ?? "Sidan saknas"}</h1>
                {route === "specialiteter" ? (
                  <Specialties />
                ) : route === "om" ? (
                  <About />
                ) : route === "app" ? (
                  <InstallScreen />
                ) : (
                  title && (
                    <>
                      {route === "kriterier" && (
                        <p className="intro">
                          Diagnostiska kriterier och screeningverktyg visas med
                          sin användningstyp. Ett positivt screeningresultat
                          fastställer ingen diagnos.
                        </p>
                      )}
                      {route === "senaste" && recent.length > 0 && (
                        <button className="link mb-4" onClick={clear}>
                          Rensa historik
                        </button>
                      )}
                      {route === "nya" && (
                        <p className="intro">
                          Samtliga verktyg i första utgåvan uppdaterades 13
                          december 2026.
                        </p>
                      )}
                      <Listing pool={pool} favorite={favorite} />
                    </>
                  )
                )}
              </>
            )}
          </div>
        )}
      </main>
      <AppNav route={route} />
      <footer>
        <div className="wrap">
          <Brand />
          <p>
            Endast för utbildning med fiktiva fall. Saknar oberoende medicinsk
            granskning.
          </p>
          <a className="link" href="#/om">
            Om guiden och integritet
          </a>
        </div>
      </footer>
    </div>
  );
}
function Hero() {
  const [q, set] = useState(""),
    [idx, pick] = useState(0),
    [open, show] = useState(false);
  const found = search(q).slice(0, 7),
    visible = !!(q.trim() && open);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    function focus(e: KeyboardEvent) {
      if (e.key === "/" && document.activeElement !== input.current) {
        e.preventDefault();
        input.current?.focus();
      }
    }
    document.addEventListener("keydown", focus);
    return () => document.removeEventListener("keydown", focus);
  }, []);
  return (
    <div className="hero">
      <Art />
      <div className="heroInner">
        <h1>
          Medicin<b>Guiden</b>
        </h1>
        <p>
          Medicinska kalkylatorer och kliniska kriterier – samlade på ett
          ställe.
        </p>
        <div
          className="finder"
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) show(false);
          }}
        >
          <div className="searchbox">
            <Search size={25} />
            <input
              ref={input}
              aria-label="Sök verktyg"
              role="combobox"
              aria-controls="matches"
              aria-expanded={visible}
              aria-autocomplete="list"
              aria-activedescendant={
                visible && found[idx] ? "match-" + idx : undefined
              }
              type="text"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              placeholder="Sök efter kalkylator, diagnos, symtom eller kriterier…"
              value={q}
              onFocus={() => show(true)}
              onChange={(e) => {
                set(e.target.value);
                pick(0);
                show(true);
              }}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  show(false);
                  return;
                }
                if (e.key === "Enter" && visible && found[idx])
                  location.hash = "/" + found[idx].id;
                if (["ArrowDown", "ArrowUp"].includes(e.key) && found.length) {
                  e.preventDefault();
                  show(true);
                  pick(
                    (idx + (e.key === "ArrowDown" ? 1 : -1) + found.length) %
                      found.length,
                  );
                }
              }}
            />
            {q ? (
              <button
                aria-label="Rensa sökning"
                className="icon"
                onClick={() => {
                  set("");
                  input.current?.focus();
                }}
              >
                <X size={20} />
              </button>
            ) : (
              <kbd>/</kbd>
            )}
          </div>
          <div
            id="matches"
            role="listbox"
            aria-label="Sökresultat"
            className="matches"
            hidden={!visible}
          >
            {found.length ? (
              found.map((t, i) => (
                <a
                  href={"#/" + t.id}
                  role="option"
                  aria-selected={idx === i}
                  id={"match-" + i}
                  key={t.id}
                  onMouseMove={() => pick(i)}
                >
                  <SymbolBox s={t.specialty} id={t.id} />
                  <strong>{t.title}</strong>
                  <small>{specialties[t.specialty]}</small>
                </a>
              ))
            ) : (
              <div role="option" aria-selected="false" className="p-5">
                Ingen träff. Prova ett annat sökord.
              </div>
            )}
          </div>
        </div>
        <InstallLink />
      </div>
    </div>
  );
}
type Cards = { favorite: (t: Tool) => React.ReactNode };
function Grid({
  items,
  favorite,
  empty,
}: Cards & { items: Tool[]; empty?: string }) {
  return items.length ? (
    <div className="cards grid md:grid-cols-2 lg:grid-cols-3">
      {items.map((t) => (
        <article key={t.id} className="card">
          <a href={"#/" + t.id}>
            <div className="flex items-center gap-3.5">
              <SymbolBox s={t.specialty} id={t.id} />
              <h3>{t.title}</h3>
            </div>
            <p>{t.desc}</p>
            <div className="flex items-center justify-between mt-auto">
              <span
                className={
                  "tag hue" +
                  (t.id === "gcs" ? 7 : t.id === "wells-le" ? 5 : t.specialty)
                }
              >
                {specialties[t.specialty]}
              </span>
              <span className="cardend">
                {t.criteria && t.kind}
                <ArrowRight size={19} />
              </span>
            </div>
          </a>
          {favorite(t)}
        </article>
      ))}
    </div>
  ) : (
    <div className="empty">{empty ?? "Inga verktyg att visa."}</div>
  );
}
function Specialties() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {specialties.map((name, i) => {
        const count = tools.filter((t) => t.specialty === i).length;
        return count ? (
          <a className="tile" key={name} href={"#/specialitet/" + i}>
            <SymbolBox s={i} />
            {name}
            <small>{count}</small>
          </a>
        ) : null;
      })}
    </div>
  );
}
function Listing({ pool, favorite }: Cards & { pool: Tool[] }) {
  const [q, set] = useState(""),
    [spec, filter] = useState(""),
    [kind, setKind] = useState("");
  const items = search(q, pool).filter(
    (t) =>
      (!spec || specialties[t.specialty] === spec) &&
      (!kind || kind === t.kind),
  );
  return (
    <>
      <div className="filters">
        <label>
          <Search size={20} />
          <input
            value={q}
            aria-label="Sök i listan"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            placeholder="Sök i listan"
            onChange={(e) => set(e.target.value)}
          />
        </label>
        <select
          aria-label="Specialitet"
          value={spec}
          onChange={(e) => filter(e.target.value)}
        >
          <option value="">Alla specialiteter</option>
          {[...new Set(pool.map((t) => specialties[t.specialty]))]
            .sort()
            .map((s) => (
              <option key={s}>{s}</option>
            ))}
        </select>
        <select
          aria-label="Användningsområde"
          value={kind}
          onChange={(e) => setKind(e.target.value)}
        >
          <option value="">Alla användningsområden</option>
          {[...new Set(pool.map((t) => t.kind))].sort().map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <p className="my-5" role="status">
        {items.length} verktyg
      </p>
      <Grid favorite={favorite} items={items} />
    </>
  );
}
function About() {
  return (
    <article className="prose panel">
      <h2>Användning och granskning</h2>
      <p>
        MedicinGuiden är ett svenskt utbildningsbibliotek för fiktiva fall.
        Verktygen är inte oberoende medicinskt granskade eller CE-märkta. Använd
        inte resultaten för diagnos, triage, behandling eller verklig
        journalföring. Vid akut fara, ring 112.
      </p>
      <p>
        Varje sida anger vilken teknisk källa som jämförts och visar vidare
        läsning där sådan finns. Jämförelse med forskningskod är ingen klinisk
        validering. Modellversioner, analysmetoder och lokala riktlinjer kan
        skilja sig. Mest använda är ett redaktionellt urval, vi mäter inte din
        användning.
      </p>
      <p>
        <a
          className="link"
          href="https://github.com/subojhan8-rgb/MedCalc/blob/main/MEDICINSK-KVALITET.md"
          target="_blank"
          rel="noreferrer"
        >
          Medicinsk kvalitet, regelverk och rättigheter <ArrowRight size={18} />
        </a>
      </p>
      <h2>Integritet</h2>
      <p>
        Beräkningar utförs i webbläsaren. Skriv aldrig in identifierande
        uppgifter. Favoriter och historik lagrar bara verktygs-ID på enheten.
        Temat sparas separat. GitHub Pages hanterar vanliga webbserveranrop. Vi
        använder ingen spårning. Länkar till källor öppnar andra webbplatser.
        Urklipp, PDF och utskrifter hanteras av din enhet.
      </p>
      <h2>Offline och hemskärm</h2>
      {native ? (
        <p>Verktygen finns i appen. Externa referenser kräver internet.</p>
      ) : (
        <>
          {!installed && (
            <a className="link" href="#/app">
              Installera appen
            </a>
          )}
          <p>
            Öppna sidan online först och låt den ladda klart. I Safari på iPhone
            eller iPad väljer du Dela och sedan Lägg till på hemskärmen. I
            Chrome väljer du Installera app eller Lägg till på startskärmen i
            menyn. Externa referenser kräver internet. Stäng alla öppna flikar
            och öppna igen online för att hämta en uppdatering.
          </p>
        </>
      )}
      <a
        className="link"
        href="https://github.com/subojhan8-rgb/MedCalc"
        target="_blank"
        rel="noreferrer"
      >
        Källkod och versionshistorik <ArrowRight size={18} />
      </a>
    </article>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
if (import.meta.env.PROD && !native && "serviceWorker" in navigator)
  navigator.serviceWorker
    .register("./sw.js")
    .catch(() => console.warn("Offlinefunktionen kunde inte aktiveras."));
