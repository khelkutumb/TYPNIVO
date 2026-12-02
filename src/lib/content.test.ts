import { describe, expect, it } from "vitest";
import { getTriviaAnswer, internetCulturePassages, languageOptions, searchLanguages, triviaAnswers, triviaPassages } from "./content";

describe("language directory search", () => {
  it("returns every supported language for an empty query", () => {
    expect(searchLanguages("")).toHaveLength(languageOptions.length);
    expect(searchLanguages("   ")).toHaveLength(languageOptions.length);
  });

  it("matches language names, native names, aliases and codes without case sensitivity", () => {
    expect(searchLanguages("Punjabi").map((item) => item.code)).toContain("pa");
    expect(searchLanguages("日本語").map((item) => item.code)).toContain("ja");
    expect(searchLanguages("PT").map((item) => item.code)).toContain("pt");
  });

  it("returns no results for an unknown language query", () => {
    expect(searchLanguages("not-a-language")).toEqual([]);
  });
});

describe("original typing challenge library", () => {
  it("contains 25 unique trivia prompts", () => {
    expect(triviaPassages).toHaveLength(25);
    expect(new Set(triviaPassages).size).toBe(25);
  });

  it("provides one answer for each trivia prompt and wraps consistently by seed", () => {
    expect(triviaAnswers).toHaveLength(triviaPassages.length);
    expect(getTriviaAnswer(0)).toBe(triviaAnswers[0]);
    expect(getTriviaAnswer(triviaPassages.length)).toBe(triviaAnswers[0]);
  });

  it("contains 25 unique internet-culture prompts", () => {
    expect(internetCulturePassages).toHaveLength(25);
    expect(new Set(internetCulturePassages).size).toBe(25);
  });
});
