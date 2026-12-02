export interface TypingMetrics {
  correctCharacters: number;
  incorrectCharacters: number;
  typedCharacters: number;
  accuracy: number;
  wordsPerMinute: number;
  charactersPerMinute: number;
  correctWords: number;
  incorrectWords: number;
  elapsedSeconds: number;
}

let graphemeSegmenter: Intl.Segmenter | null = null;

function isRegionalIndicator(character: string): boolean {
  const point = character.codePointAt(0) ?? 0;
  return point >= 0x1f1e6 && point <= 0x1f1ff;
}

function isVirama(character: string): boolean {
  return /[\\u094d\\u09cd\\u0a4d\\u0acd\\u0b4d\\u0bcd\\u0c4d\\u0ccd\\u0d4d\\u0dca]/u.test(character);
}

export function splitGraphemesFallback(value: string): string[] {
  const points = Array.from(value);
  const segments: string[] = [];

  for (const character of points) {
    const previous = segments[segments.length - 1] ?? "";
    const previousPoints = Array.from(previous);
    const joinsPrevious = previous.length > 0 && (
      /^\\p{M}$/u.test(character) ||
      /[\\ufe00-\\ufe0f\\u{e0100}-\\u{e01ef}]/u.test(character) ||
      /[\\u{1f3fb}-\\u{1f3ff}]/u.test(character) ||
      /[\\u{e0020}-\\u{e007f}]/u.test(character) ||
      character === "\\u200d" ||
      previous.endsWith("\\u200d") ||
      isVirama(previousPoints[previousPoints.length - 1] ?? "") ||
      (isRegionalIndicator(character) && previousPoints.length % 2 === 1 && previousPoints.every(isRegionalIndicator))
    );

    if (joinsPrevious) segments[segments.length - 1] += character;
    else segments.push(character);
  }

  return segments;
}

export function splitGraphemes(value: string): string[] {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    graphemeSegmenter ??= new Intl.Segmenter(undefined, { granularity: "grapheme" });
    return Array.from(graphemeSegmenter.segment(value), (part) => part.segment);
  }
  return splitGraphemesFallback(value);
}

export type CharacterError = { character: string; count: number };

export function getCharacterErrorSummary(target: string, typed: string, limit = 5): CharacterError[] {
  const expected = splitGraphemes(target);
  const entered = splitGraphemes(typed);
  const counts = new Map<string, number>();

  entered.forEach((character, index) => {
    const expectedCharacter = expected[index];
    if (expectedCharacter && character !== expectedCharacter) {
      counts.set(expectedCharacter, (counts.get(expectedCharacter) ?? 0) + 1);
    }
  });

  return Array.from(counts, ([character, count]) => ({ character, count }))
    .sort((left, right) => right.count - left.count || left.character.localeCompare(right.character))
    .slice(0, Math.max(0, limit));
}

export function calculateTypingMetrics(
  target: string,
  typed: string,
  elapsedMilliseconds: number
): TypingMetrics {
  const expected = splitGraphemes(target);
  const entered = splitGraphemes(typed);
  let correctCharacters = 0;

  for (let index = 0; index < entered.length; index += 1) {
    if (entered[index] === expected[index]) correctCharacters += 1;
  }

  const typedCharacters = entered.length;
  const incorrectCharacters = Math.max(0, typedCharacters - correctCharacters);
  const elapsedSeconds = Math.max(0, elapsedMilliseconds) / 1000;
  const minutes = Math.max(1, elapsedSeconds) / 60;
  const accuracy = typedCharacters === 0 ? 0 : (correctCharacters / typedCharacters) * 100;

  const enteredWords = typed.trim().length === 0 ? [] : typed.trim().split(/\s+/u);
  const expectedWords = target.trim().length === 0 ? [] : target.trim().split(/\s+/u);
  let correctWords = 0;
  let incorrectWords = 0;

  enteredWords.forEach((word, index) => {
    if (word === expectedWords[index]) correctWords += 1;
    else incorrectWords += 1;
  });

  return {
    correctCharacters,
    incorrectCharacters,
    typedCharacters,
    accuracy,
    wordsPerMinute: correctCharacters === 0 ? 0 : correctCharacters / 5 / minutes,
    charactersPerMinute: correctCharacters === 0 ? 0 : correctCharacters / minutes,
    correctWords,
    incorrectWords,
    elapsedSeconds
  };
}

export function formatClock(totalSeconds: number): string {
  const safeSeconds = Math.max(0, Math.ceil(totalSeconds));
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  return String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
}

export function formatMetric(value: number, digits = 1): string {
  return Number.isFinite(value) ? value.toFixed(digits) : "0.0";
}