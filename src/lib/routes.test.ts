import { describe, expect, it } from "vitest";
import routes from "../../site-routes.json";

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
    expect(paths.has("/sitemap")).toBe(false);
    for (const path of originalPaths) expect(paths.has(path), path).toBe(true);
  });

  it("keeps every route unique", () => {
    const paths = routes.map((route) => route.path);
    expect(new Set(paths).size).toBe(paths.length);
  });

  it("includes separate practice, games, help and policy pages", () => {
    const paths = new Set(routes.map((route) => route.path));
    for (const path of ["/practice", "/typing-practice", "/games", "/help", "/faq", "/report-a-problem", "/feedback", "/cookie-policy", "/mouse-practice", "/how-it-works", "/keyboard-guide", "/typing-speed-guide", "/accessibility"]) {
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

  it("keeps route titles unique and descriptions within a useful length", () => {
    const titles = routes.map((route) => route.title.trim());
    expect(titles.every(Boolean)).toBe(true);
    expect(new Set(titles).size).toBe(titles.length);
    for (const route of routes) {
      expect(route.description.trim().length, route.path).toBeGreaterThanOrEqual(60);
      expect(route.description.length, route.path).toBeLessThanOrEqual(180);
    }
  });

});
