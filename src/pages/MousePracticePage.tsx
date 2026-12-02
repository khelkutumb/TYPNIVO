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

const TRACE_LEVELS = [
  { name: "Warm-up", shape: "gentle", tolerance: 34 },
  { name: "Wide turns", shape: "wide", tolerance: 30 },
  { name: "Zigzag", shape: "zigzag", tolerance: 27 },
  { name: "S-curve", shape: "curve", tolerance: 25 },
  { name: "Sharp corners", shape: "corners", tolerance: 23 },
  { name: "Switchbacks", shape: "switchback", tolerance: 22 },
  { name: "Tight turns", shape: "tight", tolerance: 20 },
  { name: "Wave trail", shape: "wave", tolerance: 19 },
  { name: "Precision", shape: "precision", tolerance: 17 },
  { name: "Expert route", shape: "expert", tolerance: 16 },
  { name: "Random maze", shape: "maze", tolerance: 15 },
  { name: "Master course", shape: "master", tolerance: 14 }
] as const;

type TraceLevel = typeof TRACE_LEVELS[number];

function createTraceGuide(level: number): Point[] {
  const config = TRACE_LEVELS[level - 1];
  const points: Point[] = [{ x: 34, y: 218 }];
  const count = 6 + Math.min(level, 5);
  let previousY = 218;
  for (let index = 1; index < count - 1; index += 1) {
    const x = 34 + (532 / (count - 1)) * index;
    const progress = index / (count - 1);
    let y: number;
    switch (config.shape) {
      case "gentle": y = 205 - Math.sin(progress * Math.PI * 2) * 75; break;
      case "wide": y = 130 + Math.sin(progress * Math.PI * 2) * 95; break;
      case "zigzag": y = index % 2 ? 48 : 212; break;
      case "curve": y = 130 + Math.sin(progress * Math.PI * 2.2) * 100; break;
      case "corners": y = index % 2 ? 55 : 205; break;
      case "switchback": y = index % 2 ? 85 + Math.random() * 30 : 175 + Math.random() * 30; break;
      case "tight": y = 130 + Math.sin(progress * Math.PI * 4) * 82; break;
      case "wave": y = 130 + Math.sin(progress * Math.PI * 3) * 92; break;
      default: y = 35 + Math.random() * 190;
    }
    if (level >= 6 && config.shape !== "switchback" && config.shape !== "maze" && config.shape !== "master") {
      y += (Math.random() - 0.5) * (level * 5);
    }
    y = Math.max(30, Math.min(230, y));
    points.push({ x, y });
    previousY = y;
  }
  points.push({ x: 566, y: 42 + Math.random() * 176 });
  return points;
}

function LineTracing() {
  const [level, setLevel] = useState(1);
  const [guide, setGuide] = useState<Point[]>(() => createTraceGuide(1));
  const [drawing, setDrawing] = useState(false);
  const [stroke, setStroke] = useState<Point[]>([]);
  const [score, setScore] = useState<number | null>(null);
  const config: TraceLevel = TRACE_LEVELS[level - 1];
  const passed = score !== null && score >= 70;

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
    const onPath = stroke.filter((point) => guide.slice(1).some((end, index) => distanceToSegment(point, guide[index], end) <= config.tolerance)).length;
    setScore(Math.round(onPath / stroke.length * 100));
  }

  function newCourse(nextLevel = level) {
    setLevel(nextLevel);
    setGuide(createTraceGuide(nextLevel));
    setStroke([]);
    setScore(null);
    setDrawing(false);
  }

  const path = stroke.map((point, index) => (index === 0 ? "M" : "L") + point.x + " " + point.y).join(" ");
  const guidePath = guide.map((point, index) => (index === 0 ? "M" : "L") + point.x + " " + point.y).join(" ");

  return (
    <section className="mouse-game-card">
      <div className="mouse-game-heading">
        <div><span className="eyebrow">EXERCISE 02 · 12 GENERATED LEVELS</span><h2>Trace the route</h2><p>Every level generates a fresh route. Follow the dotted line from the start marker to the finish without drifting away.</p></div>
        <div className="mouse-score"><strong>{score === null ? "—" : score + "%"}</strong><span>{passed ? "passed" : "accuracy"}</span></div>
      </div>
      <div className="arcade-controls trace-level-controls">
        <label>LEVEL<select value={level} onChange={(event) => newCourse(Number(event.target.value))}>
          {TRACE_LEVELS.map((item, index) => <option key={item.name} value={index + 1}>Level {index + 1} · {item.name}</option>)}
        </select></label>
        <span className="arcade-mode-detail">Course {level} of {TRACE_LEVELS.length} · {config.name}</span>
      </div>
      <svg className="trace-board" viewBox="0 0 600 260" role="img" aria-label={`Level ${level} mouse tracing course. Draw along the generated dotted route.`} onPointerDown={begin} onPointerMove={move} onPointerUp={finish} onPointerCancel={finish}>
        <path d={guidePath} className="trace-guide" />
        <circle cx={guide[0].x} cy={guide[0].y} r="10" className="trace-start" />
        <circle cx={guide[guide.length - 1].x} cy={guide[guide.length - 1].y} r="10" className="trace-end" />
        {path ? <path d={path} className="trace-user-path" /> : null}
      </svg>
      <div className="mouse-game-footer">
        <span>{drawing ? "Keep following the route…" : score === null ? "Start at the filled circle and trace to the ring." : passed ? "Course cleared. Move on or generate another route." : "Not quite — try again. The route changes when you restart."}</span>
        <div className="arcade-actions">
          <button className="button button-secondary" type="button" onClick={() => newCourse(level)}>New random route</button>
          <button className="button button-primary" type="button" onClick={() => newCourse(level === TRACE_LEVELS.length ? 1 : level + 1)}>{level === TRACE_LEVELS.length ? "Restart levels" : "Next level"}</button>
        </div>
      </div>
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
