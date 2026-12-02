import { describe, expect, it } from "vitest";
import { examQuestions, examSubjects, getQuestionsForExam, gradeBands } from "./exam";

describe("class-wise exam question bank", () => {
  it("has a substantial question pool for every supported class band and individual subject", () => {
    for (const band of gradeBands) {
      for (const subject of examSubjects.filter((item) => item !== "Mixed mock")) {
        const pool = examQuestions.filter((question) => question.band === band.value && question.subject === subject);
        expect(pool).toHaveLength(12);
        expect(pool.filter((question) => (question.difficulty ?? "easy") === "easy")).toHaveLength(8);
        expect(pool.filter((question) => question.difficulty === "medium")).toHaveLength(2);
        expect(pool.filter((question) => question.difficulty === "hard")).toHaveLength(2);
      }
    }
  });

  it("keeps every answer index inside its option list and explanations useful", () => {
    for (const question of examQuestions) {
      expect(question.options.length).toBeGreaterThanOrEqual(2);
      expect(new Set(question.options).size).toBe(question.options.length);
      expect(question.question.trim().length).toBeGreaterThan(12);
      expect(question.answer).toBeGreaterThanOrEqual(0);
      expect(question.answer).toBeLessThan(question.options.length);
      expect(question.explanation.length).toBeGreaterThan(10);
      expect(question.improve.length).toBeGreaterThan(10);
    }
  });

  it("returns eight unique questions for an individual subject", () => {
    for (const band of gradeBands) {
      for (const subject of examSubjects.filter((item) => item !== "Mixed mock")) {
        const questions = getQuestionsForExam(band.value, subject, 2);
        expect(questions).toHaveLength(8);
        expect(new Set(questions.map((question) => question.id)).size).toBe(8);
      }
    }
  });

  it("returns a 40-question mixed mock for every class band", () => {
    for (const band of gradeBands) {
      const questions = getQuestionsForExam(band.value, "Mixed mock", 2);
      expect(questions).toHaveLength(40);
      expect(new Set(questions.map((question) => question.id)).size).toBe(40);
      expect(new Set(questions.map((question) => question.subject)).size).toBe(5);
    }
  });

  it("produces repeatable but differently ordered papers for different seeds", () => {
    const first = getQuestionsForExam("9-10", "Mixed mock", 12).map((item) => item.id);
    const repeated = getQuestionsForExam("9-10", "Mixed mock", 12).map((item) => item.id);
    const another = getQuestionsForExam("9-10", "Mixed mock", 13).map((item) => item.id);
    expect(repeated).toEqual(first);
    expect(another).not.toEqual(first);
  });
  it("keeps every question ID unique across the expanded bank", () => {
    const ids = examQuestions.map((question) => question.id);
    expect(ids).toHaveLength(180);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("builds distinct foundation, balanced and challenge papers", () => {
    for (const band of gradeBands) {
      expect(getQuestionsForExam(band.value, "Mathematics", 7, "Foundation")).toHaveLength(4);
      expect(getQuestionsForExam(band.value, "Mathematics", 7, "Balanced")).toHaveLength(6);
      expect(getQuestionsForExam(band.value, "Mathematics", 7, "Challenge")).toHaveLength(4);
      expect(getQuestionsForExam(band.value, "Mathematics", 7, "All levels")).toHaveLength(8);
      expect(getQuestionsForExam(band.value, "Mixed mock", 7, "Foundation")).toHaveLength(20);
      expect(getQuestionsForExam(band.value, "Mixed mock", 7, "Balanced")).toHaveLength(20);
      expect(getQuestionsForExam(band.value, "Mixed mock", 7, "Challenge")).toHaveLength(20);
      expect(getQuestionsForExam(band.value, "Mixed mock", 7, "All levels")).toHaveLength(40);
    }
  });

  it("keeps question stems distinct within each grade-band and subject pool", () => {
    for (const band of gradeBands) {
      for (const subject of examSubjects.filter((item) => item !== "Mixed mock")) {
        const pool = examQuestions.filter((question) => question.band === band.value && question.subject === subject);
        const stems = pool.map((question) => question.question.trim().toLocaleLowerCase());
        expect(new Set(stems).size).toBe(stems.length);
      }
    }
  });

});
