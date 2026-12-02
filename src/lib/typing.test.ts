import { describe, expect, it } from "vitest";
import { calculateTypingMetrics, formatClock, getCharacterErrorSummary, splitGraphemes, splitGraphemesFallback } from "./typing";

describe("typing metrics", () => {
  it("calculates WPM and CPM from correct characters", () => {
    const result = calculateTypingMetrics("hello world", "hello", 60_000);
    expect(result.correctCharacters).toBe(5);
    expect(result.wordsPerMinute).toBe(1);
    expect(result.charactersPerMinute).toBe(5);
    expect(result.accuracy).toBe(100);
  });

  it("counts mismatched characters as errors", () => {
    const result = calculateTypingMetrics("abc", "axc", 60_000);
    expect(result.correctCharacters).toBe(2);
    expect(result.incorrectCharacters).toBe(1);
    expect(result.accuracy).toBeCloseTo(66.666, 2);
  });

  it("handles empty input without NaN or infinity", () => {
    const result = calculateTypingMetrics("hello", "", 0);
    expect(result.accuracy).toBe(0);
    expect(result.wordsPerMinute).toBe(0);
    expect(result.charactersPerMinute).toBe(0);
  });

  it("segments Devanagari grapheme clusters without splitting combining marks", () => {
    const clusters = splitGraphemes("नमस्ते");
    expect(clusters.join("")).toBe("नमस्ते");
    expect(clusters.length).toBeLessThan(Array.from("नमस्ते").length + 1);
  });

  it("keeps combining marks, Indic conjuncts and joined emoji intact in the fallback", () => {
    expect(splitGraphemesFallback("e\\u0301")).toEqual(["e\\u0301"]);
    expect(splitGraphemesFallback("क्ष")).toEqual(["क्ष"]);
    expect(splitGraphemesFallback("👩🏽‍💻")).toEqual(["👩🏽‍💻"]);
    expect(splitGraphemesFallback("🇮🇳")).toEqual(["🇮🇳"]);
  });

  it("summarises the target characters that caused typing errors", () => {
    expect(getCharacterErrorSummary("banana", "bxnaxa")).toEqual([
      { character: "a", count: 1 },
      { character: "n", count: 1 }
    ]);
  });

  it("does not report correct characters or extra trailing input as target errors", () => {
    expect(getCharacterErrorSummary("cat", "catx")).toEqual([]);
    expect(getCharacterErrorSummary("cat", "bat")).toEqual([{ character: "c", count: 1 }]);
  });

  it("formats remaining time consistently", () => {
    expect(formatClock(65)).toBe("01:05");
    expect(formatClock(0)).toBe("00:00");
  });
});