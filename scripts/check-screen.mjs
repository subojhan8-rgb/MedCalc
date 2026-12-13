import sharp from "sharp";

// Both colours must be present in the top half of the launched app.
// A blank WebView and the splash icon alone should never pass.
const { data, info } = await sharp(process.argv[2])
  .toColourspace("srgb")
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
let navy = 0,
  teal = 0;
for (let i = 0; i < data.length / 2; i += info.channels) {
  const r = data[i],
    g = data[i + 1],
    b = data[i + 2];
  if (r < 40 && g >= 30 && g <= 63 && b >= 60 && b <= 102 && b - g > 18) navy++;
  if (r < 50 && g >= 100 && g <= 150 && Math.abs(g - b) < 20) teal++;
}
if (navy < 100 || teal < 100) {
  console.error(
    `::error::Startvyn kunde inte bekräftas. Marinblå ${navy}, turkos ${teal}`,
  );
  process.exitCode = 1;
}
