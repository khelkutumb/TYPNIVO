import { useEffect, useState } from "react";

export type FunRunState = { completed: number; level: number };
const STORAGE_KEY = "typerekha-fun-run-v1";
const EVENT_NAME = "typerekha:fun-run-change";
const initialState: FunRunState = { completed: 0, level: 1 };

function readState(): FunRunState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState;
    const parsed = JSON.parse(raw) as Partial<FunRunState>;
    return {
      completed: Math.max(0, Math.floor(Number(parsed.completed) || 0)),
      level: Math.max(1, Math.floor(Number(parsed.level) || 1))
    };
  } catch { return initialState; }
}

function publish(next: FunRunState): FunRunState {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* Progress still works for this page view. */ }
  if (typeof window !== "undefined") window.dispatchEvent(new Event(EVENT_NAME));
  return next;
}

export function getFunRunState(): FunRunState {
  return typeof window === "undefined" ? initialState : readState();
}
export function completeFunTask(): FunRunState {
  const current = getFunRunState();
  return publish({ completed: current.completed + 1, level: current.level + 1 });
}
export function resetFunRun(): FunRunState {
  try { localStorage.removeItem("typerekha-typing-arcade-progress-v1"); localStorage.removeItem("typerekha-mouse-zone-progress-v1"); localStorage.removeItem("typnivo-typing-arcade-progress-v1"); localStorage.removeItem("typnivo-mouse-zone-progress-v1"); localStorage.removeItem("typnivo-fun-run-v1"); } catch { /* Reset the shared level even if storage is unavailable. */ }
  return publish(initialState);
}

export function useFunRun(): FunRunState {
  const [state, setState] = useState<FunRunState>(getFunRunState);
  useEffect(() => {
    const update = () => setState(getFunRunState());
    window.addEventListener(EVENT_NAME, update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener(EVENT_NAME, update);
      window.removeEventListener("storage", update);
    };
  }, []);
  return state;
}

export function funDifficulty(level: number): "beginner" | "intermediate" | "advanced" {
  return level <= 3 ? "beginner" : level <= 6 ? "intermediate" : "advanced";
}

const wordsByLevel = {
  beginner: ["plot twist", "main character", "no thoughts", "group chat", "side quest", "tiny victory", "peak cinema", "touch grass", "skill issue", "Punch the monkey"],
  intermediate: ["Vice City", "God Valley", "canon event", "locked in", "brainrot", "absolute cinema", "lore accurate", "the final boss", "plot armour", "internet historian"],
  advanced: ["supercalifragilisticexpialidocious", "pneumonoultramicroscopicsilicovolcanoconiosis", "uncharacteristically", "intercontinental", "electroencephalograph", "counterrevolutionary", "incomprehensibilities", "otorhinolaryngological"]
} as const;
const sentencesByLevel = {
  beginner: [
    "POV: the side quest became the whole story.",
    "No thoughts, just snacks and good Wi-Fi.",
    "The group chat said five minutes. It has been three hours.",
    "That was not a bug; it was a surprise feature.",
    "Punch the monkey has a better social life than me.",
    "John Travolta wore a beret and the internet made it a whole fashion season.",
    "The Great Meme Reset made 2016 nostalgia the main character again.",
    "Butter squishies: somehow the internet found a way to make butter collectible.",
    "Kinda chic: when the most ordinary thing suddenly becomes an aesthetic."
  ],
  intermediate: [
    "GTA VI launched in 2026, and Vice City instantly became everyone's new virtual neighbourhood.",
    "One Piece Film God Valley is scheduled for summer 2027 in Japan; the fandom is already analysing every frame.",
    "The plan was simple: one quick scroll, one tiny task, and absolutely no accidental side quests.",
    "This is my canon event; please do not interrupt the character development.",
    "The final boss was not the game. It was the password reset screen.",
    "The 2026 World Cup summer made even ranch dressing a travel souvenir.",
    "The cat dad era arrived, and the cats clearly approved.",
    "John Travolta brought the beret energy; the timeline did the rest."
  ],
  advanced: [
    "Supercalifragilisticexpialidocious is today's warm-up; tomorrow we negotiate with pneumonoultramicroscopicsilicovolcanoconiosis.",
    "Extraordinary circumstances require extraordinarily accurate keystrokes; punctuation, apostrophes, and em-dashes included.",
    "The algorithm delivered an intercontinental plot twist, a hyper-specific meme, and an inexplicably wholesome monkey documentary.",
    "A typographical labyrinth is merely a sequence of characters waiting for a sufficiently determined keyboard warrior.",
    "Vice City's neon-lit skyline looked spectacular; unfortunately, my autocorrect had other narrative ambitions."
  ]
} as const;

export function getFunWord(level: number, index = 0): string {
  const pool = wordsByLevel[funDifficulty(level)];
  return pool[Math.abs(index) % pool.length];
}
export function getFunSentence(level: number, index = 0): string {
  const pool = sentencesByLevel[funDifficulty(level)];
  return pool[Math.abs(index) % pool.length];
}
export function getFunFontClass(level: number): string {
  return "fun-level-" + Math.max(1, Math.min(10, Math.floor(level)));
}
