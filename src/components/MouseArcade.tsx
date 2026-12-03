import { useEffect, useState } from "react";
import { completeFunTask } from "../lib/fun-run";

type Mode = "rush" | "precision" | "chaos";
type Difficulty = "easy" | "normal" | "hard" | "insane";
const settings: Record<Difficulty, { size: number; seconds: number; lives: number; moveMs: number }> = {
  easy: { size: 54, seconds: 45, lives: 5, moveMs: 1900 },
  normal: { size: 42, seconds: 35, lives: 4, moveMs: 1450 },
  hard: { size: 32, seconds: 30, lives: 3, moveMs: 1050 },
  insane: { size: 24, seconds: 25, lives: 2, moveMs: 700 }
};
const modes: { id: Mode; name: string; detail: string }[] = [
  { id: "rush", name: "Target Rush", detail: "Hit as many targets as possible before the clock runs out." },
  { id: "precision", name: "Pixel Precision", detail: "Smaller targets and limited misses. Aim for the centre." },
  { id: "chaos", name: "Good vs. Evil", detail: "Hit teal targets. Avoid amber decoys or lose a life." }
];
const randomPoint = () => ({ x: 8 + Math.random() * 82, y: 10 + Math.random() * 70 });

export default function MouseArcade() {
  const [mode, setMode] = useState<Mode>("rush");
  const [difficulty, setDifficulty] = useState<Difficulty>("normal");
  const [level, setLevel] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(randomPoint);
  const [targetKind, setTargetKind] = useState<"good" | "bad">("good");
  const [score, setScore] = useState(0);
  const [misses, setMisses] = useState(0);
  const [lives, setLives] = useState(4);
  const [seconds, setSeconds] = useState(35);
  const config = settings[difficulty];
  const targetCount = 10 + level * 5;
  const targetSize = mode === "precision" ? Math.max(16, config.size - 10) : config.size;
  const completed = !playing && (score >= targetCount || seconds === 0 || lives <= 0);
  const cleared = completed && score >= targetCount;

  useEffect(() => {
    if (!cleared) return;
    completeFunTask();
    const next = window.setTimeout(() => {
      const nextLevel = level < 10 ? level + 1 : 1;
      setLevel(nextLevel);
      start(nextLevel);
    }, 900);
    return () => window.clearTimeout(next);
  }, [cleared, level]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setSeconds((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [playing]);

  useEffect(() => {
    if (!playing) return;
    const mover = window.setInterval(() => {
      setPosition(randomPoint());
      setTargetKind(mode === "chaos" && Math.random() < 0.34 ? "bad" : "good");
    }, Math.max(360, config.moveMs - (level - 1) * 90));
    return () => window.clearInterval(mover);
  }, [playing, mode, config.moveMs, level]);

  useEffect(() => {
    if (playing && (seconds === 0 || lives <= 0 || score >= targetCount)) setPlaying(false);
  }, [playing, seconds, lives, score, targetCount]);

  function start(nextLevel = level) {
    setScore(0);
    setMisses(0);
    setLives(config.lives);
    setSeconds(Math.max(15, config.seconds - (nextLevel - 1) * 2));
    setPosition(randomPoint());
    setTargetKind("good");
    setPlaying(true);
  }

  function clickTarget() {
    if (!playing) return;
    if (targetKind === "bad") {
      setLives((value) => Math.max(0, value - 1));
      setMisses((value) => value + 1);
    } else {
      setScore((value) => value + 1);
    }
    setPosition(randomPoint());
    setTargetKind(mode === "chaos" && Math.random() < 0.34 ? "bad" : "good");
  }

  function miss() {
    if (!playing) return;
    setMisses((value) => value + 1);
    if (mode !== "rush") setLives((value) => Math.max(0, value - 1));
  }

  function advance() {
    if (cleared && level < 10) {
      const nextLevel = level + 1;
      setLevel(nextLevel);
      start(nextLevel);
    } else {
      start(level === 10 ? 1 : level);
      if (level === 10 && cleared) setLevel(1);
    }
  }

  return (
    <section className="mouse-arcade mouse-game-card">
      <div className="mouse-arcade-head">
        <div><span className="eyebrow">POINTER ARCADE · LEVELS 01 TO 10</span>
          <h2>Mouse control: arcade mode</h2>
          <p>Train speed, precision and decision-making. Works with a mouse, trackpad or touchscreen.</p>
        </div>
        <div className="mouse-score"><strong>{score}/{targetCount}</strong><span>hits</span></div>
      </div>
      <div className="arcade-controls">
        <label>GAME MODE<select value={mode} onChange={(event) => { setMode(event.target.value as Mode); setPlaying(false); }}>
          {modes.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select></label>
        <label>DIFFICULTY<select value={difficulty} onChange={(event) => { setDifficulty(event.target.value as Difficulty); setPlaying(false); }}>
          <option value="easy">Easy · relaxed</option><option value="normal">Normal · balanced</option>
          <option value="hard">Hard · fast</option><option value="insane">Insane · tiny + rapid</option>
        </select></label>
        <label>LEVEL<select value={level} onChange={(event) => { setLevel(Number(event.target.value)); setPlaying(false); }}>
          {Array.from({ length: 10 }, (_, index) => <option key={index + 1} value={index + 1}>Level {index + 1}</option>)}
        </select></label>
      </div>
      <p className="arcade-mode-detail">{modes.find((item) => item.id === mode)?.detail} Level {level} requires {targetCount} hits.</p>
      <div className={"mouse-arcade-board mode-" + mode} onClick={miss} role="group" aria-label="Mouse arcade game board">
        {playing ? <button type="button" className={"arcade-target" + (targetKind === "bad" ? " is-decoy" : "")}
          style={{ left: position.x + "%", top: position.y + "%", width: targetSize + "px", height: targetSize + "px" }}
          onClick={(event) => { event.stopPropagation(); clickTarget(); }}
          aria-label={targetKind === "bad" ? "Avoid this decoy" : "Hit target"} /> :
          <div className="arcade-board-message">
            <strong>{cleared ? (level === 10 ? "ALL LEVELS CLEARED!" : "LEVEL CLEARED!") : completed ? "ROUND OVER" : "READY PLAYER ONE?"}</strong>
            <span>{completed ? "Run it back, change difficulty or continue to the next level." : "Choose your mode, difficulty and level, then start."}</span>
          </div>}
        <div className="arcade-hud"><span>TIME {seconds}s</span><span>MISS {misses}</span><span>LIVES {"♥".repeat(Math.max(0, lives))}</span></div>
      </div>
      <div className="mouse-game-footer">
        <span>Best next move: {mode === "chaos" ? "watch the target colour before clicking" : mode === "precision" ? "slow down and aim for the centre" : "keep your pointer moving"}.</span>
        <div className="arcade-actions">
          <button className="button button-secondary" type="button" onClick={() => setLevel((value) => Math.max(1, value - 1))} disabled={level === 1}>Previous level</button>
          <button className="button button-primary" type="button" onClick={advance}>
            {playing ? "Restart round" : cleared ? "Next level loading…" : completed ? "Try again" : "Start game"}
          </button>
        </div>
      </div>
    </section>
  );
}
