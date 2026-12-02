import { log } from "node:console";
import { readFile } from "node:fs/promises";
import { URL, fileURLToPath } from "node:url";
import { resolve } from "node:path";

const projectRoot = resolve(fileURLToPath(new URL("..", import.meta.url)));
const distDirectory = resolve(projectRoot, "dist");
const readProjectFile = (relativePath) => readFile(resolve(projectRoot, relativePath), "utf8");
const readDistFile = (relativePath) => readFile(resolve(distDirectory, relativePath), "utf8");

function escapeAttribute(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function assert(condition, message) {
  if (!condition) throw new Error("Site output verification failed: " + message);
}

const siteConfig = JSON.parse(await readProjectFile("site-config.json"));
const routes = JSON.parse(await readProjectFile("site-routes.json"));
const sitemap = await readDistFile("sitemap.xml");
const robots = await readDistFile("robots.txt");

const sitemapLocations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/gu)].map((match) => match[1]);
const expectedLocations = routes.map((route) => siteConfig.origin + route.path);
assert(sitemapLocations.length === routes.length, "sitemap must contain exactly one URL per registered route");
assert(new Set(sitemapLocations).size === sitemapLocations.length, "sitemap URLs must be unique");
assert(expectedLocations.every((url) => sitemapLocations.includes(url)), "sitemap is missing one or more registered routes");
assert(!routes.some((route) => route.path === "/sitemap") || sitemapLocations.includes(siteConfig.origin + "/sitemap"), "a registered human-readable sitemap must also appear in the XML sitemap");
assert(robots.includes("User-agent: *") && robots.includes("Allow: /"), "robots.txt must allow public crawling");
assert(robots.includes("Sitemap: " + siteConfig.origin + "/sitemap.xml"), "robots.txt must point to the XML sitemap");

for (const route of routes) {
  const outputPath = route.path === "/"
    ? resolve(distDirectory, "index.html")
    : resolve(distDirectory, route.path.slice(1), "index.html");
  let html;
  try {
    html = await readFile(outputPath, "utf8");
  } catch {
    throw new Error("Site output verification failed: missing prerendered page for " + route.path);
  }

  const canonicalUrl = siteConfig.origin + route.path;
  const expectedTags = [
    "<title>" + escapeAttribute(route.title) + "</title>",
    '<meta name="description" content="' + escapeAttribute(route.description) + '" />',
    '<link rel="canonical" href="' + escapeAttribute(canonicalUrl) + '" />',
    '<meta property="og:title" content="' + escapeAttribute(route.title) + '" />',
    '<meta property="og:description" content="' + escapeAttribute(route.description) + '" />',
    '<meta property="og:url" content="' + escapeAttribute(canonicalUrl) + '" />',
    '<meta name="twitter:title" content="' + escapeAttribute(route.title) + '" />',
    '<meta name="twitter:description" content="' + escapeAttribute(route.description) + '" />',
    '<script type="application/ld+json">'
  ];
  for (const tag of expectedTags) {
    assert(html.includes(tag), route.path + " is missing expected metadata: " + tag);
  }
}

log("Verified " + routes.length + " prerendered pages, route metadata, robots.txt and XML sitemap.");
