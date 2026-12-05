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
const notFound = await readDistFile("404.html");
const canonicalPath = (path) => path === "/" ? "/" : path.replace(/\/+$/u, "") + "/";

const sitemapLocations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/gu)].map((match) => match[1]);
const indexableRoutes = routes.filter((route) => route.indexable !== false);
const expectedLocations = indexableRoutes.map((route) => siteConfig.origin + canonicalPath(route.path));
assert(sitemapLocations.length === indexableRoutes.length, "sitemap must contain exactly one URL per indexable route");
assert(new Set(sitemapLocations).size === sitemapLocations.length, "sitemap URLs must be unique");
assert(expectedLocations.every((url) => sitemapLocations.includes(url)), "sitemap is missing one or more indexable canonical URLs");
assert(!sitemapLocations.includes(siteConfig.origin + "/my-progress/"), "private progress page must not appear in the sitemap");
assert(!routes.some((route) => route.path === "/sitemap") || sitemapLocations.includes(siteConfig.origin + "/sitemap/"), "a registered human-readable sitemap must also appear in the XML sitemap");
assert(robots.includes("User-agent: *") && robots.includes("Allow: /"), "robots.txt must allow public crawling");
assert(robots.includes("Sitemap: " + siteConfig.origin + "/sitemap.xml"), "robots.txt must point to the XML sitemap");
assert(notFound.includes("<title>Page not found | Typerekha</title>") && notFound.includes('name="robots" content="noindex, follow"'), "404 page must be useful and excluded from indexing");

for (const route of routes) {
  const outputPath = route.path === "/"
    ? resolve(distDirectory, "index.html")
    : resolve(distDirectory, canonicalPath(route.path).slice(1), "index.html");
  let html;
  try {
    html = await readFile(outputPath, "utf8");
  } catch {
    throw new Error("Site output verification failed: missing prerendered page for " + route.path);
  }

  const canonicalUrl = siteConfig.origin + canonicalPath(route.path);
  const robotsValue = route.indexable === false ? "noindex, follow" : "index, follow, max-image-preview:large";
  const language = route.language ?? "en";
  const expectedTags = [
    "<title>" + escapeAttribute(route.title) + "</title>",
    '<html lang="' + escapeAttribute(language) + '"',
    '<meta name="description" content="' + escapeAttribute(route.description) + '" />',
    '<link rel="canonical" href="' + escapeAttribute(canonicalUrl) + '" />',
    '<meta property="og:title" content="' + escapeAttribute(route.title) + '" />',
    '<meta property="og:description" content="' + escapeAttribute(route.description) + '" />',
    '<meta property="og:url" content="' + escapeAttribute(canonicalUrl) + '" />',
    '<meta property="og:image" content="' + escapeAttribute(siteConfig.origin + "/typerekha-logo.png") + '" />',
    '<meta property="og:image:alt" content="Typerekha — typing tests, learning tools, school exam practice and games" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    '<meta name="twitter:title" content="' + escapeAttribute(route.title) + '" />',
    '<meta name="twitter:description" content="' + escapeAttribute(route.description) + '" />',
    '<meta name="robots" content="' + robotsValue + '" />',
    '<meta name="googlebot" content="' + robotsValue + '" />',
    '<script id="typnivo-structured-data" type="application/ld+json">'
  ];
  assert(html.includes("<h1>" + escapeAttribute(route.heading) + "</h1>"), route.path + " is missing its prerendered H1");
  assert(html.includes(escapeAttribute(route.description)), route.path + " is missing its prerendered description text");
  for (const section of route.seoSections || []) {
    assert(html.includes("<h2>" + escapeAttribute(section.heading) + "</h2>"), route.path + " is missing SEO section heading: " + section.heading);
    for (const paragraph of section.paragraphs || []) {
      assert(html.includes("<p>" + escapeAttribute(paragraph) + "</p>"), route.path + " is missing prerendered SEO content.");
    }
  }
  for (const tag of expectedTags) {
    assert(html.includes(tag), route.path + " is missing expected metadata: " + tag);
  }
}

log("Verified " + routes.length + " prerendered pages, route-specific SEO content, trailing-slash canonical metadata, robots.txt and XML sitemap.");
