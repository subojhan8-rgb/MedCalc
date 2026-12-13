import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { icon } from "./icon.mjs";
for (const size of [192, 512])
  writeFileSync("dist/icon-" + size + ".png", await icon(size));
writeFileSync("dist/maskable.png", await icon(512, 0.68));
const files = readdirSync("dist", { recursive: true, withFileTypes: true })
  .filter((x) => x.isFile() && x.name !== "sw.js")
  .map(
    (x) =>
      "./" +
      x.parentPath.slice(5) +
      (x.parentPath === "dist" ? "" : "/") +
      x.name,
  )
  .sort();
const hash = createHash("sha256");
for (const file of files) hash.update(readFileSync("dist/" + file));
writeFileSync(
  "dist/sw.js",
  `
const prefix="medicinguiden-"+self.registration.scope+"-"
const version=prefix+"${hash.digest("hex").slice(0, 16)}"
const urls=${JSON.stringify(files)}
self.addEventListener("install",event=>event.waitUntil(caches.open(version).then(cache=>cache.addAll(urls))))
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener("fetch",event=>{
 const url=new URL(event.request.url)
 if(event.request.method!=="GET"||!url.href.startsWith(self.registration.scope)) return
 const path="./"+url.href.slice(self.registration.scope.length).split(/[?#]/)[0]
 const file=path==="./"?"./index.html":path
 if(urls.includes(file)) event.respondWith(caches.open(version).then(cache=>cache.match(file)).then(response=>response||fetch(event.request)))
})
`,
);
