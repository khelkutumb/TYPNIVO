import { describe, expect, it } from "vitest";
import { examQuestions, examSubjects, getQuestionsForExam, gradeBands } from "./exam";

describe("class-wise exam question bank", () => {
  it("has questions for every supported class band and subject", () => {
    for (const band of gradeBands) {
      for (const subject of examSubjects) {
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

  it("keeps a varied question pool for every class band and subject", () => {
    for (const band of gradeBands) {
      for (const subject of examSubjects) {
        const pool = examQuestions.filter((question) => question.band === band.value && question.subject === subject);
        expect(pool.length).toBeGreaterThanOrEqual(6);
        expect(new Set(pool.map((question) => question.id)).size).toBe(pool.length);
      }
    }
  });

  it("returns four unique questions and rotates the set for a new seed", () => {
    for (const band of gradeBands) {
      for (const subject of examSubjects) {
        const questions = getQuestionsForExam(band.value, subject, 2);
        const nextSet = getQuestionsForExam(band.value, subject, 3);
        expect(questions).toHaveLength(4);
        expect(new Set(questions.map((question) => question.id)).size).toBe(questions.length);
        expect(nextSet.map((question) => question.id)).not.toEqual(questions.map((question) => question.id));
      }
    }
  });
});
