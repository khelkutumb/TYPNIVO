import { describe, expect, it } from "vitest";
import type { ExamQuestion } from "./exam";
import { calculateExamScore } from "./exam-scoring";

const questions: Pick<ExamQuestion, "id" | "answer">[] = [
  { id: "q1", answer: 0 },
  { id: "q2", answer: 1 },
  { id: "q3", answer: 2 },
  { id: "q4", answer: 3 }
];

describe("exam scoring", () => {
  it("scores correct, incorrect and unanswered questions without negative marking", () => {
    expect(calculateExamScore(questions, { q1: 0, q2: 0, q3: 2 }, false)).toEqual({
      correctCount: 2,
      answeredCount: 3,
      wrongCount: 1,
      unansweredCount: 1,
      rawMarks: 2,
      maximumMarks: 4,
      scorePercent: 50
    });
  });

  it("deducts one quarter mark for each wrong answer when enabled", () => {
    const result = calculateExamScore(questions, { q1: 0, q2: 0, q3: 2 }, true);
    expect(result.rawMarks).toBe(1.75);
    expect(result.scorePercent).toBe(44);
  });

  it("never reports a score below zero", () => {
    const result = calculateExamScore(questions, { q1: 1, q2: 0, q3: 1, q4: 2 }, true);
    expect(result.rawMarks).toBe(-1);
    expect(result.scorePercent).toBe(0);
  });

  it("handles an empty paper without division errors", () => {
    expect(calculateExamScore([], {}, true)).toEqual({
      correctCount: 0,
      answeredCount: 0,
      wrongCount: 0,
      unansweredCount: 0,
      rawMarks: 0,
      maximumMarks: 0,
      scorePercent: 0
    });
  });
});
