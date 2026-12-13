import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { cases } from "./cases";
import { tools } from "../src/catalog";
import { display, evaluate } from "../src/medical/model";
for (const width of [390, 1280])
  test("Samtliga verktyg, " + width + " px", async ({ page, context }) => {
    await page.setViewportSize({ width, height: 820 });
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    const requests: string[] = [];
    page.on("pageerror", (err) => {
      throw err;
    });
    await page.goto("/");
    await page.waitForSelector("h1");
    await page.evaluate(() => document.fonts.ready.then(() => true));
    await page.evaluate(async () => {
      await navigator.serviceWorker.ready;
      if (!navigator.serviceWorker.controller)
        await new Promise<void>((resolve) =>
          navigator.serviceWorker.addEventListener(
            "controllerchange",
            () => resolve(),
            { once: true },
          ),
        );
    });
    page.on("request", (req) => requests.push(req.method() + " " + req.url()));
    for (const t of tools) {
      await page.goto("/#/" + t.id);
      await expect(page.locator("main h1")).toHaveText(t.title);
      const args = cases[t.id][0].map((x) => String(x).replace(".", ","));
      const journal = page.getByText("Kopiera till journal", { exact: true });
      await expect(journal).toBeDisabled();
      for (const [i, f] of t.fields.entries()) {
        const row = page.locator(".row").nth(i);
        if (f.options?.join() === "Nej,Ja")
          await row.getByRole("button").nth(+args[i]).click();
        else if (f.options) await row.locator("select").selectOption(args[i]);
        else await row.locator("input").fill(args[i]);
      }
      await expect(page.locator(".summary strong")).toHaveText(
        display(evaluate(t, args).result!),
      );
      await expect(journal).toBeEnabled();
      await journal.click();
      await expect(page.getByRole("status")).toContainText("kopierades");
      expect(
        await page.evaluate(() => navigator.clipboard.readText()),
      ).toContain(t.title);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
      await page.getByText("Återställ").click();
      await expect(journal).toBeDisabled();
    }
    expect(
      requests.filter((u) => u !== "GET http://localhost:4174/icon.svg"),
    ).toEqual([]);
  });
test("Sök, favoriter, tema, filter, historik, omladdning och offline", async ({
  page,
  context,
}) => {
  await page.goto("/");
  await page.waitForSelector("h1");
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await expect(page.getByRole("combobox")).toBeVisible();
  await page.keyboard.press("/");
  await expect(page.getByRole("combobox")).toBeFocused();
  await page.keyboard.type("lungembloi");
  await page.keyboard.press("Enter");
  await expect(page.locator("h1")).toContainText("Wells");
  await page.locator(".star").click();
  await page.getByLabel("Mörkt läge").click();
  await page.getByRole("link", { name: "Mina favoriter" }).click();
  await expect(page.locator(".card")).toHaveCount(1);
  await page.getByRole("button", { name: "Kalkylatorer" }).click();
  await page.getByText("Senast använda").click();
  await page.getByText("Rensa historik").click();
  await expect(page.locator(".card")).toHaveCount(0);
  await page.goto("/#/alla");
  await page
    .getByLabel("Specialitet", { exact: true })
    .selectOption({ label: "Kardiologi" });
  await page
    .getByLabel("Användningsområde")
    .selectOption({ label: "Riskmodell" });
  await page.getByLabel("Sök i listan").fill("vasc");
  await expect(page.locator(".card")).toHaveCount(1);
  await page.locator("article h3").click();
  await page.reload();
  await expect(page.locator("h1")).toContainText("CHA₂DS₂");
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller)
      await new Promise<void>((resolve) =>
        navigator.serviceWorker.addEventListener(
          "controllerchange",
          () => resolve(),
          { once: true },
        ),
      );
  });
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator("h1")).toContainText("CHA₂DS₂");
  await expect(page.locator("html")).toHaveClass("dark");
  await page.goto("/#/bmi");
  await page.locator("#field0").fill("81,0");
  await page.locator("#field1").fill("180");
  await expect(page.locator(".summary")).toContainText("25 kg/m²");
});
test("Enhetsbyte, integritet och utskrift", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/#/bmi");
  await page.locator("#field0").fill("78,432");
  await page.locator("#field1").fill("180");
  await page.getByLabel("Enhet för Längd").selectOption("alt");
  await expect(page.locator("#field1")).toHaveValue("1,8");
  await page.getByText("Kopiera resultat").click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    "24,21",
  );
  await page.getByText("Kopiera länk").click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toEqual(
    page.url(),
  );
  expect(page.url()).toMatch(/\/#\/bmi$/);
  expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toContain(
    "78",
  );
  await page.evaluate(() => {
    window.print = () => (document.body.dataset.print = "true");
  });
  for (const label of ["Skriv ut", "Spara PDF"]) {
    await page.getByText(label, { exact: true }).click();
    await expect(page.locator("body")).toHaveAttribute("data-print", "true");
    await page.evaluate(() => delete document.body.dataset.print);
  }
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".fields")).toBeHidden();
  await expect(page.locator(".printonly")).toContainText("24,21");
  expect((await page.pdf()).length).toBeGreaterThan(1000);
  await page.reload();
  await expect(page.locator("#field0")).toHaveValue("");
});
test("Meny på liten skärm och kriterier", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 710 });
  await page.goto("/");
  await page.waitForSelector("h1");
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await page.getByRole("button", { name: "Meny" }).click();
  await page.locator("nav").getByText("Diagnostiska kriterier").click();
  await page.locator("h3").filter({ hasText: "Sepsis-3" }).click();
  await expect(page.getByText("Saknas", { exact: true })).toHaveCount(2);
  await page.getByRole("button", { name: "Ja", exact: true }).first().click();
  await expect(page.getByText("Saknas", { exact: true })).toHaveCount(1);
  await page.getByRole("button", { name: "Nej", exact: true }).last().click();
  await expect(page.locator(".summary")).toContainText("1 av 2");
});
for (const path of ["", "curb-65", "kriterier", "blodgas", "alla", "app"])
  test("Automatisk tillgänglighet " + path, async ({ page }) => {
    await page.goto("/#/" + path);
    await page.waitForSelector("h1");
    for (const dark of [false, true]) {
      if (dark) {
        await page.getByLabel("Mörkt läge").click();
        await expect(page.locator("html")).toHaveClass("dark");
      }
      const scan = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(
        scan.violations.map((v) => [
          v.id,
          v.nodes.slice(0, 3).map((n) => n.target + " " + n.failureSummary),
        ]),
      ).toEqual([]);
    }
  });
