import { useEffect, useState } from "react";
import { completeFunTask, getFunFontClass, getFunSentence, getFunWord, useFunRun } from "../lib/fun-run";
import { splitGraphemes } from "../engine/typing";

type Mode = "reverse" | "sudden" | "sentence";
type Difficulty = "easy" | "normal" | "hard" | "nightmare";
const prompts: Record<Mode, string[]> = {
  reverse: ["cat", "keyboard", "precision", "practice", "rhythm", "accuracy", "consistent", "concentration", "extraordinary", "responsibility"],
  sudden: ["zx", "jkl", "vbnm", "qazwsx", "p0oiu", "mnbvcxz", "asdfjkl;", "q1w2e3r4", "zxcvbnm,./", "QAZwsxEDC!"],
  sentence: [
    "Type with care.",
    "Accuracy comes before speed.",
    "Keep your hands relaxed.",
    "Small steps create strong habits.",
    "Read ahead while your fingers move.",
    "A steady rhythm improves control.",
    "Focus on the text, not the keyboard.",
    "Correct mistakes calmly and continue.",
    "Consistent practice builds lasting confidence.",
    "Precision under pressure is a skill you can train."
  ]
};
const modeNames: Record<Mode, string> = {
  reverse: "Mirror Typing",
  sudden: "Key Smash",
  sentence: "Sentence Sprint"
};
const limits: Record<Difficulty, number> = { easy: 18, normal: 12, hard: 8, nightmare: 5 };

export default function TypingGameModes() {
  const run=useFunRun();
  const [mode, setMode] = useState<Mode>("reverse");
  const [difficulty, setDifficulty] = useState<Difficulty>("normal");
  const [level, setLevel] = useState(1);
  const [index, setIndex] = useState(0);
  const [entry, setEntry] = useState("");
  const [score, setScore] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(12);
  const [feedback, setFeedback] = useState("");
  const targetSource = mode === "sentence" ? getFunSentence(run.level,index+level-1) : mode === "reverse" ? getFunWord(run.level,index+level-1).replaceAll(" ","") : prompts.sudden[(index + level - 1) % prompts.sudden.length];
  const target = mode === "reverse" ? targetSource.split("").reverse().join("") : targetSource;
  const cleared = feedback === "LEVEL CLEARED!";
  const targetCharacters = splitGraphemes(target);
  const entryCharacters = splitGraphemes(entry);
  useEffect(()=>{if(!cleared)return;completeFunTask();const timer=window.setTimeout(()=>{const nextLevel=level<10?level+1:1;setLevel(nextLevel);start(nextLevel);},900);return()=>window.clearTimeout(timer);},[cleared,level]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setTime((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [playing]);

  useEffect(() => {
    if (playing && time === 0) {
      setPlaying(false);
      setFeedback("Time's up. Try another run.");
    }
  }, [playing, time]);

  function start(nextLevel = level) {
    setIndex(0);
    setScore(0);
    setEntry("");
    setTime(Math.max(6, limits[difficulty] - (nextLevel - 1)));
    setFeedback("");
    setPlaying(true);
  }

  function submit() {
    if (entry.trim() === target) {
      const nextScore = score + 1;
      setScore(nextScore);
      setFeedback(nextScore >= level * 3 ? "LEVEL CLEARED!" : "Clean hit!");
      setIndex((value) => value + 1);
      setEntry("");
      if (nextScore >= level * 3) setPlaying(false);
    } else {
      setFeedback("Not quite. Check every character.");
    }
  }

  function advance() {
    if (cleared && level < 10) {
      const nextLevel = level + 1;
      setLevel(nextLevel);
      start(nextLevel);
    } else {
      const restartLevel = cleared && level === 10 ? 1 : level;
      setLevel(restartLevel);
      start(restartLevel);
    }
  }

  return (
    <section className="game-panel typing-chaos-panel">
      <div className="game-panel-heading"><div><p className="eyebrow">GAME 03 · CHAOS LAB</p>
        <h2>Typing chaos lab</h2>
        <p>Three unusual drills, four difficulty settings and ten increasingly challenging levels.</p>
      </div><div className="game-score"><strong>{score}/{level * 3}</strong><span>level score</span></div></div>
      <div className="arcade-controls">
        <label>GAME<select value={mode} onChange={(event) => { setMode(event.target.value as Mode); setPlaying(false); setIndex(0); setFeedback(""); }}>
          <option value="reverse">Mirror Typing</option><option value="sudden">Key Smash</option><option value="sentence">Sentence Sprint</option>
        </select></label>
        <label>DIFFICULTY<select value={difficulty} onChange={(event) => { setDifficulty(event.target.value as Difficulty); setPlaying(false); setFeedback(""); }}>
          <option value="easy">Easy</option><option value="normal">Normal</option><option value="hard">Hard</option><option value="nightmare">Nightmare</option>
        </select></label>
        <label>LEVEL<select value={level} onChange={(event) => { setLevel(Number(event.target.value)); setPlaying(false); setFeedback(""); setIndex(0); }}>
          {Array.from({ length: 10 }, (_, index) => <option key={index + 1} value={index + 1}>Level {index + 1}</option>)}
        </select></label>
      </div>
      <div className="chaos-prompt"><span>{modeNames[mode]} · {difficulty.toUpperCase()} · {time}s</span>
        <strong className={getFunFontClass(run.level)}>{playing ? targetCharacters.map((character,index)=>{const typed=index<entryCharacters.length;const correct=typed&&entryCharacters[index]===character;const className=!typed?(index===entryCharacters.length?"target-current":""):correct?"target-correct":"target-incorrect";return <span className={className} key={index}>{character}</span>;}) : "Press start to reveal your challenge"}</strong></div>
      {playing ? <div className="game-entry"><label className="field">
        <span>{mode === "reverse" ? "Type the word backwards" : mode === "sudden" ? "Copy the key sequence" : "Copy the sentence exactly"}</span>
        <input autoFocus value={entry} onChange={(event) => setEntry(splitGraphemes(event.target.value).slice(0,targetCharacters.length).join(""))}
          onKeyDown={(event) => { if (event.key === "Enter") submit(); }} placeholder="Your answer…" />
      </label><button className="button button-primary" type="button" onClick={submit}>Check</button></div> :
        <div className="game-result-row"><p>{feedback || "Complete three prompts to clear a level."}</p>
          <button className="button button-primary" type="button" onClick={advance}>
            {cleared && level < 10 ? "Next level" : cleared ? "Restart campaign" : "Start challenge"}
          </button>
        </div>}
      <p className="form-status" role="status">{feedback}</p>
    </section>
  );
}
