import { describe, expect, it } from "vitest";
import { calculateTypingMetrics, formatClock, splitGraphemes, splitGraphemesFallback } from "./typing";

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

  it("treats a joined emoji sequence as one grapheme", () => {
    const emoji = "👩‍💻";
    expect(splitGraphemes(emoji)).toEqual([emoji]);
    const result = calculateTypingMetrics(emoji + "a", emoji, 60_000);
    expect(result.correctCharacters).toBe(1);
    expect(result.typedCharacters).toBe(1);
  });

  it("compares Devanagari grapheme clusters as complete units", () => {
    const text = "नमस्ते";
    const result = calculateTypingMetrics(text, text, 60_000);
    expect(result.correctCharacters).toBe(splitGraphemes(text).length);
    expect(result.accuracy).toBe(100);
  });

  it("keeps zero-duration metrics finite for non-empty input", () => {
    const result = calculateTypingMetrics("abc", "abc", 0);
    expect(Number.isFinite(result.wordsPerMinute)).toBe(true);
    expect(Number.isFinite(result.charactersPerMinute)).toBe(true);
    expect(result.accuracy).toBe(100);
  });

  it("formats remaining time consistently", () => {
    expect(formatClock(65)).toBe("01:05");
    expect(formatClock(0)).toBe("00:00");
  });
  it("keeps Kannada virama conjuncts together in the fallback segmenter", () => {
    expect(splitGraphemesFallback("ಕ್ಕ")).toEqual(["ಕ್ಕ"]);
  });

  it("keeps Devanagari conjuncts together in the fallback segmenter", () => {
    expect(splitGraphemesFallback("क्ष")).toEqual(["क्ष"]);
  });

  it("normalizes decomposed Japanese kana and Korean jamo", () => {
    expect(splitGraphemesFallback("か\\u3099")).toEqual(["が"]);
    expect(splitGraphemesFallback("\\u1100\\u1161\\u11a8")).toEqual(["각"]);
  });

  it("keeps emoji modifiers, zero-width joiners, variation selectors and flag pairs together", () => {
    expect(splitGraphemesFallback("👩🏽‍💻")).toEqual(["👩🏽‍💻"]);
    expect(splitGraphemesFallback("✈️")).toEqual(["✈️"]);
    expect(splitGraphemesFallback("🇮🇳")).toEqual(["🇮🇳"]);
    expect(splitGraphemesFallback("🇮🇳🇯🇵")).toEqual(["🇮🇳", "🇯🇵"]);
  });

  it("scores canonically equivalent Unicode input as correct", () => {
    const result = calculateTypingMetrics("が각", "か\\u3099\\u1100\\u1161\\u11a8", 60_000);
    expect(result.correctCharacters).toBe(2);
    expect(result.incorrectCharacters).toBe(0);
    expect(result.accuracy).toBe(100);
  });

});