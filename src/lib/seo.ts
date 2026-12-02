import type { RouteInfo } from "../types/site";
function setMeta(selector: string, attribute: string, value: string, createTag = "meta"): void {
  let element = document.head.querySelector(selector) as HTMLElement | null;
  if (!element) {
    element = document.createElement(createTag);
    if (attribute === "name" || attribute === "property" || attribute === "rel") {
      element.setAttribute(attribute, selector.includes("property=") ? selector.split('"')[1] : selector.includes("name=") ? selector.split('"')[1] : value);
    }
    document.head.appendChild(element);
  }
  if (attribute === "rel") element.setAttribute("href", value);
  else element.setAttribute("content", value);
}

export function updateSeo(route: RouteInfo, pathname: string): void {
  document.title = route.title;
  setMeta('meta[name="description"]', "name", route.description);
  setMeta('meta[property="og:title"]', "property", route.title);
  setMeta('meta[property="og:description"]', "property", route.description);
  setMeta('meta[property="og:url"]', "property", "https://typnivo.pages.dev" + (pathname === "/" ? "" : pathname));
  setMeta('meta[name="twitter:title"]', "name", route.title);
  setMeta('meta[name="twitter:description"]', "name", route.description);
  setMeta('link[rel="canonical"]', "rel", "https://typnivo.pages.dev" + (pathname === "/" ? "" : pathname), "link");

  let schema = document.getElementById("typnivo-structured-data") as HTMLScriptElement | null;
  if (!schema) {
    schema = document.createElement("script");
    schema.id = "typnivo-structured-data";
    schema.type = "application/ld+json";
    document.head.appendChild(schema);
  }
  schema.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": pathname === "/" ? "WebSite" : "WebPage",
    name: route.heading,
    description: route.description,
    url: "https://typnivo.pages.dev" + (pathname === "/" ? "" : pathname),
    isPartOf: { "@type": "WebSite", name: "Typnivo", url: "https://typnivo.pages.dev/" }
  });
}
