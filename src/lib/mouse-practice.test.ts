import { describe, expect, it } from "vitest";
import { createSurpriseRoute, createTargetSequence } from "./mouse-practice";

function seededRandom(seed: number): () => number {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 0x100000000;
  };
}

describe("mouse practice routes", () => {
  it("creates twenty target positions within the safe board area", () => {
    const targets = createTargetSequence(seededRandom(42));
    expect(targets).toHaveLength(20);
    for (const point of targets) {
      expect(point.x).toBeGreaterThanOrEqual(12);
      expect(point.x).toBeLessThanOrEqual(88);
      expect(point.y).toBeGreaterThanOrEqual(15);
      expect(point.y).toBeLessThanOrEqual(85);
    }
  });

  it("generates different target arrangements for different round seeds", () => {
    expect(createTargetSequence(seededRandom(1))).not.toEqual(createTargetSequence(seededRandom(2)));
  });

  it("keeps a generated tracing route within the SVG board and joins both markers", () => {
    const route = createSurpriseRoute(seededRandom(18));
    expect(route).toHaveLength(10);
    expect(route[0]).toEqual({ x: 38, y: 130 });
    expect(route.at(-1)?.x).toBe(560);
    for (const point of route) {
      expect(point.x).toBeGreaterThanOrEqual(38);
      expect(point.x).toBeLessThanOrEqual(560);
      expect(point.y).toBeGreaterThanOrEqual(28);
      expect(point.y).toBeLessThanOrEqual(232);
    }
  });

  it("generates varied routes rather than the same fixed path", () => {
    const first = createSurpriseRoute(seededRandom(9));
    const second = createSurpriseRoute(seededRandom(33));
    expect(second).not.toEqual(first);
  });
});
