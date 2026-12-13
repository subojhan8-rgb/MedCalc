import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { icon } from "./icon.mjs";
import sharp from "sharp";
const platform = process.argv[2];
if (!["android", "ios"].includes(platform))
  throw Error("Välj android eller ios");
execFileSync(
  "node_modules/.bin/cap",
  [existsSync(platform) ? "sync" : "add", platform],
  { stdio: "inherit" },
);
if (platform === "android") {
  const main = "android/app/src/main/";
  const manifest = main + "AndroidManifest.xml";
  writeFileSync(
    manifest,
    readFileSync(manifest, "utf8").replace(
      'android:allowBackup="true"',
      'android:allowBackup="false"',
    ),
  );
  const sizes = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 };
  for (const [density, size] of Object.entries(sizes)) {
    const dir = main + "res/mipmap-" + density + "/ic_launcher";
    const base = await icon(size);
    writeFileSync(dir + ".png", base);
    writeFileSync(dir + "_round.png", base);
    writeFileSync(dir + "_foreground.png", await icon(size * 2.25, 0.55, true));
  }
  for (const dir of readdirSync(main + "res").filter((d) =>
    d.startsWith("drawable"),
  )) {
    const file = main + "res/" + dir + "/splash.png";
    if (!existsSync(file)) continue;
    const { width, height } = await sharp(file).metadata();
    writeFileSync(file, await icon(width, 0.28, false, height));
  }
} else {
  const dir = "ios/App/App/Assets.xcassets/";
  writeFileSync(
    dir + "AppIcon.appiconset/AppIcon-512@2x.png",
    await sharp(await icon(1024))
      .removeAlpha()
      .png()
      .toBuffer(),
  );
  for (const file of readdirSync(dir + "Splash.imageset").filter((f) =>
    f.endsWith(".png"),
  )) {
    writeFileSync(dir + "Splash.imageset/" + file, await icon(2732, 0.14));
  }
  const plist = "ios/App/App/Info.plist";
  writeFileSync(
    plist,
    readFileSync(plist, "utf8").replace(
      /(<key>CFBundleDevelopmentRegion<\/key>\s*<string>)[^<]*(<\/string>)/,
      "$1sv$2",
    ),
  );
}
