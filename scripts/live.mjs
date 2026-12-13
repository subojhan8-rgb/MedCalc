import { chromium } from "playwright";
import assert from "node:assert/strict";
const url = new URL(process.env.PUBLIC_URL);
assert.equal(url.protocol, "https:");
const browser = await chromium.launchPersistentContext("", {
  channel: "chrome",
  viewport: { width: 390, height: 844 },
});
try {
  const page = await browser.newPage();
  const res = await page.goto(url.href);
  assert.equal(res.status(), 200);
  await page
    .getByRole("heading", { name: "MedicinGuiden", exact: true })
    .waitFor();
  await page.locator(".getApp a").click();
  await page.getByRole("heading", { name: "Installera appen" }).waitFor();
  await page.reload();
  await page.getByRole("heading", { name: "iPhone och iPad" }).waitFor();
  await page
    .locator(".notice")
    .filter({ hasText: "tillgängliga offline här" })
    .waitFor();
  const cdp = await browser.newCDPSession(page);
  const { installabilityErrors } = await cdp.send(
    "Page.getInstallabilityErrors",
  );
  assert.deepEqual(
    installabilityErrors,
    [],
    JSON.stringify(installabilityErrors),
  );
  const { appId } = await cdp.send("Page.getAppId");
  assert.equal(appId, url.href);
  await page.goto(url.href);
  await page.getByRole("heading", { name: "BMI", exact: true }).click();
  await page.waitForURL("**/#/bmi");
  await page.reload();
  await page.locator("#field0").fill("81");
  await page.locator("#field1").fill("180");
  await page
    .locator(".summary")
    .getByText("25 kg/m²", { exact: true })
    .waitFor();
  await browser.setOffline(true);
  await page.reload();
  await page.locator("#field0").fill("72");
  await page.locator("#field1").fill("200");
  await page
    .locator(".summary")
    .getByText("18 kg/m²", { exact: true })
    .waitFor();
  console.log(
    "Anonym kontroll, installationskrav och offlineberäkning godkända",
    url.href,
  );
} catch (err) {
  console.error("::error::" + err.message.split("\n")[0]);
  throw err;
} finally {
  await browser.close();
}
