import { useEffect, useMemo, useRef, useState } from "react";
import { examSubjects, getClassQuestions, type ExamDifficultySelection, type ExamQuestion, type ExamSelection, type GradeBand, type ExamSubject } from "../lib/exam";
import { getChaptersForClass, getExamBand, getSubjectsForClass, type SchoolSubject } from "../lib/exam-curriculum";
import { formatClock } from "../lib/typing";
import { EXAM_HISTORY_KEY } from "../app/shared";
import ExamQuestionSolver from "../components/ExamQuestionSolver";
import { calculateExamScore } from "../lib/exam-scoring";
import { completeFunTask } from "../lib/fun-run";
import ExamScratchpad from "../components/ExamScratchpad";

type ExamAttempt = { date: string; className: string; subject: ExamSelection; difficulty?: ExamDifficultySelection; score: number; total: number; accuracy: number; seconds: number };
type QuestionState = "current" | "answered" | "marked" | "unanswered";

const DURATION_OPTIONS = [15, 20, 30, 45, 60, 90, 120, 180];
const QUESTION_OPTIONS = [4, 6, 8, 10, 20, 30, 40];

export function ExamPracticePage() {
  const [classNumber, setClassNumber] = useState(6);
  const [subject, setSubject] = useState<ExamSelection>("Mathematics");
  const [chapter, setChapter] = useState("All chapters");
  const [customQuestions, setCustomQuestions] = useState<ExamQuestion[]>([]);
  const [customQuestionText, setCustomQuestionText] = useState("");
  const [customOptions, setCustomOptions] = useState(["","","",""]);
  const [customAnswer, setCustomAnswer] = useState(0);
  const [difficulty, setDifficulty] = useState<ExamDifficultySelection>("All levels");
  const [durationMinutes, setDurationMinutes] = useState(30);
  const [requestedCount, setRequestedCount] = useState(20);
  const [negativeMarking, setNegativeMarking] = useState(false);
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 1000));
  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [marked, setMarked] = useState<string[]>([]);
  const [active, setActive] = useState(0);
  const [remaining, setRemaining] = useState(0);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [autoAdvancePaused, setAutoAdvancePaused] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [tabWarnings, setTabWarnings] = useState(0);
  const [history, setHistory] = useState<ExamAttempt[]>([]);
  const [best, setBest] = useState(0);
  const [showInstructions, setShowInstructions] = useState(true);
  const attemptSavedRef = useRef(false);
  const band: GradeBand = getExamBand(classNumber);
  const gradeBandLabel = "Class " + classNumber;
  const subjectOptions = getSubjectsForClass(classNumber);
  const chapterOptions = getChaptersForClass(classNumber, subject);
  const available = useMemo(() => {
    const bank = getClassQuestions(classNumber, subject, seed, difficulty, chapter);
    const extras = customQuestions.filter((item) => item.classNumber === classNumber && item.subject === subject && (chapter === "All chapters" || item.chapter === chapter));
    return [...bank, ...extras];
  }, [classNumber, subject, seed, difficulty, chapter, customQuestions]);
  const paperCount = Math.min(requestedCount, available.length);
  const {
    correctCount,
    answeredCount,
    wrongCount,
    unansweredCount,
    rawMarks,
    maximumMarks,
    scorePercent
  } = useMemo(() => calculateExamScore(questions, answers, negativeMarking), [questions, answers, negativeMarking]);
  const elapsedSeconds = startedAt === null ? 0 : Math.max(0, durationMinutes * 60 - remaining);
  const activeQuestion = questions[active];
  const isRunning = startedAt !== null && !finished;

  useEffect(() => {
    try {
      const parsed: ExamAttempt[] = JSON.parse(localStorage.getItem(EXAM_HISTORY_KEY) || "[]");
      const savedCustom: ExamQuestion[] = JSON.parse(localStorage.getItem("typnivo-custom-exam-questions-v1") || "[]");
      setCustomQuestions(Array.isArray(savedCustom) ? savedCustom : []);
      setHistory(parsed.slice(0, 5));
      setBest(parsed.reduce((highest, attempt) => Math.max(highest, attempt.accuracy), 0));
    } catch { setHistory([]); }
  }, []);

  useEffect(() => {
    if (requestedCount <= available.length) return;
    const closestSupportedSize = QUESTION_OPTIONS.filter((count) => count <= available.length).at(-1) ?? available.length;
    setRequestedCount(closestSupportedSize);
  }, [available.length, requestedCount]);

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      setRemaining((current) => {
        if (current <= 1) {
          window.clearInterval(timer);
          setFinished(true);
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRunning]);

  useEffect(() => {
    if (!isRunning) return;
    const onVisibility = () => {
      if (document.visibilityState === "hidden") setTabWarnings((count) => count + 1);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [isRunning]);

  useEffect(() => {
    if (!finished || attemptSavedRef.current || questions.length === 0) return;
    attemptSavedRef.current = true;
    completeFunTask();
    const attempt: ExamAttempt = {
      date: new Date().toISOString(), className: gradeBandLabel, subject, difficulty, score: Number(rawMarks.toFixed(2)),
      total: maximumMarks, accuracy: scorePercent, seconds: elapsedSeconds
    };
    try {
      const old: ExamAttempt[] = JSON.parse(localStorage.getItem(EXAM_HISTORY_KEY) || "[]");
      const next = [attempt, ...old].slice(0, 100);
      localStorage.setItem(EXAM_HISTORY_KEY, JSON.stringify(next));
      setHistory(next.slice(0, 5));
      setBest((value) => Math.max(value, scorePercent));
    } catch { /* Keep the result available in the current session if storage is blocked. */ }
  }, [finished, questions.length, gradeBandLabel, subject, difficulty, rawMarks, maximumMarks, scorePercent, elapsedSeconds]);

  useEffect(() => {
    if (!finished || autoAdvancePaused || questions.length === 0) return;
    const timer = window.setTimeout(() => startExam(seed + 1), 15000);
    return () => window.clearTimeout(timer);
  }, [finished, autoAdvancePaused, seed, questions.length]);

  function startExam(nextSeed = seed) {
    const bank = getClassQuestions(classNumber, subject, nextSeed, difficulty, chapter);
    const extras = customQuestions.filter((item) => item.classNumber === classNumber && item.subject === subject && (chapter === "All chapters" || item.chapter === chapter));
    const pool = [...bank, ...extras];
    const selected = pool.slice(0, Math.min(requestedCount, pool.length));
    if (!selected.length) return;
    attemptSavedRef.current = false;
    setAutoAdvancePaused(false);
    setSeed(nextSeed);
    setQuestions(selected);
    setAnswers({});
    setMarked([]);
    setActive(0);
    setRemaining(durationMinutes * 60);
    setStartedAt(Date.now());
    setFinished(false);
    setConfirmSubmit(false);
    setTabWarnings(0);
  }

  function addCustomQuestion() {
    const clean = customQuestionText.trim();
    const options = customOptions.map((value) => value.trim());
    if (!clean || options.some((value) => !value)) return;
    const item: ExamQuestion = { id: "custom-" + Date.now(), band, classNumber, subject: subject as ExamSubject, chapter, difficulty: "hard", question: clean, options, answer: customAnswer, explanation: "This is your own custom question. Review your working and compare it with your selected answer.", improve: "Check the textbook section for " + chapter + " and explain why the correct option is right." };
    const next = [item, ...customQuestions].slice(0, 200);
    setCustomQuestions(next);
    try { localStorage.setItem("typnivo-custom-exam-questions-v1", JSON.stringify(next)); } catch { /* Keep this question in the current session. */ }
    setCustomQuestionText("");
    setCustomOptions(["","","",""]);
    setCustomAnswer(0);
  }

  function goTo(index: number) {
    const next = Math.max(0, Math.min(questions.length - 1, index));
    setActive(next);
  }

  function toggleMark() {
    const id = activeQuestion?.id;
    if (!id) return;
    setMarked((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id]);
  }

  function finishExam() {
    if (finished || !questions.length) return;
    setConfirmSubmit(false);
    setAutoAdvancePaused(false);
    setFinished(true);
  }

  function stateFor(question: ExamQuestion, index: number): QuestionState {
    if (index === active) return "current";
    if (marked.includes(question.id)) return "marked";
    if (answers[question.id] !== undefined) return "answered";
    return "unanswered";
  }

  function startFullscreen() {
    const element = document.documentElement as HTMLElement & { requestFullscreen?: () => Promise<void> };
    if (element.requestFullscreen) void element.requestFullscreen().catch(() => undefined);
  }

  return (
    <div className="exam-practice exam-pro">
      {!questions.length && !finished ? (
        <section className="exam-setup">
          <div className="exam-setup-copy">
            <span className="eyebrow">TYP NIVO · EXAM SIMULATOR</span>
            <h2>Prepare like it’s the real paper.</h2>
            <p>Choose your class, subject and chapter, then build a focused paper or add your own questions. Your working space stays beside the exam so formulas and steps are easy to see.</p>
            <div className="exam-facts">
              <span>✓ Countdown timer with automatic submission</span>
              <span>✓ Question palette and mark-for-review</span>
              <span>✓ Optional negative marking</span>
              <span>✓ Results and attempt history saved on this device</span>
            </div>
            <div className="exam-source-note"><strong>Question integrity</strong><p>These are original Typnivo practice questions written around school-level curriculum topics. They are not presented as copied textbook exercises or official past-paper questions. Use the references below to study the underlying chapters.</p></div>
            <div className="exam-resource-library" aria-label="Official textbook and examination resources">
              <a className="exam-resource-card" href="https://ncert.nic.in/textbook.php" target="_blank" rel="noreferrer"><strong>NCERT textbooks ↗</strong><span>Open the official textbook catalogue and choose your class and subject.</span></a>
              <a className="exam-resource-card" href="https://www.ncert.nic.in/exemplar-problems.php" target="_blank" rel="noreferrer"><strong>NCERT Exemplar ↗</strong><span>Find chapter-wise practice problems and model questions.</span></a>
              <a className="exam-resource-card" href="https://epathshala.nic.in/" target="_blank" rel="noreferrer"><strong>ePathshala ↗</strong><span>Read official school textbooks and learning resources.</span></a>
              {band === "9-10" ? <>
                <a className="exam-resource-card" href="https://cbseacademic.nic.in/sqp_classx_2026-27.html" target="_blank" rel="noreferrer"><strong>CBSE Class X sample papers ↗</strong><span>2026–27 official sample question papers and marking schemes.</span></a>
                <a className="exam-resource-card" href="https://cbseacademic.nic.in/revision10.html" target="_blank" rel="noreferrer"><strong>CBSE Class X question bank ↗</strong><span>Teacher-curated practice questions and solutions.</span></a>
              </> : null}
              {band === "11-12" ? <a className="exam-resource-card" href="https://cbseacademic.nic.in/SQP_CLASSXii_2026-27.html" target="_blank" rel="noreferrer"><strong>CBSE Class XII sample papers ↗</strong><span>2026–27 official sample question papers and marking schemes.</span></a> : null}
            </div>
          </div>
          <div className="exam-setup-form">
            <div className="exam-form-heading"><span className="eyebrow">PAPER CONFIGURATION</span><strong>Build your test</strong></div>
            
            <label className="field"><span>Class</span><select value={classNumber} onChange={(event) => { const next = Number(event.target.value); setClassNumber(next); setSubject(getSubjectsForClass(next)[0] as ExamSelection); setChapter("All chapters"); }}><option value={1}>Class 1</option>{Array.from({length:11},(_,index)=><option key={index+2} value={index+2}>Class {index+2}</option>)}</select></label>
            <label className="field"><span>Subject</span><select value={subject} onChange={(event) => { setSubject(event.target.value as ExamSelection); setChapter("All chapters"); }}>{subjectOptions.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
            <label className="field"><span>Chapter</span><select value={chapter} onChange={(event) => setChapter(event.target.value)}><option value="All chapters">All chapters / full subject</option>{chapterOptions.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
            <label className="field"><span>Difficulty</span><select value={difficulty} onChange={(event) => setDifficulty(event.target.value as ExamDifficultySelection)}><option>All levels</option><option>Foundation</option><option>Balanced</option><option>Challenge</option></select></label>
            <div className="exam-config-grid">
              <label className="field"><span>Time allowed</span><select value={durationMinutes} onChange={(event) => setDurationMinutes(Number(event.target.value))}>{DURATION_OPTIONS.map((minutes) => <option value={minutes} key={minutes}>{minutes < 60 ? minutes + " minutes" : minutes % 60 === 0 ? (minutes / 60) + (minutes === 60 ? " hour" : " hours") : Math.floor(minutes / 60) + " hour " + (minutes % 60) + " minutes"}</option>)}</select></label>
              <label className="field"><span>Question target</span><select value={requestedCount} onChange={(event) => setRequestedCount(Number(event.target.value))}>{QUESTION_OPTIONS.map((count) => <option value={count} key={count}>{count} questions</option>)}</select></label>
            </div>
            <label className="exam-toggle-row"><span><strong>Negative marking</strong><small>Deduct 0.25 marks for each incorrect answer</small></span><input type="checkbox" checked={negativeMarking} onChange={(event) => setNegativeMarking(event.target.checked)} /></label>
            <div className="exam-paper-info"><span>YOUR PAPER</span><strong>Class {classNumber} · {subject} · {difficulty}</strong><small>{chapter} · {available.length} questions available. This paper will contain {paperCount}.</small></div>
            <section className="exam-custom-builder">
              <div><span className="eyebrow">MAKE YOUR OWN</span><strong>Add a custom question</strong><p>Write a question from your notes or textbook. It will be saved on this device under the selected class, subject and chapter.</p></div>
              <label className="field"><span>Question</span><textarea rows={3} value={customQuestionText} onChange={(event) => setCustomQuestionText(event.target.value)} placeholder="Write your question…"/></label>
              <div className="exam-custom-options">{customOptions.map((option,index)=><label className="field" key={index}><span>Option {String.fromCharCode(65+index)}</span><input value={option} onChange={(event)=>setCustomOptions(current=>current.map((value,i)=>i===index?event.target.value:value))} placeholder={"Enter option "+String.fromCharCode(65+index)}/></label>)}</div>
              <label className="field"><span>Correct answer</span><select value={customAnswer} onChange={(event)=>setCustomAnswer(Number(event.target.value))}>{customOptions.map((_,index)=><option value={index} key={index}>Option {String.fromCharCode(65+index)}</option>)}</select></label>
              <button className="button button-secondary" type="button" onClick={addCustomQuestion} disabled={!customQuestionText.trim()||customOptions.some(value=>!value.trim())}>Save custom question</button>
              <small>{customQuestions.filter(item=>item.classNumber===classNumber&&item.subject===subject).length} custom questions saved for this class and subject.</small>
            </section>
            <button className="button button-primary exam-start-button" type="button" onClick={() => setShowInstructions((value) => !value)}>{showInstructions ? "Hide instructions" : "Read instructions"}</button>
            {showInstructions ? <div className="exam-instructions"><strong>Before you begin</strong><ol><li>The timer starts when you press Start exam.</li><li>Your selected answer is saved automatically as you move between questions.</li><li>Use Mark for review to flag a question and return to it later.</li><li>Submitting early is allowed. The paper auto-submits when time reaches zero.</li><li>Leaving this tab is counted as a focus warning; it does not automatically fail your attempt.</li></ol></div> : null}
            <button className="button button-primary exam-start-button" type="button" disabled={paperCount === 0} onClick={() => startExam()}><span>Start exam</span><span aria-hidden="true">→</span></button>
          </div>
        </section>
      ) : null}

      {questions.length > 0 && !finished ? (
        <section className="exam-question-panel exam-live-panel" aria-label="Active examination">
          <div className="exam-live-header">
            <div><span className="eyebrow">LIVE EXAMINATION</span><h2>{subject === "Mixed mock" ? "Mixed mock paper" : subject} · {gradeBandLabel}</h2><p>Question {active + 1} of {questions.length} · {answeredCount} answered</p></div>
            <div className={"exam-countdown exam-countdown-large" + (remaining <= 300 ? " is-warning" : "")}><span>TIME REMAINING</span><strong>{formatClock(remaining)}</strong></div>
          </div>
          <div className="exam-progress" role="progressbar" aria-label="Exam progress" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={answeredCount}><span style={{ width: (answeredCount / questions.length * 100) + "%" }} /></div>
          <div className="exam-live-layout">
            <div className="exam-live-main">
              {activeQuestion ? <>
                <div className="exam-question-meta"><span>QUESTION {active + 1}</span><span>{activeQuestion.subject.toUpperCase()}</span><span>{(activeQuestion.difficulty ?? "easy").toUpperCase()} · 1 MARK{negativeMarking ? " · −0.25 WRONG" : ""}</span></div>
                <p className="exam-question-provenance">Original Typnivo practice · compare this topic with the <a href="https://ncert.nic.in/textbook.php" target="_blank" rel="noreferrer">NCERT textbook catalogue</a> and <a href="https://www.ncert.nic.in/exemplar-problems.php" target="_blank" rel="noreferrer">NCERT Exemplar</a> · <a href={"https://www.google.com/search?q=" + encodeURIComponent("NCERT " + gradeBandLabel + " " + activeQuestion.subject + " " + activeQuestion.question + " textbook question")} target="_blank" rel="noreferrer">Search this topic on Google ↗</a>.</p>
                <div className="exam-question"><h3>{activeQuestion.question}</h3><div className="exam-options" role="group" aria-label="Answer options">
                  {activeQuestion.options.map((option, index) => <button type="button" key={option} className={"exam-option" + (answers[activeQuestion.id] === index ? " is-selected" : "")} aria-pressed={answers[activeQuestion.id] === index} onClick={() => setAnswers((current) => ({ ...current, [activeQuestion.id]: index }))}><span className="option-letter">{String.fromCharCode(65 + index)}</span><span>{option}</span></button>)}
                </div></div>
                <div className="exam-live-actions">
                  <button className="button button-secondary" type="button" onClick={() => setAnswers((current) => { const next = { ...current }; delete next[activeQuestion.id]; return next; })} disabled={answers[activeQuestion.id] === undefined}>Clear response</button>
                  <button className={"button " + (marked.includes(activeQuestion.id) ? "button-primary" : "button-secondary")} type="button" onClick={toggleMark}>{marked.includes(activeQuestion.id) ? "★ Marked for review" : "☆ Mark for review"}</button>
                  <span className="exam-action-spacer" />
                  <button className="button button-secondary" type="button" disabled={active === 0} onClick={() => goTo(active - 1)}>Previous</button>
                  {active < questions.length - 1 ? <button className="button button-primary" type="button" onClick={() => goTo(active + 1)}>Save & next →</button> : <button className="button button-primary" type="button" onClick={() => setConfirmSubmit(true)}>Finish paper</button>}
                </div>
              </> : null}
              {tabWarnings > 0 ? <p className="exam-focus-warning" role="status">Focus notice: you left the exam tab {tabWarnings} {tabWarnings === 1 ? "time" : "times"}. This is a reminder only; your answers remain saved.</p> : null}
            </div>
            <aside className="exam-question-sidebar">
              <div className="exam-palette-heading"><strong>Question palette</strong><span>{answeredCount}/{questions.length}</span></div>
              <div className="exam-palette-legend"><span><i className="palette-dot dot-answered" /> Answered</span><span><i className="palette-dot dot-marked" /> Review</span><span><i className="palette-dot dot-empty" /> Not answered</span></div>
              <div className="exam-question-nav" aria-label="Question navigation">{questions.map((question, index) => <button type="button" key={question.id} className={"palette-question " + stateFor(question, index)} aria-label={"Go to question " + (index + 1) + ", " + stateFor(question, index)} aria-current={index === active ? "step" : undefined} onClick={() => goTo(index)}>{index + 1}</button>)}</div>
              <div className="exam-sidebar-summary"><span>Marked for review <strong>{marked.length}</strong></span><span>Unanswered <strong>{unansweredCount}</strong></span></div>
              <button className="button button-secondary exam-submit-sidebar" type="button" onClick={() => setConfirmSubmit(true)}>Submit exam</button>
              <button className="exam-fullscreen" type="button" onClick={startFullscreen}>Enter fullscreen ↗</button>
              <ExamScratchpad/>
            </aside>
          </div>
          {confirmSubmit ? <div className="exam-submit-confirm" role="alertdialog" aria-labelledby="submit-confirm-title"><div><strong id="submit-confirm-title">Submit this paper?</strong><p>{unansweredCount} unanswered · {marked.length} marked for review. You cannot change answers after submission.</p><div><button className="button button-secondary" type="button" onClick={() => setConfirmSubmit(false)}>Continue exam</button><button className="button button-primary" type="button" onClick={finishExam}>Confirm submission</button></div></div></div> : null}
        </section>
      ) : null}

      {finished ? (
        <section className="exam-results" aria-live="polite">
          <div className="exam-result-heading"><div><span className="eyebrow">PAPER SUBMITTED</span><h2>Examination report</h2><p>{gradeBandLabel} · {subject} · {chapter} · {difficulty} · {new Date().toLocaleDateString()}</p></div><div className="exam-score-circle"><strong>{rawMarks.toFixed(2)}</strong><span>out of {maximumMarks}</span></div></div>
          <div className="exam-result-stats"><div><span>FINAL SCORE</span><strong>{scorePercent}%</strong></div><div><span>CORRECT</span><strong>{correctCount}</strong></div><div><span>INCORRECT</span><strong>{wrongCount}</strong></div><div><span>UNANSWERED</span><strong>{unansweredCount}</strong></div><div><span>TIME USED</span><strong>{formatClock(elapsedSeconds)}</strong></div><div><span>FOCUS WARNINGS</span><strong>{tabWarnings}</strong></div></div>
          <div className="exam-feedback"><strong>{scorePercent >= 90 ? "Excellent performance." : scorePercent >= 70 ? "A strong attempt. Keep refining." : scorePercent >= 45 ? "A useful baseline. Review the weak areas." : "Keep learning and try another paper."}</strong><p>Marked questions: {marked.length} · Marking scheme: +1 correct{negativeMarking ? ", −0.25 incorrect" : ", 0 incorrect"} · Best score on this device: {Math.max(best, scorePercent)}%</p></div>
          <div className="exam-review"><h3>Detailed answer review</h3>{questions.map((question, index) => { const chosen = answers[question.id]; const correct = chosen === question.answer; return <article className={"exam-review-item " + (correct ? "is-correct" : "is-wrong")} key={question.id}><div className="review-title"><span>Q{index + 1}</span><strong>{question.question}</strong><b>{chosen === undefined ? "Not answered" : correct ? "Correct" : "Incorrect"}{marked.includes(question.id) ? " · Review" : ""}</b></div><p><strong>Your answer:</strong> {chosen === undefined ? "No answer" : question.options[chosen]}</p><p><strong>Correct answer:</strong> {question.options[question.answer]}</p><p>{question.explanation}</p><p className="exam-review-reference">Study reference: <a href="https://ncert.nic.in/textbook.php" target="_blank" rel="noreferrer">NCERT textbook catalogue</a> · <a href="https://epathshala.nic.in/" target="_blank" rel="noreferrer">ePathshala</a>. Check the matching class and subject chapter.</p>{!correct ? <div className="improve-tip"><strong>Revision focus:</strong> {question.improve}</div> : null}</article>; })}</div>
          <p className="result-auto-note" role="status">{autoAdvancePaused ? "Automatic progression paused. Your report will stay open." : "A fresh paper will be generated automatically in about 15 seconds."}</p>
          <div className="result-actions"><button className="button button-primary" type="button" onClick={() => { const nextSeed = seed + 1; setSeed(nextSeed); startExam(nextSeed); }}>Generate another paper</button>{!autoAdvancePaused ? <button className="button button-secondary" type="button" onClick={() => setAutoAdvancePaused(true)}>Keep this report</button> : null}<button className="button button-secondary" type="button" onClick={() => { setQuestions([]); setFinished(false); setStartedAt(null); setConfirmSubmit(false); setAutoAdvancePaused(false); }}>Change paper settings</button></div>
        </section>
      ) : null}

      <ExamQuestionSolver />
      <section className="exam-history-panel"><div><span className="eyebrow">YOUR SAVED PROGRESS</span><h3>Best score: {best}%</h3><p>Recent attempts are stored privately in this browser. No account is required.</p></div>{history.length ? <div className="exam-history-list">{history.slice(0, 5).map((item, index) => <div key={item.date + index}><strong>{item.className.startsWith("Classes ") ? item.className : "Class " + item.className} · {item.subject}</strong><span>{item.score}/{item.total} marks · {item.accuracy}% · {item.difficulty ?? "All levels"} · {formatClock(item.seconds)}</span></div>)}</div> : <p className="small-note">Your completed papers will appear here.</p>}</section>
      <div className="notice-box"><strong>About the question bank</strong><p>These are original practice questions written around school-level learning outcomes; they are not copied from an official board paper and are not endorsed by NCERT or CBSE. Use the official <a href="https://ncert.nic.in/textbook.php" target="_blank" rel="noreferrer">NCERT textbook portal</a> and <a href="https://epathshala.nic.in/" target="_blank" rel="noreferrer">ePathshala</a> to check your current chapter content. The question bank contains 12 original questions per subject and class band. All-level mixed papers can use 40 questions; difficulty presets build shorter, targeted sets; available paper size is shown before you start.</p></div>
    </div>
  );
}

export default ExamPracticePage;
