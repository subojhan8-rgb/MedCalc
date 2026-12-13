import { Capacitor } from "@capacitor/core";
export const native = Capacitor.isNativePlatform();
export const installed =
  native ||
  window.matchMedia("(display-mode: standalone)").matches ||
  (navigator as Navigator & { standalone?: boolean }).standalone === true;
export const site = native
  ? "https://subojhan8-rgb.github.io/MedCalc/"
  : new URL("./", location.href).href;

interface InstallEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}
let proposal: InstallEvent | undefined;
export const canInstall = () => Boolean(proposal);
function notify() {
  window.dispatchEvent(new Event("installstate"));
}
window.addEventListener("beforeinstallprompt", (e) => {
  if (installed) return;
  e.preventDefault();
  proposal = e as InstallEvent;
  notify();
});
export async function install() {
  const e = proposal;
  if (!e) return;
  proposal = undefined;
  notify();
  await e.prompt();
  return (await e.userChoice).outcome;
}
export async function copyText(text: string) {
  if (native) {
    const { Clipboard } = await import("@capacitor/clipboard");
    await Clipboard.write({ string: text });
  } else await navigator.clipboard.writeText(text);
}

export async function printNote(note: string) {
  if (!native) {
    window.print();
    return;
  }
  const { Printer } = await import("@capgo/capacitor-printer");
  const text = note
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
  await Printer.printHtml({
    name: "MedicinGuiden",
    html:
      '<!doctype html><html lang="sv"><meta charset="utf-8"><body style="font:16px/1.6 sans-serif;padding:32px"><h1>MedicinGuiden</h1><p>' +
      text +
      "</p><p>Endast för fiktiva övningsfall. Ingen oberoende medicinsk granskning.</p></body></html>",
  });
}
