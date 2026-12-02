import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { PageIntro } from "../app/shared";
import MouseArcade from "../components/MouseArcade";

type Point = { x: number; y: number };

const targets: Point[] = Array.from({ length: 20 }, (_, index) => ({
  x: 8 + ((index * 37 + 19) % 82),
  y: 12 + ((index * 53 + 17) % 72)
}));

const guide: Point[] = [
  { x: 40, y: 210 }, { x: 100, y: 88 }, { x: 180, y: 42 },
  { x: 260, y: 112 }, { x: 340, y: 190 }, { x: 430, y: 208 }, { x: 560, y: 48 }
];

function distanceToSegment(point: Point, start: Point, end: Point): number {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const length = dx * dx + dy * dy;
  if (length === 0) return Math.hypot(point.x - start.x, point.y - start.y);
  const t = Math.max(0, Math.min(1, ((point.x - start.x) * dx + (point.y - start.y) * dy) / length));
  return Math.hypot(point.x - (start.x + t * dx), point.y - (start.y + t * dy));
}

function ClickAccuracy() {
  const [active, setActive] = useState(false);
  const [index, setIndex] = useState(0);
  const [hits, setHits] = useState(0);
  const [misses, setMisses] = useState(0);
  const [seconds, setSeconds] = useState(30);
  const done = !active && (seconds === 0 || hits === 20);
  const target = targets[index % targets.length];
  const accuracy = hits + misses ? Math.round(hits / (hits + misses) * 100) : 100;

  useEffect(() => {
    if (!active) return;
    const timer = window.setInterval(() => setSeconds((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [active]);

  useEffect(() => {
    if (active && seconds === 0) setActive(false);
  }, [active, seconds]);

  function start() {
    setIndex(0);
    setHits(0);
    setMisses(0);
    setSeconds(30);
    setActive(true);
  }

  function hit(event: MouseEvent<HTMLButtonElement>) {
    event.stopPropagation();
    if (!active) return;
    setHits((value) => value + 1);
    setIndex((value) => value + 1);
    if (hits + 1 >= 20) setActive(false);
  }

  return (
    <section className="mouse-game-card">
      <div className="mouse-game-heading">
        <div><span className="eyebrow">EXERCISE 01 · CLICK CONTROL</span><h2>Target practice</h2><p>Click the moving target as accurately as you can. Avoid clicking empty space.</p></div>
        <div className="mouse-score"><strong>{hits}/20</strong><span>targets</span></div>
      </div>
      <div className="mouse-target-board" onClick={() => { if (active) setMisses((value) => value + 1); }} role="group" aria-label="Target practice area">
        {active ? <button type="button" className="mouse-target" style={{ left: target.x + "%", top: target.y + "%" }} onClick={hit} aria-label="Hit target" /> : <div className="mouse-board-message"><strong>{done ? "Round complete" : "Ready when you are"}</strong><span>{done ? "Try again to improve your score." : "Start a 30-second round and hit 20 targets."}</span></div>}
        <div className="mouse-board-hud"><span>{seconds}s left</span><span>{misses} missed</span></div>
      </div>
      <div className="mouse-game-footer"><span>Accuracy: <strong>{accuracy}%</strong></span><button className="button button-primary" type="button" onClick={start}>{done ? "Play again" : active ? "Restart round" : "Start practice"}</button></div>
    </section>
  );
}

function LineTracing() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [drawing, setDrawing] = useState(false);
  const [stroke, setStroke] = useState<Point[]>([]);
  const [score, setScore] = useState<number | null>(null);

  function pointFromEvent(event: PointerEvent<SVGSVGElement>): Point {
    const rect = event.currentTarget.getBoundingClientRect();
    return { x: (event.clientX - rect.left) / rect.width * 600, y: (event.clientY - rect.top) / rect.height * 260 };
  }

  function begin(event: PointerEvent<SVGSVGElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    setStroke([pointFromEvent(event)]);
    setScore(null);
    setDrawing(true);
  }

  function move(event: PointerEvent<SVGSVGElement>) {
    if (!drawing) return;
    const point = pointFromEvent(event);
    setStroke((current) => [...current, point]);
  }

  function finish() {
    if (!drawing) return;
    setDrawing(false);
    if (stroke.length < 4) { setScore(0); return; }
    const onPath = stroke.filter((point) => guide.slice(1).some((end, index) => distanceToSegment(point, guide[index], end) <= 28)).length;
    setScore(Math.round(onPath / stroke.length * 100));
  }

  const path = stroke.map((point, index) => (index === 0 ? "M" : "L") + point.x + " " + point.y).join(" ");

  return (
    <section className="mouse-game-card">
      <div className="mouse-game-heading">
        <div><span className="eyebrow">EXERCISE 02 · POINTER CONTROL</span><h2>Trace the line</h2><p>Hold the mouse button or touch the screen, then follow the dotted path from start to finish.</p></div>
        <div className="mouse-score"><strong>{score === null ? "—" : score + "%"}</strong><span>on path</span></div>
      </div>
      <svg ref={svgRef} className="trace-board" viewBox="0 0 600 260" role="img" aria-label="Interactive line tracing board. Draw along the dotted guide." onPointerDown={begin} onPointerMove={move} onPointerUp={finish} onPointerCancel={finish}>
        <polyline points={guide.map((point) => point.x + "," + point.y).join(" ")} className="trace-guide" />
        <circle cx="40" cy="210" r="9" className="trace-start" />
        <circle cx="560" cy="48" r="9" className="trace-end" />
        {path ? <path d={path} className="trace-user-path" /> : null}
      </svg>
      <div className="mouse-game-footer"><span>{drawing ? "Keep following the path…" : score === null ? "Start at the filled circle." : score >= 75 ? "Nice control. Try to stay closer to the line." : "Give it another try and follow the curves slowly."}</span><button className="button button-secondary" type="button" onClick={() => { setStroke([]); setScore(null); setDrawing(false); }}>Reset trace</button></div>
    </section>
  );
}

export default function MousePracticePage() {
  return (
    <>
      <PageIntro eyebrow="Mouse and trackpad skills" title="Mouse practice" description="Improve pointer control with short, hands-on exercises. Works with a mouse, trackpad or touchscreen." />
      <MouseArcade />
      <div className="mouse-practice-layout"><ClickAccuracy /><LineTracing /></div>
      <p className="mouse-accessibility-note">Tip: On a touchscreen, use your finger in place of the mouse. On a laptop, a trackpad works just as well.</p>
    </>
  );
}
