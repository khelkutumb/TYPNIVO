import type { ExamQuestion } from "./exam";

export type ExamScore = {
  correctCount: number;
  answeredCount: number;
  wrongCount: number;
  unansweredCount: number;
  rawMarks: number;
  maximumMarks: number;
  scorePercent: number;
};

/** A wrong answer costs 0.25 marks only when negative marking is enabled. */
export function calculateExamScore(
  questions: readonly Pick<ExamQuestion, "id" | "answer">[],
  answers: Readonly<Record<string, number>>,
  negativeMarking: boolean
): ExamScore {
  const correctCount = questions.filter((question) => answers[question.id] === question.answer).length;
  const answeredCount = questions.filter((question) => answers[question.id] !== undefined).length;
  const wrongCount = answeredCount - correctCount;
  const maximumMarks = questions.length;
  const unansweredCount = maximumMarks - answeredCount;
  const rawMarks = correctCount - wrongCount * (negativeMarking ? 0.25 : 0);
  const scorePercent = maximumMarks ? Math.max(0, Math.round(rawMarks / maximumMarks * 100)) : 0;

  return { correctCount, answeredCount, wrongCount, unansweredCount, rawMarks, maximumMarks, scorePercent };
}
