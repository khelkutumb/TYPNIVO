import type { Language } from "../lib/content";
import type { ExamSubject } from "../lib/exam";
export type RouteInfo = {
  path: string;
  kind: string;
  title: string;
  description: string;
  heading: string;
  subheading: string;
  language?: Language;
  mode?: "practice" | "exam";
  layoutName?: string;
};

export type SavedSession = {
  date: string;
  route: string;
  language: Language;
  durationSeconds: number;
  wpm: number;
  cpm: number;
  accuracy: number;
  errors: number;
  mistakeKeys?: Record<string, number>;
};

export type ExamAttempt = { date: string; className: string; subject: ExamSubject; score: number; total: number; accuracy: number; seconds: number };
