import { useEffect, useMemo, useState, type ChangeEvent, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro";
import { fallingWords } from "../data/games";
import { HISTORY_KEY } from "../lib/site";
import type { SavedSession } from "../types/site";

type GamePhase = "ready" | "running" | "finished";

export default function GamesPage() {
  const [phase, setPhase] = useState<GamePhase>("ready");
  const [remaining, setRemaining] = useState(45);
  const [wordIndex, setWordIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [score, setScore] = useState(0);
  const [misses, setMisses] = useState(0);
  const [drillKeys, setDrillKeys] = useState<Array<[string, number]>>([]);
  const [drillIndex, setDrillIndex] = useState(0);
  const [drillValue, setDrillValue] = useState("");
  const [drillCompleted, setDrillCompleted] = useState(0);

  useEffect(() => {
    try {
      const sessions: SavedSession[] = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      const totals = new Map<string, number>();
      for (const session of sessions) {
        for (const [character, count] of Object.entries(session.mistakeKeys || {})) {
          if (character.trim()) totals.set(character, (totals.get(character) || 0) + count);
        }
      }
      setDrillKeys(Array.from(totals.entries()).sort((a, b) => b[1] - a[1]).slice(0, 8));
    } catch {
      setDrillKeys([]);
    }
  }, []);

  useEffect(() => {
    if (phase !== "running") return;
    const timer = window.setInterval(() => {
      setRemaining((current) => {
        if (current <= 1) {
          window.clearInterval(timer);
          setPhase("finished");
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== "running") return;
    const wordTimeout = window.setTimeout(() => {
      setMisses((current) => current + 1);
      setWordIndex((current) => current + 1);
      setTyped("");
    }, 2400);
    return () => window.clearTimeout(wordTimeout);
  }, [phase, wordIndex]);

  const currentWord = fallingWords[wordIndex % fallingWords.length];
  const currentDrillKey = drillKeys.length ? drillKeys[drillIndex % drillKeys.length][0] : "";
  const drillTarget = useMemo(() => currentDrillKey.repeat(5), [currentDrillKey]);

  function startGame() {
    setRemaining(45);
    setWordIndex(0);
    setTyped("");
    setScore(0);
    setMisses(0);
    setPhase("running");
  }

  function handleWordChange(event: ChangeEvent<HTMLInputElement>) {
    const value = event.target.value;
    if (value.trim().toLocaleLowerCase() === currentWord.toLocaleLowerCase()) {
      setScore((current) => current + 1);
      setWordIndex((current) => current + 1);
      setTyped("");
      return;
    }
    setTyped(value);
  }

  function handleWordKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter" && typed.trim()) {
      setMisses((current) => current + 1);
      setTyped("");
    }
  }

  function handleDrillChange(event: ChangeEvent<HTMLInputElement>) {
    const value = event.target.value;
    setDrillValue(value);
    if (drillTarget && value === drillTarget) {
      setDrillCompleted((current) => current + 1);
      setDrillIndex((current) => current + 1);
      setDrillValue("");
    }
  }

  return (
    <main className="page-shell">
      <PageIntro eyebrow="Skill-building games" title="Play with purpose." description="Short typing games can make repetition more engaging. These activities focus on speed control and the characters your own test history says need more practice." />
      <div className="game-grid">
        <section className="game-card" aria-labelledby="falling-words-title">
          <div className="game-card-heading"><span className="game-kicker">01 · SPEED AND ACCURACY</span><span className="game-time">{phase === "running" ? remaining + "s left" : "45-second round"}</span></div>
          <h2 id="falling-words-title">Falling words</h2>
          <p>Type each word before the next one takes its place. Enter submits a miss; correct words count automatically.</p>
          <div className="falling-word-stage" aria-live="polite">
            {phase === "running" ? <span className="falling-word" key={wordIndex}>{currentWord}</span> : <span className="falling-word-placeholder">{phase === "finished" ? "Round complete" : "Ready when you are"}</span>}
          </div>
          {phase === "running" ? <div className="game-input-row"><input aria-label="Type the falling word" autoComplete="off" value={typed} onChange={handleWordChange} onKeyDown={handleWordKeyDown} autoFocus /><span>{score} correct</span></div> : null}
          <div className="game-score-row"><div><strong>{score}</strong><span>Correct words</span></div><div><strong>{misses}</strong><span>Misses</span></div><div><strong>{remaining}</strong><span>Seconds</span></div></div>
          {phase === "finished" ? <p className="game-result" role="status">You typed {score} words correctly with {misses} submitted misses.</p> : null}
          <button className="button button-primary" type="button" onClick={startGame}>{phase === "ready" ? "Start game" : phase === "running" ? "Restart game" : "Play again"}</button>
        </section>
        <section className="game-card" aria-labelledby="error-drill-title">
          <div className="game-card-heading"><span className="game-kicker">02 · PERSONAL ACCURACY</span><span className="game-time">{drillKeys.length ? drillKeys.length + " focus keys" : "Build your history"}</span></div>
          <h2 id="error-drill-title">Your error drill</h2>
          <p>Practise characters that you missed most often in saved typing sessions. The drill uses local history on this device only.</p>
          {drillKeys.length ? <>
            <div className="mistake-key-list">{drillKeys.map(([character, count]) => <span key={character}><strong>{character === " " ? "Space" : character}</strong><small>{count} misses</small></span>)}</div>
            <div className="drill-target" aria-live="polite"><span>TYPE THIS FIVE TIMES</span><strong>{drillTarget}</strong></div>
            <label className="field"><span>Repeat the highlighted character</span><input value={drillValue} onChange={handleDrillChange} aria-label="Type the highlighted character five times" autoComplete="off" /></label>
            <p className="small-note">{drillCompleted} character patterns completed.</p>
          </> : <div className="game-empty-state"><p>No per-character mistakes have been saved yet. Complete a typing test and your future error patterns will appear here.</p><Link className="text-link" to="/typing-test">Take a typing test →</Link></div>}
        </section>
      </div>
      <p className="game-footnote">These games run locally in your browser. They do not submit scores to a leaderboard.</p>
    </main>
  );
}
