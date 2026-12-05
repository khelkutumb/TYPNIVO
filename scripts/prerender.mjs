import { log } from "node:console";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { URL } from "node:url";
import { dirname, join } from "node:path";

const siteConfig = JSON.parse(await readFile(new URL("../site-config.json", import.meta.url), "utf8"));
const base = siteConfig.origin;
const shareImage = base + "/typerekha-logo.png";
const shareImageAlt = "Typerekha — typing tests, learning tools, school exam practice and games";
const routeData = JSON.parse(await readFile(new URL("../site-routes.json", import.meta.url), "utf8"));
const source = await readFile(new URL("../dist/index.html", import.meta.url), "utf8");
const canonicalPath = (path) => path === "/" ? "/" : path.replace(/\/+$/u, "") + "/";

function escapeHtml(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function setTag(html, expression, replacement) {
  return expression.test(html) ? html.replace(expression, replacement) : html.replace("</head>", replacement + "\n  </head>");
}

function buildStructuredData(route, url) {
  const page = {
    "@type": "WebPage",
    "@id": url + "#webpage",
    name: route.title,
    description: route.description,
    inLanguage: route.language ?? "en",
    url,
    isPartOf: { "@id": base + "/#website" },
    ...(route.path === "/" ? {} : { breadcrumb: { "@id": url + "#breadcrumb" } })
  };
  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": url + "#breadcrumb",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: base + "/" },
      ...(route.path === "/" ? [] : [{ "@type": "ListItem", position: 2, name: route.heading, item: url }])
    ]
  };
  if (route.path === "/") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "Organization", "@id": base + "/#organization", name: "Typerekha", url: base + "/" },
        { "@type": "WebSite", "@id": base + "/#website", name: "Typerekha", url: base + "/", publisher: { "@id": base + "/#organization" }, inLanguage: "en-IN" },
        { ...page, isPartOf: { "@id": base + "/#website" } }
      ]
    };
  }
  return { "@context": "https://schema.org", "@graph": [page, breadcrumb] };
}

function buildFallback(route) {
  const links = routeData
    .filter((item) => item.path !== route.path && item.indexable !== false && ["/", "/typing-test", "/typing-test/english", "/typing-test/hindi", "/typing-practice", "/lessons", "/games", "/exam-practice", "/tools/speed-calculator", "/keyboard-guide", "/typing-speed-guide", "/about", "/help"].includes(item.path))
    .slice(0, 9);
  const seoSections = (route.seoSections || []).map((section) => {
    const paragraphs = (section.paragraphs || []).map((paragraph) => "<p>" + escapeHtml(paragraph) + "</p>").join("");
    return "<section class=\"seo-content-section\"><h2>" + escapeHtml(section.heading) + "</h2>" + paragraphs + "</section>";
  }).join("");
  return '<main class="page-shell seo-prerender-fallback"><header class="page-intro"><h1>' + escapeHtml(route.heading) + '</h1><p class="page-lede">' + escapeHtml(route.subheading) + '</p></header><section class="content-section"><p>' + escapeHtml(route.description) + '</p>' + seoSections + '<nav aria-label="Explore Typerekha"><h2>Explore Typerekha</h2><ul>' + links.map((item) => '<li><a href="' + escapeHtml(canonicalPath(item.path)) + '">' + escapeHtml(item.heading) + '</a></li>').join("") + '</ul></nav></section></main>';
}

for (const route of routeData) {
  const url = base + canonicalPath(route.path);
  let html = source;
  html = html.replace(/<html lang="[^"]*"/u, '<html lang="' + escapeHtml(route.language ?? "en") + '"');
  html = setTag(html, /<title>[\s\S]*?<\/title>/u, "<title>" + escapeHtml(route.title) + "</title>");
  html = setTag(html, /<meta name="description" content="[^"]*" \/>/u, '<meta name="description" content="' + escapeHtml(route.description) + '" />');
  html = setTag(html, /<link rel="canonical" href="[^"]*" \/>/u, '<link rel="canonical" href="' + escapeHtml(url) + '" />');
  html = setTag(html, /<meta property="og:title" content="[^"]*" \/>/u, '<meta property="og:title" content="' + escapeHtml(route.title) + '" />');
  html = setTag(html, /<meta property="og:description" content="[^"]*" \/>/u, '<meta property="og:description" content="' + escapeHtml(route.description) + '" />');
  html = setTag(html, /<meta name="twitter:title" content="[^"]*" \/>/u, '<meta name="twitter:title" content="' + escapeHtml(route.title) + '" />');
  html = setTag(html, /<meta name="twitter:description" content="[^"]*" \/>/u, '<meta name="twitter:description" content="' + escapeHtml(route.description) + '" />');
  const locale = ({ en: "en_IN", hi: "hi_IN", kn: "kn_IN", ta: "ta_IN", te: "te_IN", ml: "ml_IN", bn: "bn_IN", mr: "mr_IN", gu: "gu_IN", pa: "pa_IN", or: "or_IN", ja: "ja_JP", ko: "ko_KR", es: "es_ES", fr: "fr_FR", de: "de_DE", pt: "pt_BR" })[route.language ?? "en"] ?? "en_IN";
  html = setTag(html, /<meta property="og:locale" content="[^"]*" \/>/u, '<meta property="og:locale" content="' + locale + '" />');
  html = setTag(html, /<meta property="og:url" content="[^"]*" \/>/u, '<meta property="og:url" content="' + escapeHtml(url) + '" />');
  html = setTag(html, new RegExp('<meta property="og:image" content="[^"]*" />', "u"), '<meta property="og:image" content="' + escapeHtml(shareImage) + '" />');
  html = setTag(html, new RegExp('<meta property="og:image:alt" content="[^"]*" />', "u"), '<meta property="og:image:alt" content="' + escapeHtml(shareImageAlt) + '" />');
  html = setTag(html, new RegExp('<meta name="twitter:card" content="[^"]*" />', "u"), '<meta name="twitter:card" content="summary_large_image" />');
  html = setTag(html, /<meta name="robots" content="[^"]*" \/>/u, '<meta name="robots" content="' + (route.indexable === false ? "noindex, follow" : "index, follow, max-image-preview:large") + '" />');
  html = setTag(html, /<meta name="googlebot" content="[^"]*" \/>/u, '<meta name="googlebot" content="' + (route.indexable === false ? "noindex, follow" : "index, follow, max-image-preview:large") + '" />');
  html = html.replace('id="root"></div>', 'id="root">' + buildFallback(route) + '</div>');
  html = html.replace("</head>", '<script id="typnivo-structured-data" type="application/ld+json">' + JSON.stringify(buildStructuredData(route, url)) + "</script>\n  </head>");
  const output = route.path === "/" ? "dist/index.html" : join("dist", canonicalPath(route.path).slice(1), "index.html");
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, html, "utf8");
}
log("Prerendered " + routeData.length + " route-specific HTML documents with canonical trailing-slash URLs, crawlable page content and structured data.");
