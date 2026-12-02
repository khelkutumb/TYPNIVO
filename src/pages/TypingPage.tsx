import { useEffect, useMemo, useRef, useState, type ChangeEvent, type KeyboardEvent, type CompositionEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { getPracticeText, languageOptions, type Difficulty, type Language, type TextKind } from "../lib/content";
import { calculateTypingMetrics, formatClock, formatMetric, splitGraphemes } from "../lib/typing";
import { HISTORY_KEY, BEST_KEY, defaultCustomText } from "../lib/site";
import type { RouteInfo } from "../types/site";
import PageIntro from "../components/PageIntro";
import RouteGuide from "../components/RouteGuide";
export default function TypingPage({ route }: { route: RouteInfo }) {
  const [searchParams] = useSearchParams();
  const requestedKind = searchParams.get("kind");
  const allowedKinds: TextKind[] = ["paragraph", "sentence", "words", "numbers", "punctuation", "custom", "trivia", "internet", "random"];
  const initialKind = allowedKinds.includes(requestedKind as TextKind) ? requestedKind as TextKind : "paragraph";
  return (
    <>
      <PageIntro eyebrow={route.layoutName ? route.layoutName + " workspace" : route.mode === "exam" ? "Examination preparation" : "Typing workspace"} title={route.heading} description={route.subheading} />
      <TypingWorkspace
        key={route.path}
        routeLabel={route.heading}
        defaultLanguage={route.language || "en"}
        defaultMode={route.mode || "practice"}
        defaultKind={initialKind}
        layoutName={route.layoutName}
        accuracyMode={route.path === "/tools/accuracy-test"}
      />
      {route.mode === "exam" ? <div className="notice-box"><strong>Independent practice simulation</strong><p>This workspace is for preparation only. It is not official examination software and is not affiliated with CPCT, SSC or any government authority. Check the relevant authority's current instructions for actual test rules.</p></div> : null}
      {route.language && route.language !== "en" ? <div className="notice-box"><strong>{languageOptions.find((option) => option.code === route.language)?.name} input note</strong><p>Use the matching Unicode keyboard or input method configured on your device. Typnivo does not install or change keyboard layouts. For Japanese and Korean, allow your IME to compose and commit text before moving on.</p></div> : null}
      <RouteGuide path={route.path} />
    </>
  );
}

function TypingWorkspace({
  routeLabel,
  defaultLanguage,
  defaultMode,
  defaultKind,
  layoutName,
  accuracyMode = false
}: {
  routeLabel: string;
  defaultLanguage: Language;
  defaultMode: "practice" | "exam";
  defaultKind: TextKind;
  layoutName?: string;
  accuracyMode?: boolean;
}) {
  const [language, setLanguage] = useState<Language>(defaultLanguage);
  const [languageQuery, setLanguageQuery] = useState("");
  const matchingLanguages = languageOptions.filter((option) => `${option.name} ${option.group} ${option.code} ${"aliases" in option ? option.aliases : ""}`.toLocaleLowerCase().includes(languageQuery.trim().toLocaleLowerCase()));
  const filteredLanguages = matchingLanguages.some((option) => option.code === language) ? matchingLanguages : [languageOptions.find((option) => option.code === language)!, ...matchingLanguages];
  const [difficulty, setDifficulty] = useState<Difficulty>("beginner");
  const [mode, setMode] = useState<"practice" | "exam">(defaultMode);
  const [kind, setKind] = useState<TextKind>(defaultKind);
  const [durationChoice, setDurationChoice] = useState(accuracyMode ? "60" : "180");
  const [customMinutes, setCustomMinutes] = useState(5);
  const [customText, setCustomText] = useState(defaultCustomText);
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 10000));
  const target = useMemo(
    () => kind === "custom" ? customText.trim() || defaultCustomText : getPracticeText(language, difficulty, kind, seed),
    [language, difficulty, kind, customText, seed]
  );
  const targetUnits = useMemo(() => splitGraphemes(target), [target]);
  const durationSeconds = durationChoice === "custom" ? customMinutes * 60 : Number(durationChoice);
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<"idle" | "running" | "complete">("idle");
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [copied, setCopied] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const savedRef = useRef(false);
  const composingRef = useRef(false);
  const typedUnits = useMemo(() => splitGraphemes(value), [value]);
  const metrics = useMemo(() => calculateTypingMetrics(target, value, elapsedMs), [target, value, elapsedMs]);
  const remainingSeconds = Math.max(0, durationSeconds - elapsedMs / 1000);
  const progress = targetUnits.length === 0 ? 0 : Math.min(100, (typedUnits.length / targetUnits.length) * 100);

  useEffect(() => {
    setValue("");
    setStatus("idle");
    setStartedAt(null);
    setElapsedMs(0);
    setCopied(false);
    savedRef.current = false;
  }, [target, durationSeconds, mode]);

  useEffect(() => {
    if (!focusMode) return;
    document.body.classList.add("typing-focus-mode");
    function handleEscape(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") setFocusMode(false);
    }
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.classList.remove("typing-focus-mode");
      window.removeEventListener("keydown", handleEscape);
    };
  }, [focusMode]);

  useEffect(() => {
    if (status !== "running" || startedAt === null) return;
    const timer = window.setInterval(() => {
      const elapsed = Math.max(0, Date.now() - startedAt);
      const completedByTime = elapsed >= durationSeconds * 1000;
      const completedByText = splitGraphemes(value).length >= targetUnits.length;
      setElapsedMs(Math.min(elapsed, durationSeconds * 1000));
      if (completedByTime || completedByText) setStatus("complete");
    }, 150);
    return () => window.clearInterval(timer);
  }, [status, startedAt, durationSeconds, value, targetUnits.length]);

  useEffect(() => {
    if (status !== "complete" || savedRef.current) return;
    const mistakeKeys: Record<string, number> = {};
    const expectedUnits = splitGraphemes(target);
    const enteredUnits = splitGraphemes(value);
    enteredUnits.forEach((character, index) => {
      const expectedCharacter = expectedUnits[index];
      if (expectedCharacter && character !== expectedCharacter) {
        mistakeKeys[expectedCharacter] = (mistakeKeys[expectedCharacter] || 0) + 1;
      }
    });
    const record = {
      date: new Date().toISOString(),
      route: routeLabel,
      language,
      durationSeconds: Math.round(elapsedMs / 1000),
      wpm: Number(formatMetric(metrics.wordsPerMinute)),
      cpm: Math.round(metrics.charactersPerMinute),
      accuracy: Number(formatMetric(metrics.accuracy)),
      errors: metrics.incorrectCharacters,
      mistakeKeys
    };
    try {
      const oldValue = localStorage.getItem(HISTORY_KEY);
      const oldHistory = oldValue ? JSON.parse(oldValue) as typeof record[] : [];
      const nextHistory = [record, ...oldHistory].slice(0, 250);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(nextHistory));
      const oldBest = localStorage.getItem(BEST_KEY);
      const best = oldBest ? JSON.parse(oldBest) as { totalTests?: number; highestWpm?: number; highestCpm?: number; bestAccuracy?: number } : {};
      localStorage.setItem(BEST_KEY, JSON.stringify({
        totalTests: (best.totalTests || 0) + 1,
        highestWpm: Math.max(best.highestWpm || 0, record.wpm),
        highestCpm: Math.max(best.highestCpm || 0, record.cpm),
        bestAccuracy: Math.max(best.bestAccuracy || 0, record.accuracy)
      }));
    } catch {
      // Private browsing or storage restrictions should never interrupt a test.
    }
    savedRef.current = true;
  }, [status, routeLabel, language, elapsedMs, metrics]);

  function resetTest(): void {
    setValue("");
    setStatus("idle");
    setStartedAt(null);
    setElapsedMs(0);
    setCopied(false);
    savedRef.current = false;
  }

  function applyTypingValue(rawValue: string): void {
    if (status === "complete") return;
    const entered = splitGraphemes(rawValue);
    const nextValue = entered.slice(0, targetUnits.length).join("");
    setValue(nextValue);
    let start = startedAt;
    if (start === null && nextValue.length > 0) {
      start = Date.now();
      setStartedAt(start);
      setStatus("running");
    }
    if (splitGraphemes(nextValue).length >= targetUnits.length && nextValue.length > 0) {
      setElapsedMs(Math.min(Date.now() - (start || Date.now()), durationSeconds * 1000));
      setStatus("complete");
    }
  }

  function onTypingChange(event: ChangeEvent<HTMLTextAreaElement>): void {
    if (composingRef.current || (event.nativeEvent as InputEvent).isComposing) return;
    applyTypingValue(event.currentTarget.value);
  }

  function onCompositionEnd(event: CompositionEvent<HTMLTextAreaElement>): void {
    composingRef.current = false;
    applyTypingValue(event.currentTarget.value);
  }

  function preventPasteShortcut(event: KeyboardEvent<HTMLTextAreaElement>): void {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "v") event.preventDefault();
    if (event.shiftKey && event.key === "Insert") event.preventDefault();
  }

  function resultText(): string {
    return [
      "Typnivo typing result",
      "Test: " + routeLabel,
      "Language: " + languageOptions.find((option) => option.code === language)?.name,
      "Mode: " + mode,
      "Duration: " + Math.round(elapsedMs / 1000) + " seconds",
      "WPM: " + formatMetric(metrics.wordsPerMinute),
      "CPM: " + Math.round(metrics.charactersPerMinute),
      "Accuracy: " + formatMetric(metrics.accuracy) + "%",
      "Correct characters: " + metrics.correctCharacters,
      "Incorrect characters: " + metrics.incorrectCharacters,
      "Correct words: " + metrics.correctWords,
      "Incorrect words: " + metrics.incorrectWords
    ].join("\n");
  }

  async function copyResult(): Promise<void> {
    try {
      await navigator.clipboard.writeText(resultText());
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  function downloadResult(): void {
    const file = new Blob([resultText() + "\n"], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "typnivo-typing-result.txt";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  const durationOptions = [
    ["15", "15 seconds"], ["30", "30 seconds"], ["60", "1 minute"],
    ["120", "2 minutes"], ["180", "3 minutes"], ["300", "5 minutes"], ["600", "10 minutes"]
  ];

  return (
    <div className="workspace">
      {status === "idle" ? (
        <>
          <div className="workspace-toolbar">
            <div className="field language-picker"><span>Language</span><input aria-label="Search languages" type="search" value={languageQuery} onChange={(event) => setLanguageQuery(event.target.value)} placeholder="Search languages…" /><select aria-label="Choose language" value={language} onChange={(event) => setLanguage(event.target.value as Language)}>{filteredLanguages.map((option) => <option key={option.code} value={option.code}>{option.name} · {option.group}</option>)}</select><small aria-live="polite">{matchingLanguages.length} matching languages</small></div>
            <label className="field"><span>Duration</span><select value={durationChoice} onChange={(event) => setDurationChoice(event.target.value)}>{durationOptions.map(([valueOption, label]) => <option key={valueOption} value={valueOption}>{label}</option>)}<option value="custom">Custom</option></select></label>
            <label className="field"><span>Text type</span><select value={kind} onChange={(event) => setKind(event.target.value as TextKind)}><option value="paragraph">Paragraph</option><option value="sentence">Sentences</option><option value="words">Common words</option><option value="numbers">Numbers</option><option value="punctuation">Punctuation</option><option value="custom">Custom text</option>{language === "en" ? <><option value="trivia">Quick trivia</option><option value="internet">Internet culture</option><option value="random">Surprise me</option></> : null}</select></label>
            <details className="more-options"><summary>More options</summary><div className="more-options-grid">
              <label className="field"><span>Difficulty</span><select value={difficulty} onChange={(event) => setDifficulty(event.target.value as Difficulty)}><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option></select></label>
              <label className="field"><span>Mode</span><select value={mode} onChange={(event) => setMode(event.target.value as "practice" | "exam")}><option value="practice">Practice</option><option value="exam">Exam simulation</option></select></label>
              {durationChoice === "custom" ? <label className="field custom-duration"><span>Minutes (1–60)</span><input type="number" min="1" max="60" value={customMinutes} onChange={(event) => setCustomMinutes(Math.max(1, Math.min(60, Number(event.target.value) || 1)))} /></label> : null}
              {kind === "custom" ? <label className="field custom-passage"><span>Your practice passage</span><textarea rows={3} value={customText} onChange={(event) => setCustomText(event.target.value)} /></label> : null}
            </div></details>
          </div>
          {language !== "en" ? <div className="input-hint"><strong>{layoutName ? layoutName + " input" : "Unicode input"}</strong><span>{layoutName === "Remington" ? "Choose the Remington variant configured on your device. Typnivo measures the Unicode text received." : "Use the matching Unicode keyboard or IME configured on your device. Wait for composed text to be committed before continuing."}</span></div> : null}
        </>
      ) : null}

      <div className="test-topline"><div><span className="live-dot"></span><span>{status === "running" ? "TEST IN PROGRESS" : status === "complete" ? "TEST COMPLETE" : "READY WHEN YOU ARE"}</span></div><span>{mode === "exam" ? "EXAM SIMULATION" : "PRACTICE MODE"}</span><button className="focus-mode-toggle" type="button" onClick={() => setFocusMode((current) => !current)} aria-pressed={focusMode}>{focusMode ? "Exit focus mode · Esc" : "Focus mode"}</button></div>

      <div className="test-dashboard test-dashboard-focused">
        <div className="timer-panel"><span className="stat-label">{status === "complete" ? "TIME USED" : "TIME REMAINING"}</span><strong className={remainingSeconds <= 10 && status === "running" ? "timer-value timer-warning" : "timer-value"}>{formatClock(status === "complete" ? elapsedMs / 1000 : remainingSeconds)}</strong><div className="progress-track" role="progressbar" aria-label="Typing progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}><span style={{ width: progress + "%" }}></span></div><span className="small-note">{Math.round(progress)}% of passage typed</span></div>
        <div className="live-stat"><span className="stat-label">WPM</span><strong>{formatMetric(metrics.wordsPerMinute)}</strong><span>Words per minute</span></div>
        <div className="live-stat"><span className="stat-label">ACCURACY</span><strong>{formatMetric(metrics.accuracy)}%</strong><span>Correct characters</span></div>
      </div>

      <div className="passage-panel">
        <div className="passage-heading"><span>PASSAGE</span><span>{targetUnits.length} characters</span></div>
        <div className={language === "en" ? "target-text" : "target-text unicode-text"} aria-label="Text to type">
          {targetUnits.map((character, index) => {
            const isTyped = index < typedUnits.length;
            const isCorrect = isTyped && typedUnits[index] === character;
            const className = !isTyped ? (index === typedUnits.length ? "target-current" : "") : isCorrect ? "target-correct" : "target-incorrect";
            return <span className={className} key={index}>{character}</span>;
          })}
        </div>
      </div>

      <label className="typing-input-label" htmlFor="typing-entry">TYPE THE PASSAGE HERE</label>
      <textarea
        id="typing-entry"
        className={language === "en" ? "typing-input" : "typing-input unicode-text"}
        value={value}
        onChange={onTypingChange}
        onCompositionStart={() => { composingRef.current = true; }}
        onCompositionEnd={onCompositionEnd}
        onPaste={(event) => event.preventDefault()}
        onDrop={(event) => event.preventDefault()}
        onKeyDown={preventPasteShortcut}
        placeholder={status === "complete" ? "This test has finished. Start a new attempt to continue." : "Start typing here. The timer begins with your first character…"}
        rows={5}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        autoComplete="off"
        readOnly={status === "complete"}
        aria-describedby="typing-input-help"
      />
      <div className="input-footer" id="typing-input-help"><span>Paste and drag-and-drop are disabled during the test.</span><span>{typedUnits.length} / {targetUnits.length} characters</span></div>

      {status === "complete" ? (
        <section className="result-panel" aria-live="polite">
          <div className="result-heading"><div><p className="eyebrow">Session complete</p><h2>Your result</h2></div><span className="result-badge">Saved on this device</span></div>
          <div className="result-primary-grid">
            <div><span>WPM</span><strong>{formatMetric(metrics.wordsPerMinute)}</strong></div>
            <div><span>Accuracy</span><strong>{formatMetric(metrics.accuracy)}%</strong></div>
            <div><span>CPM</span><strong>{Math.round(metrics.charactersPerMinute)}</strong></div>
          </div>
          <div className="result-detail-grid">
            <div><span>Correct characters</span><strong>{metrics.correctCharacters}</strong></div>
            <div><span>Incorrect characters</span><strong>{metrics.incorrectCharacters}</strong></div>
            <div><span>Correct words</span><strong>{metrics.correctWords}</strong></div>
            <div><span>Incorrect words</span><strong>{metrics.incorrectWords}</strong></div>
            <div><span>Errors</span><strong>{metrics.incorrectCharacters}</strong></div>
            <div><span>Time used</span><strong>{formatClock(Math.round(elapsedMs / 1000))}</strong></div>
          </div>
          <p className="result-summary">{metrics.accuracy >= 95 ? "Strong accuracy. Keep your rhythm steady and build speed gradually." : metrics.accuracy >= 85 ? "A useful session. Review the words that caused errors before increasing speed." : "Slow the pace and focus on accuracy. Repeating shorter passages can help build control."}</p>
          <div className="result-actions"><button className="button button-primary" type="button" onClick={resetTest}>Retake test</button><button className="button button-secondary" type="button" onClick={() => { resetTest(); setSeed(seed + 1); }}>New passage</button><button className="button button-secondary" type="button" onClick={copyResult}>{copied ? "Copied" : "Copy result"}</button><button className="button button-secondary" type="button" onClick={downloadResult}>Download result</button></div>
        </section>
      ) : (
        <div className="workspace-actions">{status === "running" ? <button className="button button-secondary" type="button" onClick={resetTest}>Restart test</button> : <span className="small-note">Start typing in the passage field. The timer begins with your first committed character.</span>}</div>
      )}
    </div>
  );
}
