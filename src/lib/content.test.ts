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
});
