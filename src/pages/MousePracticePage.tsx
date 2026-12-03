import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { PageIntro } from "../app/shared";
import MouseArcade from "../components/MouseArcade";
import MouseGameZone from "../components/MouseGameZone";
import { createSurpriseRoute, createTargetSequence, type Point } from "../lib/mouse-practice";
import { completeFunTask } from "../lib/fun-run";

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
  const [targets, setTargets] = useState<Point[]>(createTargetSequence);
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

  useEffect(() => {
    if (!done || hits < 20) return;
    const next = window.setTimeout(start, 900);
    return () => window.clearTimeout(next);
  }, [done, hits]);

  function start() {
    setIndex(0);
    setTargets(createTargetSequence());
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
    if (hits + 1 >= 20) { setActive(false); completeFunTask(); }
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

type TraceLevel = {
  id: string;
  name: string;
  difficulty: string;
  detail: string;
  tolerance: number;
  points: Point[];
};

const traceLevels: TraceLevel[] = [
  {
    id: "1",
    name: "First steps",
    difficulty: "Beginner",
    detail: "Follow a steady diagonal path and keep your pointer centred.",
    tolerance: 30,
    points: [{x:38,y:218},{x:126,y:185},{x:214,y:151},{x:302,y:118},{x:390,y:84},{x:560,y:38}]
  },
  {
    id: "2",
    name: "Wave control",
    difficulty: "Beginner",
    detail: "Move smoothly through wide alternating curves without sharp corrections.",
    tolerance: 27,
    points: [{x:38,y:132},{x:102,y:68},{x:166,y:42},{x:230,y:76},{x:294,y:145},{x:358,y:207},{x:422,y:190},{x:486,y:112},{x:560,y:48}]
  },
  {
    id: "3",
    name: "Switchbacks",
    difficulty: "Intermediate",
    detail: "Change direction cleanly at each corner while staying on the guide.",
    tolerance: 23,
    points: [{x:38,y:218},{x:104,y:42},{x:170,y:218},{x:236,y:42},{x:302,y:218},{x:368,y:42},{x:434,y:218},{x:500,y:42},{x:560,y:218}]
  },
  {
    id: "4",
    name: "Tight turns",
    difficulty: "Advanced",
    detail: "Navigate compact corners and short straight sections with control.",
    tolerance: 20,
    points: [{x:38,y:220},{x:38,y:46},{x:150,y:46},{x:150,y:214},{x:260,y:214},{x:260,y:46},{x:370,y:46},{x:370,y:214},{x:480,y:214},{x:560,y:64}]
  },
  {
    id: "5",
    name: "S-curve",
    difficulty: "Advanced",
    detail: "Maintain a consistent pace through a long flowing S-shaped route.",
    tolerance: 18,
    points: [{x:38,y:48},{x:100,y:48},{x:162,y:78},{x:224,y:134},{x:286,y:190},{x:348,y:214},{x:410,y:184},{x:472,y:128},{x:530,y:72},{x:560,y:48}]
  },
  {
    id: "6",
    name: "Narrow corridor",
    difficulty: "Advanced",
    detail: "Stay centred through a long route with alternating narrow passages.",
    tolerance: 17,
    points: [{x:38,y:130},{x:100,y:86},{x:162,y:86},{x:224,y:130},{x:286,y:174},{x:348,y:174},{x:410,y:130},{x:472,y:86},{x:530,y:86},{x:560,y:130}]
  },
  {
    id: "7",
    name: "Double loop",
    difficulty: "Advanced",
    detail: "Follow two compact loops without cutting across the corners.",
    tolerance: 16,
    points: [{x:38,y:130},{x:88,y:52},{x:150,y:52},{x:194,y:130},{x:150,y:208},{x:88,y:208},{x:150,y:130},{x:250,y:52},{x:330,y:52},{x:390,y:130},{x:330,y:208},{x:250,y:208},{x:390,y:130},{x:560,y:130}]
  },
  {
    id: "8",
    name: "Zigzag precision",
    difficulty: "Advanced",
    detail: "Make quick, controlled reversals while keeping the pointer on the guide.",
    tolerance: 15,
    points: [{x:38,y:220},{x:86,y:40},{x:134,y:220},{x:182,y:40},{x:230,y:220},{x:278,y:40},{x:326,y:220},{x:374,y:40},{x:422,y:220},{x:470,y:40},{x:518,y:220},{x:560,y:130}]
  },
  {
    id: "9",
    name: "Offset staircase",
    difficulty: "Expert",
    detail: "Move through short horizontal runs and tight vertical changes.",
    tolerance: 14,
    points: [{x:38,y:220},{x:92,y:220},{x:92,y:180},{x:164,y:180},{x:164,y:140},{x:236,y:140},{x:236,y:100},{x:308,y:100},{x:308,y:60},{x:380,y:60},{x:380,y:100},{x:452,y:100},{x:452,y:140},{x:560,y:140}]
  },
  {
    id: "10",
    name: "Serpentine",
    difficulty: "Expert",
    detail: "Control a long sequence of alternating curves with minimal overshoot.",
    tolerance: 13,
    points: [{x:38,y:130},{x:82,y:52},{x:126,y:32},{x:170,y:52},{x:214,y:130},{x:258,y:208},{x:302,y:228},{x:346,y:208},{x:390,y:130},{x:434,y:52},{x:478,y:32},{x:522,y:52},{x:560,y:130}]
  },
  {
    id: "11",
    name: "Cross-current",
    difficulty: "Expert",
    detail: "Change direction across a series of offset diagonals and narrow turns.",
    tolerance: 12,
    points: [{x:38,y:48},{x:110,y:210},{x:176,y:70},{x:242,y:190},{x:308,y:90},{x:374,y:170},{x:440,y:110},{x:500,y:150},{x:560,y:130}]
  },
  {
    id: "12",
    name: "Final control",
    difficulty: "Expert",
    detail: "Combine tight corners, rapid direction changes and a precise finish.",
    tolerance: 11,
    points: [{x:38,y:220},{x:38,y:42},{x:118,y:42},{x:118,y:218},{x:198,y:218},{x:198,y:42},{x:278,y:42},{x:278,y:218},{x:358,y:218},{x:358,y:42},{x:438,y:42},{x:438,y:218},{x:518,y:218},{x:560,y:130}]
  }
];

function LineTracing() {
  const [levelId, setLevelId] = useState("1");
  const [surpriseRoute, setSurpriseRoute] = useState<Point[]>(createSurpriseRoute);
  const [drawing, setDrawing] = useState(false);
  const [stroke, setStroke] = useState<Point[]>([]);
  const strokeRef = useRef<Point[]>([]);
  const [score, setScore] = useState<number | null>(null);
  const [coverage, setCoverage] = useState<number | null>(null);

  const selectedLevel = traceLevels.find((level) => level.id === levelId) ?? traceLevels[0];
  const guide = levelId === "surprise" ? surpriseRoute : selectedLevel.points;
  const levelName = levelId === "surprise" ? "Surprise route" : selectedLevel.name;
  const levelDetail = levelId === "surprise"
    ? "A fresh route is generated each time. Adapt to the path the computer creates."
    : selectedLevel.detail;
  const difficulty = levelId === "surprise" ? "Random" : selectedLevel.difficulty;
  const tolerance = levelId === "surprise" ? 20 : selectedLevel.tolerance;

  function resetTrace(): void {
    strokeRef.current = [];
    setStroke([]);
    setScore(null);
    setCoverage(null);
    setDrawing(false);
  }

  function chooseLevel(nextId: string): void {
    setLevelId(nextId);
    if (nextId === "surprise") setSurpriseRoute(createSurpriseRoute());
    resetTrace();
  }

  function newSurpriseRoute(): void {
    setSurpriseRoute(createSurpriseRoute());
    setLevelId("surprise");
    resetTrace();
  }

  function pointFromEvent(event: PointerEvent<SVGSVGElement>): Point {
    const rect = event.currentTarget.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * 600,
      y: ((event.clientY - rect.top) / rect.height) * 260
    };
  }

  function begin(event: PointerEvent<SVGSVGElement>): void {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const firstPoint = pointFromEvent(event);
    strokeRef.current = [firstPoint];
    setStroke([firstPoint]);
    setScore(null);
    setCoverage(null);
    setDrawing(true);
  }

  function move(event: PointerEvent<SVGSVGElement>): void {
    if (!drawing) return;
    const nextStroke = [...strokeRef.current, pointFromEvent(event)];
    strokeRef.current = nextStroke;
    setStroke(nextStroke);
  }

  function finish(): void {
    if (!drawing) return;
    setDrawing(false);
    const completedStroke = strokeRef.current;
    if (completedStroke.length < 4) {
      setScore(0);
      setCoverage(0);
      return;
    }

    const visitedSegments = new Set<number>();
    let pointsOnGuide = 0;
    completedStroke.forEach((point) => {
      let nearestDistance = Number.POSITIVE_INFINITY;
      let nearestSegment = -1;
      for (let index = 0; index < guide.length - 1; index += 1) {
        const distance = distanceToSegment(point, guide[index], guide[index + 1]);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestSegment = index;
        }
      }
      if (nearestDistance <= tolerance) {
        pointsOnGuide += 1;
        visitedSegments.add(nearestSegment);
      }
    });

    const precision = (pointsOnGuide / completedStroke.length) * 100;
    const routeCoverage = (visitedSegments.size / (guide.length - 1)) * 100;
    const startsAtBeginning = Math.hypot(
      completedStroke[0].x - guide[0].x,
      completedStroke[0].y - guide[0].y
    ) <= tolerance * 2.2;
    const endsAtFinish = Math.hypot(
      completedStroke[completedStroke.length - 1].x - guide[guide.length - 1].x,
      completedStroke[completedStroke.length - 1].y - guide[guide.length - 1].y
    ) <= tolerance * 2.2;
    const endpointScore = (Number(startsAtBeginning) + Number(endsAtFinish)) * 5;
    setCoverage(Math.round(routeCoverage));
    const finalScore = Math.round(precision * 0.55 + routeCoverage * 0.35 + endpointScore);
    setScore(finalScore);
    if (finalScore >= 70) completeFunTask();
  }

  const path = stroke.map((point, index) =>
    (index === 0 ? "M" : "L") + point.x + " " + point.y
  ).join(" ");
  const passed = score !== null && score >= 70;
  useEffect(() => {
    if (!passed) return;
    const next = window.setTimeout(() => {
      if (levelId === "surprise") newSurpriseRoute();
      else { const nextLevel = Number(levelId) + 1; chooseLevel(nextLevel > traceLevels.length ? "surprise" : String(nextLevel)); }
    }, 900);
    return () => window.clearTimeout(next);
  }, [passed, levelId]);
  const status = drawing
    ? "Keep your pointer on the route…"
    : score === null
      ? "Start at the filled marker and finish at the ring."
      : score >= 90
        ? "Excellent control. Your line stayed close to the guide."
        : passed
          ? "Level passed. Try again for a cleaner, steadier trace."
          : "Not quite there yet. Follow more of the route and try again.";

  return (
    <section className="mouse-game-card trace-game-card">
      <div className="mouse-game-heading">
        <div>
          <span className="eyebrow">EXERCISE 02 · POINTER CONTROL</span>
          <h2>Trace the line</h2>
          <p>Build pointer precision through 12 designed levels, then switch to computer-generated surprise routes.</p>
        </div>
        <div className="mouse-score" aria-live="polite">
          <strong>{score === null ? "Not set" : score + "%"}</strong>
          <span>trace score</span>
        </div>
      </div>

      <div className="trace-level-controls">
        <label className="field">
          <span>Choose a level</span>
          <select value={levelId} onChange={(event) => chooseLevel(event.target.value)}>
            {traceLevels.map((level) => (
              <option key={level.id} value={level.id}>Level {level.id} · {level.name}</option>
            ))}
            <option value="surprise">Surprise route · Random</option>
          </select>
        </label>
        <div className="trace-level-meta">
          <span>{levelId === "surprise" ? "COMPUTER-GENERATED" : "LEVEL " + levelId + " OF " + traceLevels.length}</span>
          <strong>{levelName}</strong>
          <small>{difficulty} · {tolerance}px guide tolerance</small>
        </div>
        <button className="button button-secondary trace-random-button" type="button" onClick={newSurpriseRoute}>
          Generate surprise route
        </button>
      </div>

      <p className="trace-level-detail">{levelDetail}</p>

      <div className="trace-score-strip" aria-live="polite">
        <span>{status}</span>
        {score !== null ? <span>Route coverage: <strong>{coverage}%</strong></span> : null}
      </div>

      <svg
        className="trace-board"
        viewBox="0 0 600 260"
        role="group"
        aria-label={levelName + " tracing board. Draw from the filled start marker to the outlined finish marker."}
        onPointerDown={begin}
        onPointerMove={move}
        onPointerUp={finish}
        onPointerCancel={finish}
      >
        <polyline points={guide.map((point) => point.x + "," + point.y).join(" ")} className="trace-guide" />
        <circle cx={guide[0].x} cy={guide[0].y} r="10" className="trace-start" />
        <circle cx={guide[guide.length - 1].x} cy={guide[guide.length - 1].y} r="11" className="trace-end" />
        {path ? <path d={path} className="trace-user-path" /> : null}
      </svg>

      <div className="mouse-game-footer trace-game-footer">
        <span>{passed ? "You cleared this route." : "Move slowly and keep the pointer close to the dotted guide."}</span>
        <div className="arcade-actions">
          <button className="button button-secondary" type="button" onClick={resetTrace}>
            Clear trace
          </button>
          <button className="button button-primary" type="button" onClick={newSurpriseRoute}>
            {levelId === "surprise" ? "New random route" : "Try a random route"}
          </button>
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
      <MouseGameZone />
      <div className="mouse-practice-layout"><ClickAccuracy /><LineTracing /></div>
      <p className="mouse-accessibility-note">Tip: On a touchscreen, use your finger in place of the mouse. On a laptop, a trackpad works just as well.</p>
    </>
  );
}
