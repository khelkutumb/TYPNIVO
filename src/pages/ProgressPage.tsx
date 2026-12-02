import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { languageOptions } from "../lib/content";
import { HISTORY_KEY, BEST_KEY, EXAM_HISTORY_KEY } from "../lib/site";
import { formatClock, formatMetric } from "../lib/typing";
import type { SavedSession, ExamAttempt } from "../types/site";
export default function MyProgressPage() {
  const [sessions, setSessions] = useState<SavedSession[]>([]);
  const [examAttempts, setExamAttempts] = useState<ExamAttempt[]>([]);
  const [records, setRecords] = useState({ totalTests: 0, highestWpm: 0, highestCpm: 0, bestAccuracy: 0 });
  useEffect(() => {
    try {
      setSessions(JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]"));
      setExamAttempts(JSON.parse(localStorage.getItem(EXAM_HISTORY_KEY) || "[]"));
      const saved = localStorage.getItem(BEST_KEY);
      if (saved) setRecords({ totalTests: 0, highestWpm: 0, highestCpm: 0, bestAccuracy: 0, ...JSON.parse(saved) });
    } catch { /* Keep the page usable when browser storage is blocked. */ }
  }, []);
  function clearAll(): void {
    if (!window.confirm("Clear all saved Typnivo results and personal records from this browser?")) return;
    for (const key of [HISTORY_KEY, BEST_KEY, EXAM_HISTORY_KEY]) localStorage.removeItem(key);
    setSessions([]);
    setExamAttempts([]);
    setRecords({ totalTests: 0, highestWpm: 0, highestCpm: 0, bestAccuracy: 0 });
  }
  return (
    <>
      <PageIntro eyebrow="Your private dashboard" title="My progress" description="Review your typing personal bests, recent tests and school exam attempts. Your results are stored in this browser, not in a cloud account." />
      <div className="record-grid progress-record-grid">
        <div className="record-card"><span>HIGHEST TYPING SPEED</span><strong>{formatMetric(records.highestWpm)} <small>WPM</small></strong><p>Personal best</p></div>
        <div className="record-card"><span>BEST ACCURACY</span><strong>{formatMetric(records.bestAccuracy)}<small>%</small></strong><p>Personal best</p></div>
        <div className="record-card"><span>BEST CHARACTER RATE</span><strong>{Math.round(records.highestCpm)} <small>CPM</small></strong><p>Personal best</p></div>
        <div className="record-card"><span>TYPING TESTS</span><strong>{records.totalTests}</strong><p>Completed attempts</p></div>
      </div>
      <section className="progress-history">
        <div className="section-heading"><div><p className="eyebrow">Typing performance</p><h2>Saved typing sessions</h2><p className="section-copy">Showing up to 250 recent completed sessions. Your personal-best totals remain saved separately.</p></div><span className="progress-count">{sessions.length} saved</span></div>
        {sessions.length ? <div className="progress-table">{sessions.map((item,index)=><div className="progress-row" key={item.date+index}><div><strong>{item.route}</strong><span>{new Date(item.date).toLocaleString()} · {languageOptions.find((option)=>option.code===item.language)?.name || item.language}</span></div><b>{formatMetric(item.wpm)} WPM</b><b>{Math.round(item.cpm)} CPM</b><b>{formatMetric(item.accuracy)}%</b><span>{item.errors} errors</span></div>)}</div>:<div className="recent-session-empty"><p>No typing tests saved yet.</p><Link className="text-link" to="/typing-test">Start a typing test →</Link></div>}
      </section>
      <section className="progress-history">
        <div className="section-heading"><div><p className="eyebrow">School practice</p><h2>Exam attempts</h2><p className="section-copy">Each completed quiz saves its marks, accuracy and time taken.</p></div><span className="progress-count">{examAttempts.length} saved</span></div>
        {examAttempts.length ? <div className="progress-table">{examAttempts.map((item,index)=><div className="progress-row exam-progress-row" key={item.date+index}><div><strong>Class {item.className} · {item.subject}</strong><span>{new Date(item.date).toLocaleString()}</span></div><b>{item.score}/{item.total} marks</b><b>{item.accuracy}%</b><b>{formatClock(item.seconds)}</b><span>Time taken</span></div>)}</div>:<div className="recent-session-empty"><p>No exam attempts saved yet.</p><Link className="text-link" to="/exam-practice">Start class-wise practice →</Link></div>}
      </section>
      <div className="progress-actions"><p>Clear saved records from this browser if you no longer want to keep them.</p><button className="button button-secondary" type="button" onClick={clearAll}>Clear all saved records</button></div>
    </>
  );
}
