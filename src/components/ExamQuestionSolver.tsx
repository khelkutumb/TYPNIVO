import { useMemo, useState } from "react";
import { examQuestions, examSubjects, gradeBands, type ExamQuestion, type ExamSelection, type GradeBand } from "../lib/exam";
import ExamScratchpad from "./ExamScratchpad";

export default function ExamQuestionSolver() {
  const [grade, setGrade] = useState("8");
  const [subject, setSubject] = useState<ExamSelection>("Mixed mock");
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [solvedCount, setSolvedCount] = useState(0);
  const [scoredIds, setScoredIds] = useState<Set<string>>(() => new Set());
  const band: GradeBand = Number(grade) <= 8 ? "6-8" : Number(grade) <= 10 ? "9-10" : "11-12";
  const questions = useMemo(
    () => examQuestions.filter((item) => item.band === band && (subject === "Mixed mock" || item.subject === subject)),
    [band, subject]
  );
  const question: ExamQuestion | undefined = questions.length ? questions[index % questions.length] : undefined;

  function changeSet() {
    setIndex(0);
    setChoice(null);
    setChecked(false);
    setRevealed(false);
  }

  function check() {
    if (choice === null || !question) return;
    setChecked(true);
    if (choice === question.answer && !scoredIds.has(question.id)) {
      setScoredIds((current) => new Set(current).add(question.id));
      setSolvedCount((value) => value + 1);
    }
  }

  function next() {
    setIndex((value) => value + 1);
    setChoice(null);
    setChecked(false);
    setRevealed(false);
  }

  return (
    <section className="exam-solver-panel">
      <div className="exam-solver-heading">
        <div><span className="eyebrow">OPEN PRACTICE · NO TIMER</span>
          <h2>Try solving a question</h2>
          <p>Work through one question at a time. Choose an answer, check it, retry if needed, and read the explanation before moving on.</p>
        </div>
        <div className="mouse-score"><strong>{solvedCount}</strong><span>questions solved</span></div>
      </div>
      <div className="exam-solver-controls">
        <label className="field"><span>Class</span><select value={grade} onChange={(event) => { setGrade(event.target.value); changeSet(); }}>
          {Array.from({ length: 7 }, (_, index) => String(index + 6)).map((value) => <option key={value} value={value}>Class {value}</option>)}
        </select></label>
        <label className="field"><span>Subject</span><select value={subject} onChange={(event) => { setSubject(event.target.value as ExamSelection); changeSet(); }}>
          {examSubjects.map((item) => <option key={item} value={item}>{item}</option>)}
        </select></label>
        <div className="exam-selected-level"><span>LEVEL</span><strong>{gradeBands.find((item) => item.value === band)?.label}</strong><small>{questions.length} questions in this practice pool</small></div>
      </div>
      {question ? <div className="solver-question">
        <div className="exam-question-meta"><span>QUESTION {(index % questions.length) + 1} OF {questions.length}</span><span>{question.subject}</span><span>{(question.difficulty ?? "easy").toUpperCase()}</span></div>
        <h3>{question.question}</h3>
        <ExamScratchpad />
        <div className="exam-options" role="group" aria-label="Choose your answer">
          {question.options.map((option, optionIndex) => (
            <button type="button" key={option} disabled={checked}
              className={"exam-option" + (choice === optionIndex ? " is-selected" : "") +
                (checked && optionIndex === question.answer ? " solver-correct" : "") +
                (checked && choice === optionIndex && optionIndex !== question.answer ? " solver-wrong" : "")}
              aria-pressed={choice === optionIndex} onClick={() => setChoice(optionIndex)}>
              <span className="option-letter">{String.fromCharCode(65 + optionIndex)}</span><span>{option}</span>
            </button>
          ))}
        </div>
        {checked ? <div className={"solver-explanation " + (choice === question.answer ? "is-correct" : "is-wrong")} role="status">
          <strong>{choice === question.answer ? "Correct — nicely solved." : "Not quite. Learn from this one."}</strong>
          <p>{question.explanation}</p><p><b>Revision tip:</b> {question.improve}</p>
        </div> : null}
        <div className="exam-question-actions">
          {!checked ? <><span>{choice === null ? "Select one answer to begin" : "Ready to check your answer"}</span>
            <button className="button button-primary" type="button" disabled={choice === null} onClick={check}>Check answer</button></> :
            <><button className="button button-secondary" type="button" onClick={() => { setChoice(null); setChecked(false); }}>Try again</button>
              <button className="button button-primary" type="button" onClick={next}>Next question →</button></>}
        </div>
        <button className="solver-reveal" type="button" onClick={() => setRevealed((value) => !value)}>
          {revealed ? "Hide answer key" : "Stuck? Reveal the correct answer"}
        </button>
        {revealed ? <p className="solver-answer-key">Correct answer: <strong>{question.options[question.answer]}</strong>. {question.explanation}</p> : null}
      </div> : <p>No questions found for this selection.</p>}
    </section>
  );
}
