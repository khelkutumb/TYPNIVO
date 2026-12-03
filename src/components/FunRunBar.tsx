import { resetFunRun, useFunRun } from "../lib/fun-run";

export default function FunRunBar() {
  const run = useFunRun();
  return (
    <aside className="fun-run-bar" aria-label="TYPNIVO fun challenge progress">
      <div className="fun-run-copy">
        <span className="fun-run-kicker">THE INTERNET SIDE QUEST</span>
        <strong>Level {String(run.level).padStart(2, "0")} <span>·</span> {run.completed} {run.completed === 1 ? "challenge" : "challenges"} cleared</strong>
        <small>{run.level <= 3 ? "Warm-up chaos" : run.level <= 6 ? "Meme-level difficulty" : "Keyboard boss fight"}</small>
      </div>
      <div className="fun-run-meter" role="progressbar" aria-label="Challenge level" aria-valuemin={1} aria-valuemax={10} aria-valuenow={Math.min(10, run.level)}>
        <span style={{ width: (Math.min(10, run.level) * 10) + "%" }} />
      </div>
      <button type="button" className="fun-run-reset" onClick={resetFunRun}>Reset run</button>
    </aside>
  );
}
