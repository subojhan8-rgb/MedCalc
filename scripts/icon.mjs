import sharp from "sharp";
import { readFileSync } from "node:fs";
const mark = readFileSync("public/icon.svg");
export async function icon(
  width,
  fraction = 0.76,
  transparent = false,
  height = width,
) {
  const size = Math.round(Math.min(width, height) * fraction);
  const input = await sharp(mark, { density: 1800 })
    .resize(size)
    .png()
    .toBuffer();
  return sharp({
    create: {
      width,
      height,
      channels: 4,
      background: transparent ? "#00000000" : "#ffffff",
    },
  })
    .composite([{ input, gravity: "centre" }])
    .png()
    .toBuffer();
}
