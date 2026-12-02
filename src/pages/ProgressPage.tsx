import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { languageOptions } from "../lib/content";
import { HISTORY_KEY, BEST_KEY, EXAM_HISTORY_KEY } from "../lib/site";
import { formatClock, formatMetric } from "../lib/typing";
import type { SavedSession, ExamAttempt } from "../types/site";
import PageIntro from "../components/PageIntro";
export default function MyProgressPage() {
  const [sessions, setSessions] = useState<SavedSession[]>([]);
  const [examAttempts, setExamAttempts] = useState<ExamAttempt[]>([]);
  const [records, setRecords] = useState({ totalTests: 0, highestWpm: 0, highestCpm: 0, bestAccuracy: 0 });
  const chartSessions = sessions.slice(0, 20).reverse();
  const maxWpm = Math.max(1, ...chartSessions.map((item) => item.wpm));
  const chartX = (index: number) => chartSessions.length <= 1 ? 350 : 32 + index * (636 / (chartSessions.length - 1));
  const wpmPoints = chartSessions.map((item, index) => chartX(index) + "," + (176 - item.wpm / maxWpm * 140)).join(" ");
  const accuracyPoints = chartSessions.map((item, index) => chartX(index) + "," + (176 - item.accuracy / 100 * 140)).join(" ");

  useEffect(() => {
    try {
      setSessions(JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]"));
      setExamAttempts(JSON.parse(localStorage.getItem(EXAM_HISTORY_KEY) || "[]"));
      const saved = localStorage.getItem(BEST_KEY);
      if (saved) setRecords({ totalTests: 0, highestWpm: 0, highestCpm: 0, bestAccuracy: 0, ...JSON.parse(saved) });
    } catch { /* Keep the page usable when browser storage is blocked. */ }
  }, []);
  function exportHistory(): void {
    const payload = {
      format: "typnivo-local-history",
      version: 1,
      exportedAt: new Date().toISOString(),
      typingSessions: sessions,
      examAttempts,
      personalRecords: records
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "typnivo-history-" + new Date().toISOString().slice(0, 10) + ".json";
    anchor.click();
    URL.revokeObjectURL(url);
  }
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
      <div className="progress-export-actions"><button className="button button-secondary" type="button" onClick={exportHistory}>Export history as JSON</button><span className="small-note">Create a local backup of your typing and exam history.</span></div>
      <section className="progress-chart-card" aria-labelledby="progress-chart-title">
        <div className="section-heading"><div><p className="eyebrow">Performance trend</p><h2 id="progress-chart-title">Your typing over time</h2><p className="section-copy">The chart shows your latest 20 saved sessions. Lines are normalised to make speed and accuracy trends easier to compare.</p></div></div>
        {chartSessions.length ? <><div className="progress-chart-legend"><span className="legend-wpm">WPM</span><span className="legend-accuracy">Accuracy</span></div><svg className="progress-chart" viewBox="0 0 700 220" role="img" aria-label="Line chart comparing typing speed and accuracy across recent saved sessions"><title>Recent typing performance</title><desc>Blue line shows WPM relative to the highest session in this chart. Amber line shows accuracy on a zero to one hundred percent scale.</desc><line x1="32" y1="36" x2="32" y2="176" className="chart-axis" /><line x1="32" y1="176" x2="668" y2="176" className="chart-axis" /><line x1="32" y1="106" x2="668" y2="106" className="chart-gridline" /><polyline points={wpmPoints} className="chart-line chart-line-wpm" /><polyline points={accuracyPoints} className="chart-line chart-line-accuracy" />{chartSessions.map((item, index) => <g key={item.date + index}><circle cx={chartX(index)} cy={176 - item.wpm / maxWpm * 140} r="3.5" className="chart-dot-wpm" /><circle cx={chartX(index)} cy={176 - item.accuracy / 100 * 140} r="3.5" className="chart-dot-accuracy" /></g>)}</svg><div className="chart-footnote"><span>Oldest session</span><span>Latest session</span></div></> : <p className="small-note">Complete a typing test to start building your performance chart.</p>}
      </section>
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
