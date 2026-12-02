import { useEffect, useRef, useState } from "react";
import { examSubjects, gradeBands, getQuestionsForExam, type ExamQuestion, type ExamSelection, type GradeBand } from "../lib/exam";
import { formatClock } from "../lib/typing";
import { EXAM_HISTORY_KEY } from "../app/shared";
import ExamQuestionSolver from "../components/ExamQuestionSolver";

type ExamAttempt = { date: string; className: string; subject: ExamSelection; score: number; total: number; accuracy: number; seconds: number };

export function ExamPracticePage() {
  const [className, setClassName] = useState("8");
  const [subject, setSubject] = useState<ExamSelection>("Mixed mock");
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 1000));
  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [active, setActive] = useState(0);
  const [remaining, setRemaining] = useState(480);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [history, setHistory] = useState<ExamAttempt[]>([]);
  const [best, setBest] = useState(0);
  const attemptSavedRef = useRef(false);

  const band: GradeBand = Number(className) <= 8 ? "6-8" : Number(className) <= 10 ? "9-10" : "11-12";
  const correctCount = questions.filter((question) => answers[question.id] === question.answer).length;
  const answeredCount = questions.filter((question) => answers[question.id] !== undefined).length;
  const wrongCount = answeredCount - correctCount;
  const scorePercent = questions.length ? Math.round(correctCount / questions.length * 100) : 0;
  const totalDuration = questions.length * 90;
  const elapsed = startedAt === null ? 0 : Math.max(0, totalDuration - remaining);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(EXAM_HISTORY_KEY);
      const parsed: ExamAttempt[] = saved ? JSON.parse(saved) : [];
      setHistory(parsed.slice(0, 5));
      setBest(parsed.reduce((highest, attempt) => Math.max(highest, attempt.accuracy), 0));
    } catch { setHistory([]); }
  }, []);

  useEffect(() => {
    if (startedAt === null || finished) return;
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
  }, [startedAt, finished]);

  function startExam(nextSeed = seed): void {
    const next = getQuestionsForExam(band, subject, nextSeed);
    attemptSavedRef.current = false;
    setQuestions(next);
    setAnswers({});
    setActive(0);
    setRemaining(next.length * 90);
    setStartedAt(Date.now());
    setFinished(false);
  }

  function finishExam(): void {
    if (finished || questions.length === 0) return;
    setFinished(true);
  }

  useEffect(() => {
    if (!finished || attemptSavedRef.current || questions.length === 0) return;
    attemptSavedRef.current = true;
    const attempt: ExamAttempt = { date: new Date().toISOString(), className, subject, score: correctCount, total: questions.length, accuracy: scorePercent, seconds: Math.max(0, questions.length * 90 - remaining) };
    try {
      const old: ExamAttempt[] = JSON.parse(localStorage.getItem(EXAM_HISTORY_KEY) || "[]");
      const next = [attempt, ...old].slice(0, 100);
      localStorage.setItem(EXAM_HISTORY_KEY, JSON.stringify(next));
      setHistory(next.slice(0, 5));
      setBest(Math.max(best, scorePercent));
    } catch { /* Results remain visible even if storage is unavailable. */ }
  }, [finished, questions.length]);

  const activeQuestion = questions[active];
  const savedTime = finished ? Math.max(0, elapsed) : elapsed;

  return (
    <div className="exam-practice">
      <section className="exam-setup">
        <div className="exam-setup-copy"><span className="eyebrow">CLASS-WISE PRACTICE</span><h2>Study smart. Check what you know.</h2><p>Select your class and subject. Answer the questions, submit your test and get a marked review with explanations and revision tips.</p><div className="exam-facts"><span>✓ 20-question mixed mock or 4-question subject set</span><span>✓ 90 seconds per question</span><span>✓ 1 mark each · no negative marking</span><span>✓ Saved on this device</span></div></div>
        <div className="exam-setup-form">
          <label className="field"><span>Select class</span><select value={className} onChange={(event) => setClassName(event.target.value)}>{Array.from({length:7},(_,i)=>String(i+6)).map((grade)=><option value={grade} key={grade}>Class {grade}</option>)}</select></label>
          <label className="field"><span>Select subject</span><select value={subject} onChange={(event) => setSubject(event.target.value as ExamSelection)}>{examSubjects.map((item)=><option key={item}>{item}</option>)}</select></label>
          <div className="exam-selected-level"><span>QUESTION LEVEL</span><strong>{gradeBands.find((item)=>item.value===band)?.label}</strong><small>Questions are selected from this class band.</small></div>
          <button className="button button-primary exam-start-button" type="button" onClick={()=>startExam()}>{questions.length && !finished ? "Restart practice set" : "Start practice test"} <span aria-hidden="true">→</span></button>
        </div>
      </section>

      {questions.length > 0 && !finished ? (
        <section className="exam-question-panel" aria-live="polite">
          <div className="exam-session-top"><div><span className="eyebrow">YOUR TEST</span><strong>{subject} · Class {className}</strong></div><div className="exam-countdown"><span>TIME LEFT</span><strong>{formatClock(remaining)}</strong></div></div>
          <div className="exam-progress"><span style={{width: ((active+1)/questions.length*100)+"%"}} /></div>
          <div className="exam-question-meta"><span>QUESTION {active+1} OF {questions.length}</span><span>{answeredCount} answered</span></div>
          <div className="exam-question-nav" aria-label="Jump to a question">{questions.map((question,index)=><button type="button" key={question.id} className={(index===active?"is-current ":"")+(answers[question.id]!==undefined?"is-answered":"")} aria-label={"Go to question "+(index+1)} aria-current={index===active?"step":undefined} onClick={()=>setActive(index)}>{index+1}</button>)}</div>
          {activeQuestion ? <div className="exam-question"><h3>{activeQuestion.question}</h3><div className="exam-options" role="group" aria-label="Answer options">
            {activeQuestion.options.map((option,index)=><button type="button" key={option} className={"exam-option"+(answers[activeQuestion.id]===index?" is-selected":"")} aria-pressed={answers[activeQuestion.id]===index} onClick={()=>setAnswers((current)=>({...current,[activeQuestion.id]:index}))}><span className="option-letter">{String.fromCharCode(65+index)}</span><span>{option}</span></button>)}
          </div></div> : null}
          <div className="exam-question-actions"><button className="button button-secondary" type="button" disabled={active===0} onClick={()=>setActive((value)=>Math.max(0,value-1))}>Previous</button><span>{answeredCount} / {questions.length} answered</span>{active<questions.length-1?<button className="button button-primary" type="button" onClick={()=>setActive((value)=>Math.min(questions.length-1,value+1))}>Next question →</button>:<button className="button button-primary" type="button" onClick={finishExam}>Submit answers</button>}</div>
          {active===questions.length-1 && answeredCount<questions.length ? <p className="exam-unanswered-note">You still have unanswered questions. You can submit now or go back and complete them.</p> : null}
        </section>
      ) : null}

      {finished ? (
        <section className="exam-results" aria-live="polite">
          <div className="exam-result-heading"><div><span className="eyebrow">TEST FINISHED</span><h2>Your result</h2><p>Class {className} · {subject}</p></div><div className="exam-score-circle"><strong>{correctCount}/{questions.length}</strong><span>{scorePercent}%</span></div></div>
          <div className="exam-result-stats"><div><span>MARKS</span><strong>{correctCount} / {questions.length}</strong></div><div><span>CORRECT</span><strong>{correctCount}</strong></div><div><span>WRONG</span><strong>{wrongCount}</strong></div><div><span>NOT ANSWERED</span><strong>{questions.length-answeredCount}</strong></div><div><span>TIME TAKEN</span><strong>{formatClock(savedTime)}</strong></div></div>
          <div className="exam-feedback"><strong>{scorePercent===100?"Excellent work.":scorePercent>=75?"Good progress.":"Keep practising — you can improve this."}</strong><p>{scorePercent>=75?"Review the explanations to strengthen what you already know.":"Start with the improvement tips below, then try another set to measure your progress."}</p></div>
          <div className="exam-review"><h3>Answer review & what to improve</h3>{questions.map((question,index)=>{const chosen=answers[question.id];const correct=chosen===question.answer;return <article className={"exam-review-item "+(correct?"is-correct":"is-wrong")} key={question.id}><div className="review-title"><span>Q{index+1}</span><strong>{question.question}</strong><b>{chosen===undefined?"Not answered":correct?"Correct":"Incorrect"}</b></div><p><strong>Your answer:</strong> {chosen===undefined?"No answer":question.options[chosen]}</p><p><strong>Correct answer:</strong> {question.options[question.answer]}</p><p>{question.explanation}</p>{!correct?<div className="improve-tip"><strong>Revise this:</strong> {question.improve}</div>:null}</article>;})}</div>
          <div className="result-actions"><button className="button button-primary" type="button" onClick={()=>{const nextSeed=seed+1;setSeed(nextSeed);startExam(nextSeed);}}>Try another set</button><button className="button button-secondary" type="button" onClick={()=>{setQuestions([]);setFinished(false);setStartedAt(null);}}>Change class or subject</button></div>
        </section>
      ) : null}

      <ExamQuestionSolver />
      <section className="exam-history-panel"><div><span className="eyebrow">YOUR SAVED PROGRESS</span><h3>Best score: {best}%</h3><p>Practice attempts are stored in this browser only. No account is required.</p></div>{history.length?<div className="exam-history-list">{history.slice(0,3).map((item,index)=><div key={item.date+index}><strong>Class {item.className} · {item.subject}</strong><span>{item.score}/{item.total} marks · {item.accuracy}% · {formatClock(item.seconds)}</span></div>)}</div>:<p className="small-note">Your completed exam attempts will appear here.</p>}</section>
      <div className="notice-box"><strong>Practice material, not an official paper</strong><p>These are original sample questions for independent learning. Syllabuses and chapter coverage vary by board and school; use your textbook and teacher's guidance as the source of truth.</p></div>
    </div>
  );
}

export default ExamPracticePage;
