import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { languageOptions } from "../lib/content";
import { HISTORY_KEY, BEST_KEY } from "../lib/site";
import { formatClock, formatMetric } from "../lib/typing";
import type { SavedSession } from "../types/site";
export default function RecentSessions() {
  const [sessions, setSessions] = useState<SavedSession[]>([]);
  const [records, setRecords] = useState({ totalTests: 0, highestWpm: 0, highestCpm: 0, bestAccuracy: 0 });
  useEffect(() => {
    try {
      const value = localStorage.getItem(HISTORY_KEY);
      const parsed: unknown = value ? JSON.parse(value) : [];
      if (Array.isArray(parsed)) setSessions(parsed.slice(0, 5) as SavedSession[]);
      const saved = localStorage.getItem(BEST_KEY);
      if (saved) setRecords({ totalTests: 0, highestWpm: 0, highestCpm: 0, bestAccuracy: 0, ...JSON.parse(saved) });
    } catch {
      setSessions([]);
    }
  }, []);

  function clearSessions(): void {
    try { localStorage.removeItem(HISTORY_KEY); } catch { /* Ignore restricted storage. */ }
    setSessions([]);
  }

  return (
    <section className="recent-sessions section-block" aria-labelledby="recent-sessions-title">
      <div className="section-heading">
        <div><p className="eyebrow">Your private progress dashboard</p><h2 id="recent-sessions-title">Your records, at a glance.</h2><p className="section-copy">Results stay on this device. Personal bests are kept separately from your recent-session list.</p></div>
        {sessions.length > 0 ? <button className="button button-secondary" type="button" onClick={clearSessions}>Clear recent list</button> : null}
      </div>
      <div className="record-grid">
        <div className="record-card"><span>HIGHEST SPEED</span><strong>{formatMetric(records.highestWpm)} <small>WPM</small></strong><p>Personal best</p></div>
        <div className="record-card"><span>BEST ACCURACY</span><strong>{formatMetric(records.bestAccuracy)}<small>%</small></strong><p>Personal best</p></div>
        <div className="record-card"><span>BEST CHARACTER RATE</span><strong>{Math.round(records.highestCpm)} <small>CPM</small></strong><p>Personal best</p></div>
        <div className="record-card"><span>TESTS COMPLETED</span><strong>{records.totalTests}</strong><p>Saved on this device</p></div>
      </div>
      {sessions.length > 0 ? (
        <div className="recent-session-list">
          <div className="recent-list-heading"><strong>Recent typing sessions</strong><span>Latest 5</span></div>
          {sessions.map((session, index) => (
            <div className="recent-session-row" key={session.date + session.route + index}>
              <div><strong>{session.route}</strong><span>{new Date(session.date).toLocaleDateString(undefined, { day: "numeric", month: "short" })} · {languageOptions.find((option) => option.code === session.language)?.name ?? session.language}</span></div>
              <div><strong>{formatMetric(session.wpm)} WPM</strong><span>{Math.round(session.cpm)} CPM</span></div>
              <div><strong>{formatMetric(session.accuracy)}%</strong><span>{session.errors} errors</span></div>
              <div><strong>{formatClock(session.durationSeconds)}</strong><span>Time used</span></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="recent-session-empty"><p>Your personal records will appear after your first completed typing test.</p><Link className="text-link" to="/typing-test">Start your first test →</Link></div>
      )}
    </section>
  );
}
