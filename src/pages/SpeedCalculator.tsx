import { useState } from "react";
import { formatMetric } from "../lib/typing";

export function SpeedCalculator() {
  const [characters, setCharacters] = useState("1200");
  const [minutes, setMinutes] = useState("5");
  const [errors, setErrors] = useState("12");
  const characterCount = Math.max(0, Number(characters) || 0);
  const errorCount = Math.max(0, Math.min(characterCount, Number(errors) || 0));
  const time = Math.max(0, Number(minutes) || 0);
  const correct = Math.max(0, characterCount - errorCount);
  const wpm = time > 0 ? correct / 5 / time : 0;
  const cpm = time > 0 ? correct / time : 0;
  const accuracy = characterCount > 0 ? correct / characterCount * 100 : 0;
  return (
    <div className="calculator-layout">
      <div className="calculator-form">
        <label className="field"><span>Total characters typed</span><input type="number" min="0" inputMode="numeric" value={characters} onChange={(event) => setCharacters(event.target.value)} /></label>
        <label className="field"><span>Time taken (minutes)</span><input type="number" min="0" step="0.1" inputMode="decimal" value={minutes} onChange={(event) => setMinutes(event.target.value)} /></label>
        <label className="field"><span>Incorrect characters (optional)</span><input type="number" min="0" inputMode="numeric" value={errors} onChange={(event) => setErrors(event.target.value)} /></label>
        <p className="small-note">This calculator uses five characters, including spaces, as one standard word for WPM estimation.</p>
      </div>
      <div className="calculator-results">
        <p className="eyebrow">Your calculated speed</p>
        <div className="calculator-main"><strong>{time > 0 ? formatMetric(wpm) : "Not set"}</strong><span>WPM</span></div>
        <div className="result-detail-grid">
          <div><span>Characters per minute</span><strong>{time > 0 ? Math.round(cpm) : "Not set"}</strong></div>
          <div><span>Accuracy</span><strong>{characterCount > 0 ? formatMetric(accuracy) + "%" : "Not set"}</strong></div>
          <div><span>Correct characters</span><strong>{correct}</strong></div>
          <div><span>Estimated errors</span><strong>{errorCount}</strong></div>
        </div>
        {time <= 0 ? <p className="validation-note">Enter a time greater than zero to calculate your speed.</p> : null}
      </div>
    </div>
  );
}

export default SpeedCalculator;
