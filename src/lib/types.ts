export type SubjectCategory = "technical" | "humanities";

export interface Subject {
  id: string;
  name: string;
  emoji: string;
  category: SubjectCategory;
  /** Tailwind gradient classes, e.g. "from-indigo-500 to-blue-500" */
  gradient: string;
  description: string;
  topicIds: string[];
}

export interface QuizQuestion {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Topic {
  id: string;
  subjectId: string;
  title: string;
  summary: string;
  /** Estimated reading time in minutes */
  readingMinutes: number;
  /** Markdown body of the конспект */
  content: string;
  /** 3 quick "Понял?" questions */
  understandCheck: QuizQuestion[];
  /** Id of the full test for this topic */
  testId: string;
}

export interface Test {
  id: string;
  subjectId: string;
  topicId?: string;
  title: string;
  /** Duration of the timer in seconds */
  durationSec: number;
  xpReward: number;
  questions: QuizQuestion[];
}
