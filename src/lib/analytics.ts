import type { TestResultRecord } from "@/context/ProgressContext";
import type { Subject } from "@/lib/types";

export interface TopicLite {
  id: string;
  title: string;
  subjectId: string;
}

export interface WeakTopic extends TopicLite {
  errors: number;
  reason: string;
}

/** Top-N topics to revisit, derived from mistakes; falls back to unstudied topics. */
export function recommendWeakTopics(
  results: TestResultRecord[],
  topics: TopicLite[],
  completedTopics: string[],
  limit = 3,
): WeakTopic[] {
  const errorsByTopic = new Map<string, number>();
  for (const r of results) {
    if (!r.topicId) continue;
    errorsByTopic.set(
      r.topicId,
      (errorsByTopic.get(r.topicId) ?? 0) + r.wrongQuestionIds.length,
    );
  }

  const byErrors: WeakTopic[] = [...errorsByTopic.entries()]
    .filter(([, errors]) => errors > 0)
    .sort((a, b) => b[1] - a[1])
    .map(([topicId, errors]) => {
      const topic = topics.find((t) => t.id === topicId);
      return {
        id: topicId,
        title: topic?.title ?? topicId,
        subjectId: topic?.subjectId ?? "",
        errors,
        reason: `${errors} ${pluralErrors(errors)} в тестах`,
      };
    });

  if (byErrors.length >= limit) return byErrors.slice(0, limit);

  // fill with not-yet-studied topics
  const used = new Set(byErrors.map((t) => t.id));
  const unstudied = topics
    .filter((t) => !completedTopics.includes(t.id) && !used.has(t.id))
    .map<WeakTopic>((t) => ({
      ...t,
      errors: 0,
      reason: "ещё не изучена",
    }));

  return [...byErrors, ...unstudied].slice(0, limit);
}

function pluralErrors(n: number): string {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return "ошибка";
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return "ошибки";
  return "ошибок";
}

export function subjectProgress(
  subject: Subject,
  completedTopics: string[],
): number {
  const total = subject.topicIds.length;
  if (total === 0) return 0;
  const done = subject.topicIds.filter((id) =>
    completedTopics.includes(id),
  ).length;
  return Math.round((done / total) * 100);
}

export interface DayActivity {
  label: string;
  tests: number;
  xp: number;
}

/** Builds activity for the last 7 days (oldest -> newest). */
export function weeklyActivity(results: TestResultRecord[]): DayActivity[] {
  const days: DayActivity[] = [];
  const labels = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 6; i >= 0; i--) {
    const day = new Date(today);
    day.setDate(today.getDate() - i);
    const next = new Date(day);
    next.setDate(day.getDate() + 1);

    const dayResults = results.filter((r) => {
      const d = new Date(r.date);
      return d >= day && d < next;
    });

    days.push({
      label: labels[day.getDay()],
      tests: dayResults.length,
      xp: dayResults.reduce((sum, r) => sum + r.xpEarned, 0),
    });
  }
  return days;
}
