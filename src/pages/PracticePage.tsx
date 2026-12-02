import { useEffect, useMemo, useRef, useState, type ChangeEvent, type CompositionEvent } from "react";
import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro";
import { getPracticeText, languageOptions, type Difficulty, type Language, type TextKind } from "../lib/content";
import { calculateTypingMetrics, formatMetric, splitGraphemes } from "../lib/typing";
import { defaultCustomText } from "../lib/site";

export default function PracticePage() {
  const [language, setLanguage] = useState<Language>("en");
  const [languageQuery, setLanguageQuery] = useState("");
  const matchingLanguages = languageOptions.filter((item) => `${item.name} ${item.group} ${item.code} ${"aliases" in item ? item.aliases : ""}`.toLocaleLowerCase().includes(languageQuery.trim().toLocaleLowerCase()));
  const filteredLanguages = matchingLanguages.some((item) => item.code === language) ? matchingLanguages : [languageOptions.find((item) => item.code === language)!, ...matchingLanguages];
  const [difficulty, setDifficulty] = useState<Difficulty>("beginner");
  const [kind, setKind] = useState<TextKind>("paragraph");
  const [customText, setCustomText] = useState(defaultCustomText);
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 10000));
  const [value, setValue] = useState("");
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsedMs, setElapsedMs] = useState(0);
  const composing = useRef(false);

  const target = useMemo(
    () => kind === "custom" ? customText.trim() || defaultCustomText : getPracticeText(language, difficulty, kind, seed),
    [language, difficulty, kind, customText, seed]
  );
  const targetUnits = useMemo(() => splitGraphemes(target), [target]);
  const typedUnits = useMemo(() => splitGraphemes(value), [value]);
  const complete = targetUnits.length > 0 && typedUnits.length >= targetUnits.length;
  const metrics = useMemo(() => calculateTypingMetrics(target, value, elapsedMs), [target, value, elapsedMs]);

  useEffect(() => {
    setValue("");
    setStartedAt(null);
    setElapsedMs(0);
  }, [target]);

  useEffect(() => {
    if (startedAt === null || complete) return;
    const timer = window.setInterval(() => setElapsedMs(Date.now() - startedAt), 150);
    return () => window.clearInterval(timer);
  }, [startedAt, complete]);

  function reset(nextPassage = false) {
    setValue("");
    setStartedAt(null);
    setElapsedMs(0);
    if (nextPassage) setSeed((current) => current + 1);
  }

  function applyInput(raw: string) {
    const next = splitGraphemes(raw).slice(0, targetUnits.length).join("");
    let start = startedAt;
    if (start === null && next.length > 0) {
      start = Date.now();
      setStartedAt(start);
    }
    setValue(next);
    if (next.length > 0 && splitGraphemes(next).length >= targetUnits.length && start !== null) {
      setElapsedMs(Date.now() - start);
    }
  }

  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    if (composing.current || (event.nativeEvent as InputEvent).isComposing) return;
    applyInput(event.currentTarget.value);
  }

  function handleCompositionEnd(event: CompositionEvent<HTMLTextAreaElement>) {
    composing.current = false;
    applyInput(event.currentTarget.value);
  }

  return (
    <main className="page-shell">
      <PageIntro eyebrow="Untimed practice" title="Practise without a countdown." description="Choose a language and exercise, then focus on clean, comfortable typing. There is no countdown and no pressure to finish within a set time." />
      <section className="practice-panel">
        <div className="practice-controls">
          <div className="field"><span>Language</span><input aria-label="Search languages" type="search" value={languageQuery} onChange={(event) => setLanguageQuery(event.target.value)} placeholder="Search languages…" /><select aria-label="Choose language" value={language} onChange={(event) => { setLanguage(event.target.value as Language); reset(); }}>{filteredLanguages.map((item) => <option key={item.code} value={item.code}>{item.name} · {item.group}</option>)}</select><small aria-live="polite">{matchingLanguages.length} matching languages</small></div>
          <label className="field"><span>Exercise</span><select value={kind} onChange={(event) => { setKind(event.target.value as TextKind); reset(); }}><option value="paragraph">Paragraph</option><option value="sentence">Sentences</option><option value="words">Common words</option><option value="numbers">Numbers</option><option value="punctuation">Punctuation</option><option value="custom">Custom text</option>{language === "en" ? <><option value="trivia">Trivia</option><option value="internet">Internet culture</option><option value="random">Surprise me</option></> : null}</select></label>
          <label className="field"><span>Difficulty</span><select value={difficulty} onChange={(event) => { setDifficulty(event.target.value as Difficulty); reset(); }}><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option></select></label>
        </div>
        {kind === "custom" ? <label className="field practice-custom-text"><span>Your custom passage</span><textarea rows={3} value={customText} onChange={(event) => setCustomText(event.target.value)} placeholder="Paste or write a passage to practise…" /></label> : null}
        <div className={language === "en" ? "practice-passage" : "practice-passage unicode-text"} aria-label="Practice passage">
          {targetUnits.map((unit, index) => {
            const typed = index < typedUnits.length;
            const correct = typed && typedUnits[index] === unit;
            const className = !typed ? (index === typedUnits.length ? "target-current" : "") : correct ? "target-correct" : "target-incorrect";
            return <span className={className} key={index}>{unit}</span>;
          })}
        </div>
        <label className="typing-input-label" htmlFor="free-practice-entry">TYPE THE PASSAGE</label>
        <textarea id="free-practice-entry" className={language === "en" ? "typing-input" : "typing-input unicode-text"} value={value} onChange={handleChange} onCompositionStart={() => { composing.current = true; }} onCompositionEnd={handleCompositionEnd} onPaste={(event) => event.preventDefault()} onDrop={(event) => event.preventDefault()} rows={4} spellCheck={false} autoCapitalize="off" autoCorrect="off" placeholder="Start typing when you are ready…" />
        <div className="practice-live-stats" aria-live="polite">
          <div><span>WPM</span><strong>{formatMetric(metrics.wordsPerMinute)}</strong></div>
          <div><span>ACCURACY</span><strong>{formatMetric(metrics.accuracy)}%</strong></div>
          <div><span>ERRORS</span><strong>{metrics.incorrectCharacters}</strong></div>
          <div><span>PROGRESS</span><strong>{Math.round(targetUnits.length ? typedUnits.length / targetUnits.length * 100 : 0)}%</strong></div>
        </div>
        {complete ? <p className="practice-complete" role="status">Passage completed. Your practice metrics are shown above.</p> : <p className="small-note">Your text stays in this browser. Change the exercise or reset at any time.</p>}
        <div className="practice-actions"><button className="button button-primary" type="button" onClick={() => reset(true)}>New passage</button><button className="button button-secondary" type="button" onClick={() => reset()}>Reset</button><Link className="text-link" to="/typing-test">Take a timed test →</Link></div>
      </section>
      <section className="practice-next-steps"><h2>Build a steady routine</h2><p>Start slowly, focus on accuracy, and use timed tests only when you are ready to measure your speed.</p><Link className="button button-secondary" to="/lessons">Explore typing lessons</Link></section>
    </main>
  );
}
