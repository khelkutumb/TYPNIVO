import { describe, expect, it } from "vitest";
import routes from "../../site-routes.json";

describe("site route registry", () => {
  it("keeps every route unique", () => {
    const paths = routes.map((route) => route.path);
    expect(new Set(paths).size).toBe(paths.length);
  });

  it("preserves the original language, exam, tools and content routes", () => {
    const required = [
      "/", "/typing-test", "/typing-test/english", "/typing-test/hindi",
      "/typing-test/hindi-mangal", "/typing-test/hindi-remington",
      "/practice/cpct", "/practice/ssc", "/practice/government-exams",
      "/tools/speed-calculator", "/tools/accuracy-test", "/lessons",
      "/about", "/contact", "/privacy-policy", "/terms-and-conditions", "/disclaimer",
      "/exam-practice", "/my-progress"
    ];
    const paths = new Set(routes.map((route) => route.path));
    for (const path of required) expect(paths.has(path), path).toBe(true);
  });

  it("includes separate practice, games, help and policy pages", () => {
    const paths = new Set(routes.map((route) => route.path));
    for (const path of ["/practice", "/typing-practice", "/games", "/help", "/faq", "/report-a-problem", "/feedback", "/cookie-policy"]) {
      expect(paths.has(path), path).toBe(true);
    }
    expect(routes).toHaveLength(42);
  });
});
