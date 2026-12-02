import { describe, expect, it } from "vitest";
import { getRoute, routes } from "../data/routes";

describe("site route registry", () => {
  it("keeps every route path unique", () => {
    const paths = routes.map((route) => route.path);
    expect(new Set(paths).size).toBe(paths.length);
  });

  it("preserves the original site routes and registers the new product pages", () => {
    for (const path of [
      "/", "/typing-test", "/typing-test/english", "/typing-test/hindi",
      "/practice/cpct", "/practice/ssc", "/practice/government-exams",
      "/tools/speed-calculator", "/tools/accuracy-test", "/lessons",
      "/about", "/contact", "/privacy-policy", "/terms-and-conditions",
      "/disclaimer", "/exam-practice", "/my-progress",
      "/practice", "/games", "/help", "/faq", "/report-problem",
      "/feedback", "/cookie-policy"
    ]) {
      expect(getRoute(path), path).toBeDefined();
    }
  });

  it("resolves trailing slash URLs to their canonical route", () => {
    expect(getRoute("/typing-test/hindi/")?.path).toBe("/typing-test/hindi");
    expect(getRoute("/")?.path).toBe("/");
  });

  it("has a page title, description and heading for every route", () => {
    for (const route of routes) {
      expect(route.title.trim()).not.toBe("");
      expect(route.description.trim()).not.toBe("");
      expect(route.heading.trim()).not.toBe("");
    }
  });
});
