import { log } from "node:console";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { URL } from "node:url";
import { dirname, join } from "node:path";

const siteConfig = JSON.parse(await readFile(new URL("../site-config.json", import.meta.url), "utf8"));
const base = siteConfig.origin;
const routeData = JSON.parse(await readFile(new URL("../site-routes.json", import.meta.url), "utf8"));
const source = await readFile(new URL("../dist/index.html", import.meta.url), "utf8");

function escapeAttribute(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function setTag(html, expression, replacement) {
  return expression.test(html) ? html.replace(expression, replacement) : html.replace("</head>", replacement + "\n  </head>");
}

for (const route of routeData) {
  const url = base + route.path;
  let html = source;
  html = setTag(html, /<title>[\s\S]*?<\/title>/u, "<title>" + escapeAttribute(route.title) + "</title>");
  html = setTag(html, /<meta name="description" content="[^"]*" \/>/u, '<meta name="description" content="' + escapeAttribute(route.description) + '" />');
  html = setTag(html, /<link rel="canonical" href="[^"]*" \/>/u, '<link rel="canonical" href="' + escapeAttribute(url) + '" />');
  html = setTag(html, /<meta property="og:title" content="[^"]*" \/>/u, '<meta property="og:title" content="' + escapeAttribute(route.title) + '" />');
  html = setTag(html, /<meta property="og:description" content="[^"]*" \/>/u, '<meta property="og:description" content="' + escapeAttribute(route.description) + '" />');
  html = setTag(html, /<meta name="twitter:title" content="[^"]*" \/>/u, '<meta name="twitter:title" content="' + escapeAttribute(route.title) + '" />');
  html = setTag(html, /<meta name="twitter:description" content="[^"]*" \/>/u, '<meta name="twitter:description" content="' + escapeAttribute(route.description) + '" />');
  html = setTag(html, /<meta property="og:url" content="[^"]*" \/>/u, '<meta property="og:url" content="' + escapeAttribute(url) + '" />');
  const schema = {
    "@context": "https://schema.org",
    "@type": route.path === "/" ? "WebSite" : "WebPage",
    "name": route.heading,
    "description": route.description,
    "url": url,
    "isPartOf": { "@type": "WebSite", "name": "Typnivo", "url": base + "/" }
  };
  html = html.replace("</head>", '<script type="application/ld+json">' + JSON.stringify(schema) + "</script>\n  </head>");
  const output = route.path === "/" ? "dist/index.html" : join("dist", route.path.slice(1), "index.html");
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, html, "utf8");
}
log("Prerendered " + routeData.length + " route-specific HTML documents.");
