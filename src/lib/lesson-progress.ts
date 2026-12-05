import { lessonGroups } from "./content";

export type LessonProgress = {
  completedIds: string[];
  completedAt: Record<string, string>;
};

const knownLessonIds = new Set(lessonGroups.flatMap((group) => group.lessons.map((lesson) => lesson.id)));

export const LESSON_PROGRESS_KEY = "typerekha-lesson-progress-v1";

export function emptyLessonProgress(): LessonProgress {
  return { completedIds: [], completedAt: {} };
}

export function isKnownLesson(id: string): boolean {
  return knownLessonIds.has(id);
}

export function parseLessonProgress(raw: string | null): LessonProgress {
  if (!raw) return emptyLessonProgress();
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object") return emptyLessonProgress();
    const candidate = value as { completedIds?: unknown; completedAt?: unknown };
    const completedIds = Array.isArray(candidate.completedIds)
      ? [...new Set(candidate.completedIds.filter((id): id is string =>
          typeof id === "string" && knownLessonIds.has(id)
        ))]
      : [];
    const sourceDates = candidate.completedAt && typeof candidate.completedAt === "object"
      ? candidate.completedAt as Record<string, unknown>
      : {};
    const completedAt: Record<string, string> = {};
    completedIds.forEach((id) => {
      const date = sourceDates[id];
      if (typeof date === "string" && Number.isFinite(Date.parse(date))) completedAt[id] = date;
    });
    return { completedIds, completedAt };
  } catch {
    return emptyLessonProgress();
  }
}

export function markLessonComplete(
  progress: LessonProgress,
  lessonId: string,
  completedAt = new Date().toISOString()
): LessonProgress {
  if (!knownLessonIds.has(lessonId) || !Number.isFinite(Date.parse(completedAt))) return progress;
  return {
    completedIds: progress.completedIds.includes(lessonId)
      ? progress.completedIds
      : [...progress.completedIds, lessonId],
    completedAt: { ...progress.completedAt, [lessonId]: completedAt }
  };
}

export function getLessonProgressSummary(progress: LessonProgress) {
  const total = knownLessonIds.size;
  const completed = progress.completedIds.length;
  return { total, completed, remaining: Math.max(0, total - completed), percent: total ? Math.round(completed / total * 100) : 0 };
}
