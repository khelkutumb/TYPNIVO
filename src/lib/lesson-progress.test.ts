import { describe, expect, it } from "vitest";
import {
  emptyLessonProgress,
  getLessonProgressSummary,
  isKnownLesson,
  markLessonComplete,
  parseLessonProgress
} from "./lesson-progress";

describe("local lesson progress", () => {
  it("starts with all lessons remaining", () => {
    const progress = emptyLessonProgress();
    expect(getLessonProgressSummary(progress)).toEqual({
      total: 9, completed: 0, remaining: 9, percent: 0
    });
  });

  it("records a known lesson once and stores its completion time", () => {
    const completedAt = "2026-12-03T10:00:00.000Z";
    const first = markLessonComplete(emptyLessonProgress(), "home-row-awareness", completedAt);
    const second = markLessonComplete(first, "home-row-awareness", completedAt);
    expect(second.completedIds).toEqual(["home-row-awareness"]);
    expect(second.completedAt["home-row-awareness"]).toBe(completedAt);
    expect(getLessonProgressSummary(second).percent).toBe(11);
  });

  it("ignores unknown IDs and invalid completion dates", () => {
    const initial = emptyLessonProgress();
    expect(isKnownLesson("home-row-awareness")).toBe(true);
    expect(isKnownLesson("made-up-lesson")).toBe(false);
    expect(markLessonComplete(initial, "made-up-lesson")).toBe(initial);
    expect(markLessonComplete(initial, "home-row-awareness", "not-a-date")).toBe(initial);
  });

  it("sanitises imported records and ignores unknown lesson IDs", () => {
    const imported = parseLessonProgress(JSON.stringify({
      completedIds: ["common-words", "common-words", "unknown", 42],
      completedAt: {
        "common-words": "2026-12-02T12:00:00.000Z",
        unknown: "2026-12-02T12:00:00.000Z"
      }
    }));
    expect(imported.completedIds).toEqual(["common-words"]);
    expect(imported.completedAt).toEqual({ "common-words": "2026-12-02T12:00:00.000Z" });
  });

  it("recovers safely from malformed local data", () => {
    expect(parseLessonProgress("{bad json")).toEqual(emptyLessonProgress());
    expect(parseLessonProgress("null")).toEqual(emptyLessonProgress());
  });
});
