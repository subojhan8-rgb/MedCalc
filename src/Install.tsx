import { useEffect, useState } from "react";
import {
  Download,
  Share,
  EllipsisVertical,
  SquarePlus,
  House,
  Star,
  History,
  LayoutGrid,
  WifiOff,
  CheckCircle2,
  Smartphone,
  ArrowRight,
} from "lucide-react";
import { native, installed, canInstall, install } from "./platform";

export function useOffline() {
  const [ready, setReady] = useState(native);
  useEffect(() => {
    if (native || !("serviceWorker" in navigator)) return;
    let active = true;
    navigator.serviceWorker.ready
      .then(() => {
        if (active) setReady(true);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);
  return ready;
}
export function InstallLink() {
  const offline = useOffline();
  return (
    <div className="getApp">
      {!installed && (
        <a href="#/app">
          <Download size={17} /> Installera appen
        </a>
      )}
      {offline && (
        <span>
          <CheckCircle2 size={16} /> Tillgänglig offline
        </span>
      )}
    </div>
  );
}
export function InstallScreen() {
  const [available, setAvailable] = useState(canInstall),
    [done, setDone] = useState(installed),
    [feedback, setFeedback] = useState("");
  const ready = useOffline();
  const phone =
    /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  useEffect(() => {
    const update = () => setAvailable(canInstall());
    const complete = () => setDone(true);
    update();
    window.addEventListener("installstate", update);
    window.addEventListener("appinstalled", complete);
    return () => {
      window.removeEventListener("installstate", update);
      window.removeEventListener("appinstalled", complete);
    };
  }, []);
  async function start() {
    try {
      const result = await install();
      if (result === "accepted") setDone(true);
      else
        setFeedback(
          "Installationen avbröts. Du kan försöka igen från webbläsarens meny.",
        );
    } catch {
      setFeedback("Använd webbläsarens meny och följ stegen nedan.");
    }
  }
  const ios = (
    <div className="panel instructions" key="ios">
      <h2>
        <Share size={21} /> iPhone och iPad
      </h2>
      <ol>
        <li>
          Öppna den här sidan i <strong>Safari</strong>.
        </li>
        <li>
          Tryck på <strong>Dela</strong> <Share size={17} /> och välj{" "}
          <strong>Lägg till på hemskärmen</strong> <SquarePlus size={17} />.
        </li>
        <li>
          Aktivera <strong>Öppna som webbapp</strong> om alternativet visas.
          Tryck på <strong>Lägg till</strong>.
        </li>
      </ol>
    </div>
  );
  const android = (
    <div className="panel instructions" key="android">
      <h2>
        <Smartphone size={21} /> Android
      </h2>
      <ol>
        <li>
          Öppna den här sidan i <strong>Chrome</strong>.
        </li>
        <li>
          Tryck på menyn <EllipsisVertical size={18} /> och välj{" "}
          <strong>Lägg till på startskärmen</strong> eller{" "}
          <strong>Installera appen</strong>.
        </li>
        <li>
          Välj <strong>Installera</strong> och öppna MedicinGuiden från
          startskärmen.
        </li>
      </ol>
    </div>
  );
  return (
    <div className="installPage">
      <div className="panel introApp">
        <img src="./icon-192.png" width="82" height="82" alt="" />
        <div>
          <h2>
            {done
              ? "MedicinGuiden är installerad"
              : "MedicinGuiden på hemskärmen"}
          </h2>
          <p>
            Öppna verktyg, favoriter och historik i ett eget fönster. Fungerar
            utan konto.
          </p>
          {available && !done && (
            <button className="download" onClick={start}>
              <Download size={19} />
              Installera MedicinGuiden
            </button>
          )}
          {done && (
            <a className="link" href="#/">
              Till startsidan <ArrowRight size={17} />
            </a>
          )}
          {feedback && <p role="status">{feedback}</p>}
        </div>
      </div>
      <div className="notice">
        <WifiOff size={19} />
        {ready
          ? "Verktygen är tillgängliga offline här."
          : "Offlinefilerna är ännu inte bekräftade på den här enheten."}{" "}
        Öppna appen med internet första gången efter installation. Externa
        källor kräver uppkoppling.
      </div>
      {!done && (
        <>
          <div className="grid gap-4 md:grid-cols-2">
            {phone ? [ios, android] : [android, ios]}
          </div>
          <div className="panel instructions">
            <h2>På datorn</h2>
            <p>
              I Chrome eller Edge väljer du installationsikonen i adressfältet
              eller installation via webbläsarens meny. I Safari på Mac väljer
              du Arkiv och Lägg till i Dock.
            </p>
          </div>
        </>
      )}
      <p>
        För utbildning med fiktiva fall. Verktygen är inte oberoende medicinskt
        granskade.
      </p>
    </div>
  );
}
export function AppNav({ route }: { route: string }) {
  const items = [
    ["", "Start", House],
    ["alla", "Verktyg", LayoutGrid],
    ["favoriter", "Favoriter", Star],
    ["senaste", "Senaste", History],
  ] as const;
  return installed ? (
    <nav className="appbar" aria-label="Appmeny">
      {items.map(([id, text, Icon]) => (
        <a
          href={"#/" + id}
          aria-current={route === id ? "page" : undefined}
          key={id}
        >
          <Icon size={22} strokeWidth={1.8} />
          {text}
        </a>
      ))}
    </nav>
  ) : null;
}
