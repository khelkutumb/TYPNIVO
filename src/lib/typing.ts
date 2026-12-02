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

const unicodeMark = new RegExp("\\p{Mark}", "u");
const unicodeLetter = new RegExp("\\p{Letter}", "u");
const viramaCodePoints = new Set([
  0x094d, 0x09cd, 0x0a4d, 0x0acd, 0x0b4d, 0x0bcd, 0x0c4d,
  0x0ccd, 0x0d3b, 0x0d3c, 0x0d4d, 0x0dca, 0x0e3a, 0x0f84,
  0x1039, 0x103a, 0x1714, 0x1734, 0x17d2, 0x1a60, 0x1b44,
  0x1baa, 0x1bab, 0xa806, 0xa8c4, 0xa953, 0xa9c0, 0xaaf6,
  0xabed, 0x10a3f, 0x11046, 0x11070, 0x11133, 0x11134,
  0x111c0, 0x11235, 0x112ea, 0x1134d, 0x11442, 0x114c2,
  0x115bf, 0x1163f, 0x116b6, 0x1172b, 0x11839, 0x1193d,
  0x1193e, 0x119e0, 0x11a34, 0x11a47, 0x11a99, 0x11c3f,
  0x11d44, 0x11d45, 0x11d97, 0x11f41, 0x11f42
]);

function isVariationSelector(codePoint: number): boolean {
  return (codePoint >= 0xfe00 && codePoint <= 0xfe0f) ||
    (codePoint >= 0xe0100 && codePoint <= 0xe01ef);
}

function isEmojiModifier(codePoint: number): boolean {
  return codePoint >= 0x1f3fb && codePoint <= 0x1f3ff;
}

function isRegionalIndicator(codePoint: number): boolean {
  return codePoint >= 0x1f1e6 && codePoint <= 0x1f1ff;
}

function hangulType(codePoint: number): "L" | "V" | "T" | "LV" | "LVT" | null {
  if ((codePoint >= 0x1100 && codePoint <= 0x115f) ||
      (codePoint >= 0xa960 && codePoint <= 0xa97c)) return "L";
  if ((codePoint >= 0x1160 && codePoint <= 0x11a7) ||
      (codePoint >= 0xd7b0 && codePoint <= 0xd7c6)) return "V";
  if ((codePoint >= 0x11a8 && codePoint <= 0x11ff) ||
      (codePoint >= 0xd7cb && codePoint <= 0xd7fb)) return "T";
  if (codePoint >= 0xac00 && codePoint <= 0xd7a3) {
    return (codePoint - 0xac00) % 28 === 0 ? "LV" : "LVT";
  }
  return null;
}

function shouldJoinGrapheme(cluster: string, next: string): boolean {
  const clusterPoints = Array.from(cluster, (character) => character.codePointAt(0) ?? 0);
  const previous = clusterPoints[clusterPoints.length - 1] ?? 0;
  const current = next.codePointAt(0) ?? 0;

  // Combining marks, variation selectors, emoji modifiers and ZWJ stay
  // attached to the grapheme they modify.
  if (unicodeMark.test(next) || isVariationSelector(current) ||
      isEmojiModifier(current) || current === 0x200d) return true;
  if (previous === 0x200d) return true;

  // Keep Indic consonant + virama + consonant sequences together.
  if (viramaCodePoints.has(previous) && unicodeLetter.test(next)) return true;

  // Unicode grapheme rules for modern and archaic Hangul jamo sequences.
  const previousHangul = hangulType(previous);
  const currentHangul = hangulType(current);
  if (previousHangul === "L" &&
      (currentHangul === "L" || currentHangul === "V" ||
       currentHangul === "LV" || currentHangul === "LVT")) return true;
  if ((previousHangul === "LV" || previousHangul === "V") &&
      (currentHangul === "V" || currentHangul === "T")) return true;
  if ((previousHangul === "LVT" || previousHangul === "T") &&
      currentHangul === "T") return true;

  // Regional indicators form flag pairs, not one unbounded cluster.
  if (isRegionalIndicator(current)) {
    const trailingIndicators = clusterPoints.slice().reverse().findIndex((point) => !isRegionalIndicator(point));
    const count = trailingIndicators === -1 ? clusterPoints.length : trailingIndicators;
    return count % 2 === 1;
  }

  // Emoji tag characters are part of subdivision-flag sequences.
  if (current >= 0xe0020 && current <= 0xe007f) return true;
  return false;
}

/** Fallback for engines without Intl.Segmenter; covers common Unicode grapheme rules. */
export function splitGraphemesFallback(value: string): string[] {
  const normalized = value.normalize("NFC");
  const codePoints = Array.from(normalized);
  const graphemes: string[] = [];

  for (const character of codePoints) {
    const previous = graphemes[graphemes.length - 1];
    if (previous !== undefined && shouldJoinGrapheme(previous, character)) {
      graphemes[graphemes.length - 1] += character;
    } else {
      graphemes.push(character);
    }
  }
  return graphemes;
}

export function splitGraphemes(value: string): string[] {
  const normalized = value.normalize("NFC");
  if (typeof Intl !== "undefined" && typeof Intl.Segmenter === "function") {
    graphemeSegmenter ??= new Intl.Segmenter(undefined, { granularity: "grapheme" });
    return Array.from(graphemeSegmenter.segment(normalized), (part) => part.segment);
  }
  return splitGraphemesFallback(normalized);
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