import { useRef, useState, type KeyboardEvent, type PointerEvent, type TransitionEvent } from "react";
import { Link } from "react-router-dom";

const cards = [
  { number: "01", mark: "WPM", type: "TIMED", title: "Typing test", detail: "Check your speed and accuracy with a timed passage.", href: "/typing-test", action: "Take a test" },
  { number: "02", mark: "Aa", type: "UNTIMED", title: "Typing practice", detail: "Work on words, sentences or your own text without a countdown.", href: "/typing-practice", action: "Start practising" },
  { number: "03", mark: "⌨", type: "STEP BY STEP", title: "Lessons", detail: "Learn key positions and build touch-typing skills one lesson at a time.", href: "/lessons", action: "View lessons" },
  { number: "04", mark: "PLAY", type: "GAMES", title: "Typing games", detail: "Practise timing, accuracy and recall through short challenges.", href: "/games", action: "Browse games" },
  { number: "05", mark: "◎", type: "MOUSE SKILLS", title: "Mouse practice", detail: "Improve pointer control with clicking and tracing exercises.", href: "/mouse-practice", action: "Try exercises" },
  { number: "06", mark: "EX", type: "SCHOOL", title: "Exam practice", detail: "Choose a class and subject, then practise with questions and explanations.", href: "/exam-practice", action: "Start exam practice" }
];

type DragStart = { x: number; pointerId: number } | null;

export default function PracticeDeck() {
  const deckRef = useRef<HTMLDivElement | null>(null);
  const dragStart = useRef<DragStart>(null);
  const suppressClick = useRef(false);
  const [active, setActive] = useState(0);
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [throwing, setThrowing] = useState(false);
  const [direction, setDirection] = useState(1);

  function throwCard(nextDirection: number, suppressNavigation = true) {
    if (throwing) return;
    const width = deckRef.current?.getBoundingClientRect().width ?? 420;
    if (suppressNavigation) suppressClick.current = true;
    setDirection(nextDirection);
    setDragging(false);
    setThrowing(true);
    setOffset(nextDirection * width * 1.28);
  }

  function startDrag(event: PointerEvent<HTMLAnchorElement>, position: number) {
    if (position !== 0 || throwing || (event.pointerType === "mouse" && event.button !== 0)) return;
    dragStart.current = { x: event.clientX, pointerId: event.pointerId };
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: PointerEvent<HTMLAnchorElement>, position: number) {
    if (position !== 0 || !dragStart.current || dragStart.current.pointerId !== event.pointerId || throwing) return;
    setOffset(event.clientX - dragStart.current.x);
  }

  function finishDrag(event: PointerEvent<HTMLAnchorElement>, position: number) {
    if (position !== 0 || !dragStart.current || dragStart.current.pointerId !== event.pointerId) return;
    const distance = event.clientX - dragStart.current.x;
    dragStart.current = null;
    setDragging(false);
    const width = deckRef.current?.getBoundingClientRect().width ?? 420;
    if (Math.abs(distance) > width * 0.1) throwCard(distance < 0 ? -1 : 1);
    else setOffset(0);
  }

  function cancelDrag() {
    dragStart.current = null;
    setDragging(false);
    setOffset(0);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    throwCard(event.key === "ArrowLeft" ? 1 : -1, false);
  }

  function handleTransitionEnd(event: TransitionEvent<HTMLAnchorElement>, position: number) {
    if (position !== 0 || !throwing || event.propertyName !== "transform") return;
    setActive((current) => (current + 1) % cards.length);
    setOffset(0);
    setDragging(false);
    setThrowing(false);
    setDirection(1);
    suppressClick.current = false;
    dragStart.current = null;
  }

  function selectCard(index: number) {
    suppressClick.current = false;
    setActive(index);
    setOffset(0);
    setDragging(false);
    setThrowing(false);
    dragStart.current = null;
  }

  return (
    <div className="practice-deck-wrap">
      <div
        className="practice-deck"
        ref={deckRef}
        role="group"
        aria-label="Practice paths. Drag the top card, or focus this deck and use the left and right arrow keys."
        tabIndex={0}
        onKeyDown={handleKeyDown}
      >
        {cards.map((card, index) => {
          const position = (index - active + cards.length) % cards.length;
          const isTop = position === 0;
          const isVisible = position < 4;
          const baseTransform = "translate3d(" + (position * 9) + "px," + (position * 9) + "px,0) rotate(" + ((position - 1) * 1.7) + "deg) scale(" + (1 - position * 0.032) + ")";
          const topTransform = "translate3d(" + offset + "px," + (dragging ? Math.min(14, Math.abs(offset) * 0.045) : throwing ? -34 : 0) + "px,0) rotate(" + (dragging ? offset / 22 : throwing ? direction * 17 : 0) + "deg) scale(" + (dragging ? 1.025 : throwing ? 0.96 : 1) + ")";
          return (
            <Link
              key={card.href}
              to={card.href}
              className={"practice-deck-card deck-card-style-" + index + (isTop ? " is-top" : "") + (isTop && dragging ? " is-dragging" : "") + (isTop && throwing ? " is-throwing" : "")}
              style={{
                zIndex: cards.length - position,
                opacity: isVisible ? 1 : 0,
                pointerEvents: isTop ? "auto" : "none",
                transform: isTop ? topTransform : baseTransform,
                transition: isTop && dragging ? "none" : undefined
              }}
              aria-hidden={!isTop}
              tabIndex={isTop ? 0 : -1}
              onPointerDown={(event) => startDrag(event, position)}
              onPointerMove={(event) => moveDrag(event, position)}
              onPointerUp={(event) => finishDrag(event, position)}
              onPointerCancel={cancelDrag}
              onClick={(event) => {
                if (suppressClick.current) {
                  event.preventDefault();
                  suppressClick.current = false;
                }
              }}
              onTransitionEnd={(event) => handleTransitionEnd(event, position)}
            >
              <span className="deck-card-kicker"><span>{card.number} / 06</span><span>{card.type}</span></span>
              <span className="deck-card-art" aria-hidden="true">
                <span className="deck-card-orbit" />
                <span className="deck-card-mark">{card.mark}</span>
              </span>
              <span className="deck-card-copy">
                <strong>{card.title}</strong>
                <span>{card.detail}</span>
              </span>
              <span className="deck-card-open">{card.action} <span aria-hidden="true">↗</span></span>
            </Link>
          );
        })}
      </div>
      <div className="practice-deck-caption">
        <span className="deck-current-count" aria-live="polite">{String(active + 1).padStart(2, "0")} <span>/ 06</span></span>
        <div className="practice-deck-controls">
          <button type="button" className="deck-nav-button" aria-label="Previous practice card" onClick={() => selectCard((active - 1 + cards.length) % cards.length)}>←</button>
          <div className="practice-deck-dots" role="group" aria-label="Choose a practice card">
            {cards.map((card, index) => (
              <button
                type="button"
                key={card.href}
                className={index === active ? "is-active" : ""}
                aria-label={"Show " + card.title}
                aria-pressed={index === active}
                onClick={() => selectCard(index)}
              />
            ))}
          </div>
          <button type="button" className="deck-nav-button" aria-label="Next practice card" onClick={() => selectCard((active + 1) % cards.length)}>→</button>
        </div>
      </div>
      <p className="practice-deck-hint">Swipe to browse, or use the arrows</p>
    </div>
  );
}
