import { describe, expect, it } from "vitest";
import { getPracticeText, languageOptions } from "./content";

describe("multilingual typing content", () => {
  it("keeps all 17 supported language entries unique", () => {
    const codes = languageOptions.map((language) => language.code);
    expect(codes).toHaveLength(17);
    expect(new Set(codes).size).toBe(17);
  });

  it("provides usable paragraph, sentence and word passages for every language", () => {
    for (const language of languageOptions) {
      const paragraph = getPracticeText(language.code, "beginner", "paragraph", 3);
      const sentence = getPracticeText(language.code, "beginner", "sentence", 2);
      const words = getPracticeText(language.code, "beginner", "words", 1);
      expect(paragraph.trim().length).toBeGreaterThan(15);
      expect(sentence.trim().length).toBeGreaterThan(5);
      expect(words.trim().length).toBeGreaterThan(5);
    }
  });

  it("includes native-script passages for Kannada, Japanese and Korean", () => {
    const hasCodePointInRange = (value: string, start: number, end: number) =>
      Array.from(value).some((character) => {
        const codePoint = character.codePointAt(0) ?? 0;
        return codePoint >= start && codePoint <= end;
      });
    expect(hasCodePointInRange(getPracticeText("kn", "beginner", "paragraph"), 0x0c80, 0x0cff)).toBe(true);
    expect(hasCodePointInRange(getPracticeText("ja", "beginner", "paragraph"), 0x3040, 0x30ff)).toBe(true);
    expect(hasCodePointInRange(getPracticeText("ko", "beginner", "paragraph"), 0xac00, 0xd7af)).toBe(true);
  });
  it("provides characters from the expected writing system for every non-English language", () => {
    const containsInRange = (value: string, start: number, end: number) =>
      Array.from(value).some((character) => {
        const point = character.codePointAt(0) ?? 0;
        return point >= start && point <= end;
      });
    const scriptRanges: Partial<Record<(typeof languageOptions)[number]["code"], [number, number]>> = {
      hi: [0x0900, 0x097f],
      kn: [0x0c80, 0x0cff],
      ta: [0x0b80, 0x0bff],
      te: [0x0c00, 0x0c7f],
      ml: [0x0d00, 0x0d7f],
      bn: [0x0980, 0x09ff],
      mr: [0x0900, 0x097f],
      gu: [0x0a80, 0x0aff],
      pa: [0x0a00, 0x0a7f],
      or: [0x0b00, 0x0b7f],
      ko: [0xac00, 0xd7af]
    };
    for (const language of languageOptions) {
      if (language.code === "en") continue;
      const passage = getPracticeText(language.code, "beginner", "paragraph", 0);
      if (language.code === "ja") {
        expect(/[\u3040-\u30ff\u4e00-\u9fff]/u.test(passage), language.code).toBe(true);
      } else if (language.code === "es" || language.code === "fr" || language.code === "de" || language.code === "pt") {
        expect(/[^\u0000-\u007f]/u.test(passage), language.code).toBe(true);
      } else {
        const range = scriptRanges[language.code];
        expect(range, language.code).toBeDefined();
        expect(containsInRange(passage, range![0], range![1]), language.code).toBe(true);
      }
    }
  });

});
