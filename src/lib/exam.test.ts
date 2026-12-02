import { describe, expect, it } from "vitest";
import { examQuestions, examSubjects, getQuestionsForExam, gradeBands } from "./exam";

describe("class-wise exam question bank", () => {
  it("has questions for every supported class band and individual subject", () => {
    for (const band of gradeBands) {
      for (const subject of examSubjects.filter((item) => item !== "Mixed mock")) {
        expect(examQuestions.some((question) => question.band === band.value && question.subject === subject)).toBe(true);
      }
    }
  });

  it("keeps every answer index inside its option list", () => {
    for (const question of examQuestions) {
      expect(question.options.length).toBeGreaterThanOrEqual(2);
      expect(question.answer).toBeGreaterThanOrEqual(0);
      expect(question.answer).toBeLessThan(question.options.length);
      expect(question.explanation.length).toBeGreaterThan(10);
      expect(question.improve.length).toBeGreaterThan(10);
    }
  });

  it("returns four unique questions for an individual subject", () => {
    for (const band of gradeBands) {
      for (const subject of examSubjects.filter((item) => item !== "Mixed mock")) {
        const questions = getQuestionsForExam(band.value, subject, 2);
        expect(questions).toHaveLength(4);
        expect(new Set(questions.map((question) => question.id)).size).toBe(questions.length);
      }
    }
  });

  it("returns a 20-question mixed mock for every class band", () => {
    for (const band of gradeBands) {
      const questions = getQuestionsForExam(band.value, "Mixed mock", 2);
      expect(questions).toHaveLength(20);
      expect(new Set(questions.map((question) => question.id)).size).toBe(20);
      expect(new Set(questions.map((question) => question.subject)).size).toBe(5);
    }
  });
});
