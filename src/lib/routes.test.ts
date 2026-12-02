import { describe, expect, it } from "vitest";
import { getRoute, routes } from "../data/routes";

describe("site route registry", () => {
  it("keeps every route path unique", () => {
    const paths = routes.map((route) => route.path);
    expect(new Set(paths).size).toBe(paths.length);
  });

  it("preserves the original site routes and registers the new product pages", () => {
    const originalPaths = [
      "/", "/typing-test", "/typing-test/english", "/typing-test/hindi",
      "/typing-test/hindi-mangal", "/typing-test/hindi-remington",
      "/practice/cpct", "/practice/ssc", "/practice/government-exams",
      "/tools/speed-calculator", "/tools/accuracy-test", "/lessons",
      "/about", "/contact", "/privacy-policy", "/terms-and-conditions",
      "/disclaimer", "/typing-test/kannada", "/typing-test/tamil",
      "/typing-test/telugu", "/typing-test/malayalam", "/typing-test/bengali",
      "/typing-test/marathi", "/typing-test/gujarati", "/typing-test/punjabi",
      "/typing-test/odia", "/typing-test/japanese", "/typing-test/korean",
      "/typing-test/spanish", "/typing-test/french", "/typing-test/german",
      "/typing-test/portuguese", "/exam-practice", "/my-progress"
    ];
    expect(originalPaths).toHaveLength(34);
    for (const path of [
      ...originalPaths,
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
