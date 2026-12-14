// Temporary helper for the dev switcher. Run: node scripts/dev-switcher.mjs
// It rewrites theme and fontPreset in site.config.ts when the dropdown in the page asks it to.
import { readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";

const file = new URL("../site.config.ts", import.meta.url);
const port = 3005;

createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "content-type");
  if (req.method === "OPTIONS") return res.writeHead(204).end();
  if (req.method !== "POST") return res.writeHead(200).end("dev switcher is running");

  let body = "";
  req.on("data", (chunk) => (body += chunk));
  req.on("end", () => {
    try {
      const { theme, fontPreset } = JSON.parse(body);
      if (!/^[a-z0-9-]+$/.test(theme) || (fontPreset && !/^[a-z0-9-]+$/.test(fontPreset))) throw new Error("bad value");
      let source = readFileSync(file, "utf8");
      source = source.replace(/\n  fontPreset: "[^"]*",/, "");
      source = source.replace(/theme: "[a-z0-9-]+",/, `theme: "${theme}",${fontPreset ? `\n  fontPreset: "${fontPreset}",` : ""}`);
      writeFileSync(file, source);
      res.writeHead(200).end("ok");
    } catch (error) {
      res.writeHead(400).end(String(error));
    }
  });
}).listen(port, () => console.log(`Dev switcher listening on http://localhost:${port}`));
