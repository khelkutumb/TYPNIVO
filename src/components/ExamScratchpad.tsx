import { useRef, useState, type PointerEvent } from "react";

type Operation = "+" | "-" | "×" | "÷";

export default function ExamScratchpad() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const [tool, setTool] = useState<"pen" | "eraser">("pen");
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [note, setNote] = useState(() => { try { return localStorage.getItem("typerekha-exam-notes-v1") || localStorage.getItem("typnivo-exam-notes-v1") || ""; } catch { return ""; } });

  function point(event: PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return { x: (event.clientX - rect.left) * (canvas.width / rect.width), y: (event.clientY - rect.top) * (canvas.height / rect.height) };
  }
  function startDrawing(event: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const p = point(event);
    if (!canvas || !ctx || !p) return;
    drawing.current = true;
    canvas.setPointerCapture(event.pointerId);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
  }
  function draw(event: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawing.current) return;
    const ctx = canvasRef.current?.getContext("2d");
    const p = point(event);
    if (!ctx || !p) return;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = tool === "eraser" ? 28 : 3.2;
    ctx.globalCompositeOperation = tool === "eraser" ? "destination-out" : "source-over";
    ctx.strokeStyle = window.getComputedStyle(canvasRef.current!).getPropertyValue("--ink").trim() || "#111111";
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  }
  function stopDrawing() { drawing.current = false; }
  function clearBoard() {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  function calculate() {
    const match = expression.trim().match(/^(-?\d+(?:\.\d+)?)\s*([+×÷-])\s*(-?\d+(?:\.\d+)?)$/);
    if (!match) { setResult("Enter a simple calculation, e.g. 24 × 6"); return; }
    const a = Number(match[1]), b = Number(match[3]);
    const value = match[2] === "+" ? a + b : match[2] === "-" ? a - b : match[2] === "×" ? a * b : b === 0 ? NaN : a / b;
    setResult(Number.isFinite(value) ? String(Number(value.toFixed(8))) : "Cannot divide by zero");
  }
  function append(value: string) { setExpression((current) => current + value); setResult(null); }

  return (
    <section className="exam-scratchpad" aria-label="Working area">
      <div className="scratchpad-heading">
        <div><span className="eyebrow">YOUR WORKING SPACE</span><h4>Scratch paper</h4><p>Write, draw diagrams or work out calculations here. This space is only for your working.</p></div>
        <div className="scratchpad-tools">
          <button type="button" className={tool === "pen" ? "is-active" : ""} onClick={() => setTool("pen")}>Pen</button>
          <button type="button" className={tool === "eraser" ? "is-active" : ""} onClick={() => setTool("eraser")}>Eraser</button>
          <button type="button" onClick={clearBoard}>Clear paper</button>
        </div>
      </div>
      <canvas ref={canvasRef} className="scratchpad-canvas" width={1400} height={760}
        aria-label="Blank scratch paper. Draw with your mouse, stylus or finger."
        onPointerDown={startDrawing} onPointerMove={draw} onPointerUp={stopDrawing}
        onPointerCancel={stopDrawing} onLostPointerCapture={stopDrawing} />
      <label className="scratchpad-note"><span>Written notes · formulas · steps</span><textarea rows={10} value={note} onChange={(event) => { setNote(event.target.value); try { localStorage.setItem("typerekha-exam-notes-v1", event.target.value); } catch { /* Notes remain available while this page is open. */ } }} placeholder="Write formulas, definitions, diagrams in words, worked steps and reminders here…"/></label>
      <div className="scratchpad-calculator">
        <div className="scratchpad-calculator-copy"><span className="eyebrow">QUICK CALCULATOR</span><strong>Need a quick calculation?</strong></div>
        <div className="scratchpad-calculator-controls">
          <input aria-label="Calculation" inputMode="decimal" value={expression} onChange={(event) => { setExpression(event.target.value); setResult(null); }} onKeyDown={(event) => { if (event.key === "Enter") calculate(); }} placeholder="e.g. 24 × 6" />
          <div className="scratchpad-operators">{(["+", "-", "×", "÷"] as Operation[]).map((op) => <button type="button" key={op} onClick={() => append(` ${op} `)}>{op === "-" ? "−" : op}</button>)}</div>
          <button type="button" className="button button-primary" onClick={calculate}>Calculate</button>
        </div>
        {result !== null ? <p className="scratchpad-result" role="status">Result: <strong>{result}</strong></p> : null}
      </div>
      <p className="scratchpad-footnote">Written notes are saved on this device. Clear the board whenever you want to start a fresh working page. Notes never affect your score.</p>
    </section>
  );
}