test("Installationssida, appmanifest och snabbkommandon", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.locator(".getApp a").click();
  await expect(
    page.getByRole("heading", { name: "Installera appen" }),
  ).toBeVisible();
  await expect(
    page.getByText("iPhone och iPad", { exact: true }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Android" })).toBeVisible();
  await expect(page.locator(".notice")).toContainText(
    "tillgängliga offline här",
  );
  const cdp = await page.context().newCDPSession(page);
  const { data, errors } = await cdp.send("Page.getAppManifest");
  expect(errors.filter((e) => e.critical)).toHaveLength(0);
  const manifest = JSON.parse(data!);
  expect(manifest.display).toEqual("standalone");
  expect(manifest.start_url).toBe("./");
  for (const icon of manifest.icons) {
    const size = await page.evaluate(async (src) => {
      const img = new Image();
      img.src = src;
      await img.decode();
      return img.naturalWidth + "x" + img.naturalHeight;
    }, icon.src);
    expect(size).toBe(icon.sizes);
  }
  for (const shortcut of manifest.shortcuts) {
    await page.goto(shortcut.url);
    await expect(page.locator("main h1")).not.toHaveText("Sidan saknas");
  }
});
test("Installationsdialog i webbläsare med stöd för förfrågan", async ({
  page,
}) => {
  await page.goto("/#/app");
  await page.waitForSelector(".installPage");
  await page.evaluate(() => {
    const event = Object.assign(
      new Event("beforeinstallprompt", { cancelable: true }),
      {
        prompt: async () => (document.body.dataset.prompt = "requested"),
        userChoice: Promise.resolve({ outcome: "accepted" }),
      },
    );
    window.dispatchEvent(event);
  });
  await page.getByText("Installera MedicinGuiden", { exact: true }).click();
  await expect(page.locator("body")).toHaveAttribute(
    "data-prompt",
    "requested",
  );
  await expect(page.locator(".introApp")).toContainText("är installerad");
});
test("Fristående appvy och navigering vid telefonbredd", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 810 });
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "standalone", { value: true }),
  );
  await page.goto("/");
  await expect(page.locator(".getApp a")).toHaveCount(0);
  const bar = page.getByRole("navigation", { name: "Appmeny" });
  await expect(bar).toBeVisible();
  for (const name of ["Verktyg", "Favoriter", "Senaste", "Start"]) {
    await bar.getByText(name, { exact: true }).click();
    await expect(bar.getByText(name, { exact: true })).toHaveAttribute(
      "aria-current",
      "page",
    );
  }
});
test("Tryckytor och tillgänglighet på liten hemskärm", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "standalone", { value: true }),
  );
  await page.goto("/");
  const all = page.locator(".tabline .link");
  await expect(all).toBeVisible();
  await page.evaluate(() => document.fonts.ready.then(() => true));
  const result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(result.violations.map((v) => [v.id, v.nodes[0].target])).toEqual([]);
  await all.click();
  await expect(page.locator("main h1")).toHaveText("Alla kalkylatorer A–Ö");
});
