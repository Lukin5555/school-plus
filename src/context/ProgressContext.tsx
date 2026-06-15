"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export interface TestResultRecord {
  testId: string;
  subjectId: string;
  topicId?: string;
  title: string;
  score: number;
  total: number;
  percent: number;
  timeSpentSec: number;
  xpEarned: number;
  wrongQuestionIds: string[];
  date: string; // ISO
}

export interface Badge {
  id: string;
  title: string;
  emoji: string;
  description: string;
  earned: boolean;
}

interface ProgressState {
  xp: number;
  completedTopics: string[];
  results: TestResultRecord[];
}

interface ProgressContextValue extends ProgressState {
  level: number;
  xpIntoLevel: number;
  xpForLevel: number;
  badges: Badge[];
  addResult: (result: TestResultRecord) => void;
  markTopicCompleted: (topicId: string) => void;
  isTopicCompleted: (topicId: string) => boolean;
  reset: () => void;
}

const STORAGE_KEY = "schoolplus.progress";
const XP_PER_LEVEL = 200;

const EMPTY: ProgressState = { xp: 0, completedTopics: [], results: [] };

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

function computeBadges(state: ProgressState): Badge[] {
  const testCount = state.results.length;
  const perfect = state.results.some((r) => r.percent === 100);
  const sprinter = state.results.some(
    (r) => r.total > 0 && r.timeSpentSec <= r.total * 15,
  );
  return [
    {
      id: "first-test",
      title: "Первый шаг",
      emoji: "🎯",
      description: "Пройди первый тест",
      earned: testCount >= 1,
    },
    {
      id: "ten-tests",
      title: "Прошёл 10 тестов",
      emoji: "🏅",
      description: "Заверши 10 тестов",
      earned: testCount >= 10,
    },
    {
      id: "sprinter",
      title: "Спринтер",
      emoji: "⚡",
      description: "Пройди тест быстро и без спешки в ответах",
      earned: sprinter,
    },
    {
      id: "excellent",
      title: "Отличник",
      emoji: "🌟",
      description: "Набери 100% в тесте",
      earned: perfect,
    },
    {
      id: "scholar",
      title: "Эрудит",
      emoji: "📚",
      description: "Изучи 5 тем",
      earned: state.completedTopics.length >= 5,
    },
    {
      id: "marathoner",
      title: "Марафонец",
      emoji: "🔥",
      description: "Набери 500 XP",
      earned: state.xp >= 500,
    },
  ];
}

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ProgressState>(EMPTY);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (stored) setState({ ...EMPTY, ...JSON.parse(stored) });
    } catch {
      // ignore
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state, hydrated]);

  const addResult = useCallback((result: TestResultRecord) => {
    setState((prev) => ({
      ...prev,
      xp: prev.xp + result.xpEarned,
      results: [...prev.results, result],
    }));
  }, []);

  const markTopicCompleted = useCallback((topicId: string) => {
    setState((prev) =>
      prev.completedTopics.includes(topicId)
        ? prev
        : {
            ...prev,
            completedTopics: [...prev.completedTopics, topicId],
            xp: prev.xp + 10,
          },
    );
  }, []);

  const isTopicCompleted = useCallback(
    (topicId: string) => state.completedTopics.includes(topicId),
    [state.completedTopics],
  );

  const reset = useCallback(() => setState(EMPTY), []);

  const value = useMemo<ProgressContextValue>(() => {
    const level = Math.floor(state.xp / XP_PER_LEVEL) + 1;
    const xpIntoLevel = state.xp % XP_PER_LEVEL;
    return {
      ...state,
      level,
      xpIntoLevel,
      xpForLevel: XP_PER_LEVEL,
      badges: computeBadges(state),
      addResult,
      markTopicCompleted,
      isTopicCompleted,
      reset,
    };
  }, [state, addResult, markTopicCompleted, isTopicCompleted, reset]);

  return (
    <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
  );
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within a ProgressProvider");
  return ctx;
}
