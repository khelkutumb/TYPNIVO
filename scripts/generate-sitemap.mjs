import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { URL } from "node:url";

const routes = JSON.parse(await readFile(new URL("../site-routes.json", import.meta.url), "utf8"));
const siteConfig = JSON.parse(await readFile(new URL("../site-config.json", import.meta.url), "utf8"));
const base = siteConfig.origin;
const escapeXml = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const body = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  routes.map((route) => "  <url><loc>" + escapeXml(base + (route.path === "/" ? "" : route.path)) + "</loc></url>").join("\n") +
  "\n</urlset>\n";
await writeFile(new URL("../public/sitemap.xml", import.meta.url), body, "utf8");
await writeFile(join(process.cwd(), "dist", "sitemap.xml"), body, "utf8");
console.log("Generated sitemap with " + routes.length + " routes.");
