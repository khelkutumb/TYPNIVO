import { describe, expect, it } from "vitest";
import routes from "../../site-routes.json";
import sitemapXml from "../../public/sitemap.xml?raw";
import robotsTxt from "../../public/robots.txt?raw";
import indexHtml from "../../index.html?raw";
import prerenderScript from "../../scripts/prerender.mjs?raw";

const originalPaths = [
  "/", "/typing-test", "/typing-test/english", "/typing-test/hindi",
  "/typing-test/hindi-mangal", "/typing-test/hindi-remington",
  "/practice/cpct", "/practice/ssc", "/practice/government-exams",
  "/tools/speed-calculator", "/tools/accuracy-test", "/lessons",
  "/about", "/contact", "/privacy-policy", "/terms-and-conditions", "/disclaimer",
  "/typing-test/kannada", "/typing-test/tamil", "/typing-test/telugu",
  "/typing-test/malayalam", "/typing-test/bengali", "/typing-test/marathi",
  "/typing-test/gujarati", "/typing-test/punjabi", "/typing-test/odia",
  "/typing-test/japanese", "/typing-test/korean", "/typing-test/spanish",
  "/typing-test/french", "/typing-test/german", "/typing-test/portuguese",
  "/exam-practice", "/my-progress"
];

describe("site route registry", () => {
  it("preserves all original routes and adds complete site pages", () => {
    const paths = new Set(routes.map((route) => route.path));
    expect(paths.size).toBe(47);
    expect(paths.has("/sitemap")).toBe(true);
    expect(paths.has("/typing-practice-plan")).toBe(true);
    for (const path of originalPaths) expect(paths.has(path), path).toBe(true);
  });

  it("keeps every route unique", () => {
    const paths = routes.map((route) => route.path);
    expect(new Set(paths).size).toBe(paths.length);
  });

  it("includes separate practice, games, help and policy pages", () => {
    const paths = new Set(routes.map((route) => route.path));
    for (const path of ["/typing-practice", "/games", "/help", "/report-a-problem", "/feedback", "/cookie-policy", "/mouse-practice", "/how-it-works", "/keyboard-guide", "/typing-speed-guide", "/typing-practice-plan", "/accessibility", "/sitemap"]) {
      expect(paths.has(path), path).toBe(true);
    }
  });

  it("provides unique page titles and useful descriptions for every route", () => {
    const titles = routes.map((route) => route.title.trim());
    expect(titles.every(Boolean)).toBe(true);
    expect(new Set(titles).size).toBe(titles.length);
    for (const route of routes) {
      expect(route.description.trim().length, route.path).toBeGreaterThanOrEqual(60);
      expect(route.description.length, route.path).toBeLessThanOrEqual(180);
    }
  });

  it("keeps the committed XML sitemap in sync with every registered route", () => {
    const xml = sitemapXml;
    const locations = [...xml.matchAll(/<loc>([^<]+)<\/loc>/gu)].map((match) => match[1]);
    const expected = routes.map((route) => "https://typnivo.pages.dev" + route.path);
    expect(locations).toHaveLength(routes.length);
    expect(new Set(locations).size).toBe(locations.length);
    expect(locations).toEqual(expect.arrayContaining(expected));
    expect(locations.some((url) => url.endsWith("/sitemap"))).toBe(false);
  });

  it("points crawlers to the XML sitemap", () => {
    const robots = robotsTxt;
    expect(robots).toContain("User-agent: *");
    expect(robots).toContain("Allow: /");
    expect(robots).toContain("Sitemap: https://typnivo.pages.dev/sitemap.xml");
  });

  it("includes route-specific Twitter title and description metadata during prerender", () => {
    const shell = indexHtml;
    const prerender = prerenderScript;
    expect(shell).toContain('name="twitter:title"');
    expect(shell).toContain('name="twitter:description"');
    expect(prerender).toContain('name="twitter:title"');
    expect(prerender).toContain('name="twitter:description"');
  });

});
