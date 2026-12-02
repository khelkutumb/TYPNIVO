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
    expect(getPracticeText("kn", "beginner", "paragraph")).toMatch(/[\\u0c80-\\u0cff]/u);
    expect(getPracticeText("ja", "beginner", "paragraph")).toMatch(/[\\u3040-\\u30ff\\u4e00-\\u9fff]/u);
    expect(getPracticeText("ko", "beginner", "paragraph")).toMatch(/[\\uac00-\\ud7af]/u);
  });
});
