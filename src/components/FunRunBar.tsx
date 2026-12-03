import { useEffect, useState, type FormEvent } from "react";

type WeeklyEntry = { name: string; tagline?: string; wpm: number; accuracy: number; date: string };
type WeeklyBoard = { week: string; entries: WeeklyEntry[] };
const BOARD_KEY = "typnivo-weekly-typist-v1";
const EVENT_NAME = "typnivo:weekly-record";
function weekStamp(date = new Date()): string {
  const value = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const day = value.getUTCDay() || 7;
  value.setUTCDate(value.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(value.getUTCFullYear(), 0, 1));
  const week = Math.ceil((((value.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
  return value.getUTCFullYear() + "-W" + String(week).padStart(2, "0");
}
function readBoard(): WeeklyBoard {
  const week = weekStamp();
  try {
    const saved = JSON.parse(localStorage.getItem(BOARD_KEY) || "null") as WeeklyBoard | null;
    return saved?.week === week && Array.isArray(saved.entries) ? saved : { week, entries: [] };
  } catch { return { week, entries: [] }; }
}
export default function FunRunBar() {
  const [board, setBoard] = useState<WeeklyBoard>(readBoard);
  const [pending, setPending] = useState<{ wpm: number; accuracy: number } | null>(null);
  const [name, setName] = useState("");
  const [tagline, setTagline] = useState("");
  const [savedMessage, setSavedMessage] = useState("");

  useEffect(() => {
    const onRecord = (event: Event) => {
      const detail = (event as CustomEvent<{ wpm: number; accuracy: number }>).detail;
      if (!detail || !Number.isFinite(detail.wpm) || detail.wpm <= 0) return;
      const current = readBoard();
      const best = current.entries[0];
      if (!best || detail.wpm > best.wpm) {
        setPending({ wpm: Math.round(detail.wpm * 10) / 10, accuracy: Math.round(detail.accuracy * 10) / 10 });
        setName("");
        setTagline("");
        setSavedMessage("");
      }
    };
    window.addEventListener(EVENT_NAME, onRecord);
    return () => window.removeEventListener(EVENT_NAME, onRecord);
  }, []);

  useEffect(() => {
    const refresh = () => setBoard(readBoard());
    window.addEventListener("storage", refresh);
    const timer = window.setInterval(refresh, 60000);
    return () => { window.removeEventListener("storage", refresh); window.clearInterval(timer); };
  }, []);

  function saveName(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!pending || !name.trim()) return;
    const current = readBoard();
    const entry: WeeklyEntry = { name: name.trim().slice(0, 24), tagline: tagline.trim().slice(0, 32), wpm: pending.wpm, accuracy: pending.accuracy, date: new Date().toISOString() };
    const next = { week: current.week, entries: [...current.entries, entry].sort((a, b) => b.wpm - a.wpm || b.accuracy - a.accuracy).slice(0, 5) };
    try { localStorage.setItem(BOARD_KEY, JSON.stringify(next)); } catch { /* Keep the board visible for this session. */ }
    setBoard(next);
    setPending(null);
    setSavedMessage("Your name is on this week's board.");
  }

  return (
    <>
      <aside className="fun-run-bar weekly-typist-bar" aria-label="Best typist of the week leaderboard">
        <div className="weekly-typist-header">
          <div className="weekly-typist-copy">
            <span className="fun-run-kicker">THIS WEEK ON TYPNIVO</span>
            <strong>Best Typist of the Week</strong>
            <small>Weekly rankings · Minimum 95% accuracy on a 30-second test</small>
          </div>
          <span className="weekly-typist-reset">RESETS EVERY MONDAY</span>
        </div>
        <div className="weekly-typist-board" aria-live="polite">
          {board.entries.length ? board.entries.slice(0, 5).map((entry, index) => (
            <div className={index === 0 ? "weekly-typist-row is-leader" : "weekly-typist-row"} key={entry.date + entry.name}>
              <span className="weekly-typist-rank">#{index + 1}</span>
              <span className="weekly-typist-person">
                <strong>{entry.name}</strong>
                <small>{entry.tagline || (index === 0 ? "Weekly pace-setter" : "Weekly competitor")}</small>
              </span>
              <span className="weekly-typist-score"><strong>{entry.wpm.toFixed(1)}</strong><small>WPM</small></span>
              <span className="weekly-typist-accuracy">{entry.accuracy.toFixed(1)}% accuracy</span>
            </div>
          )) : <div className="weekly-typist-empty">No scores yet. Complete a 30-second typing test with at least 95% accuracy to claim the top spot.</div>}
        </div>
      </aside>
      {savedMessage ? <p className="weekly-typist-saved" role="status">{savedMessage}</p> : null}
      {pending ? (
        <div className="weekly-typist-modal-backdrop" role="presentation">
          <section className="weekly-typist-modal" role="dialog" aria-modal="true" aria-labelledby="weekly-typist-title">
            <span className="fun-run-kicker">NEW WEEKLY RECORD</span>
            <h2 id="weekly-typist-title">You’re this week’s pace-setter.</h2>
            <div className="weekly-typist-result"><strong>{pending.wpm.toFixed(1)}</strong><span>WPM</span><b>{pending.accuracy.toFixed(1)}% accuracy</b></div>
            <p>Add a name to appear on the Best Typist of the Week board.</p>
            <form onSubmit={saveName}>
              <label className="field"><span>Your display name</span><input autoFocus maxLength={24} required value={name} onChange={event => setName(event.target.value)} placeholder="e.g. Keyboard Ninja" /></label>
              <label className="field"><span>Optional title</span><input maxLength={32} value={tagline} onChange={event => setTagline(event.target.value)} placeholder="e.g. The silent speedster" /></label>
              <button className="button button-primary" type="submit">Add me to the weekly board</button>
              <button className="weekly-typist-skip" type="button" onClick={() => setPending(null)}>Not now</button>
            </form>
            <small>Weekly scores are saved in this browser on this device.</small>
          </section>
        </div>
      ) : null}
    </>
  );
}
