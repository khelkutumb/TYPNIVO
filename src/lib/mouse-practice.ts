export type Point = { x: number; y: number };

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

/** Creates a fresh 20-target route within the board's safe inset. */
export function createTargetSequence(random: () => number = Math.random): Point[] {
  const points: Point[] = [];
  for (let index = 0; index < 20; index += 1) {
    let candidate: Point = { x: 12 + random() * 76, y: 15 + random() * 70 };
    let attempts = 0;
    while (attempts < 8 && points.some((point) => Math.hypot(point.x - candidate.x, point.y - candidate.y) < 12)) {
      candidate = { x: 12 + random() * 76, y: 15 + random() * 70 };
      attempts += 1;
    }
    points.push(candidate);
  }
  return points;
}

/**
 * Generates one of four route families so the surprise exercise changes shape,
 * not merely the height of a single random walk.
 */
export function createSurpriseRoute(random: () => number = Math.random): Point[] {
  const pattern = Math.floor(random() * 4);
  const phase = random() * Math.PI * 2;
  const amplitude = 54 + random() * 38;
  const points: Point[] = [{ x: 38, y: 130 }];
  let previousY = 130;

  for (let index = 1; index <= 8; index += 1) {
    const progress = index / 9;
    let y: number;
    if (pattern === 0) {
      y = 130 + Math.sin(progress * Math.PI * 2.1 + phase) * amplitude;
    } else if (pattern === 1) {
      y = (index % 2 === 0 ? 1 : -1) * amplitude + 130 + (random() - 0.5) * 24;
    } else if (pattern === 2) {
      previousY = clamp(previousY + (random() - 0.5) * 112, 30, 230);
      y = previousY;
    } else {
      y = 130 + Math.sin(progress * Math.PI * 3.1 + phase) * amplitude * 0.72
        + Math.cos(progress * Math.PI * 1.3) * 22;
    }
    points.push({ x: 38 + index * 58, y: clamp(y, 28, 232) });
  }

  points.push({ x: 560, y: clamp(130 + Math.sin(Math.PI * 2.1 + phase) * amplitude * 0.45, 28, 232) });
  return points;
}
