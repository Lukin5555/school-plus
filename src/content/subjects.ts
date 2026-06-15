import type { Subject } from "@/lib/types";

/**
 * Subject catalogue metadata. The actual конспект bodies live as Markdown files
 * in `src/content/topics/*.md`; here we only describe the subjects and the order
 * of their topics.
 */
export const subjects: Subject[] = [
  {
    id: "algebra",
    name: "Алгебра",
    emoji: "🧮",
    category: "technical",
    gradient: "from-indigo-500 to-blue-500",
    description:
      "Уравнения, функции, прогрессии и всё, что нужно для уверенного счёта.",
    topicIds: ["linejnye-uravneniya", "kvadratnye-uravneniya", "progressii"],
  },
  {
    id: "geometry",
    name: "Геометрия",
    emoji: "📐",
    category: "technical",
    gradient: "from-blue-500 to-cyan-500",
    description: "Фигуры, теоремы и доказательства на плоскости и в пространстве.",
    topicIds: ["teorema-pifagora", "ploschadi-figur"],
  },
  {
    id: "physics",
    name: "Физика",
    emoji: "⚛️",
    category: "technical",
    gradient: "from-violet-500 to-indigo-500",
    description: "Механика, электричество и законы, описывающие наш мир.",
    topicIds: ["zakony-nyutona", "elektricheskij-tok"],
  },
  {
    id: "chemistry",
    name: "Химия",
    emoji: "🧪",
    category: "technical",
    gradient: "from-emerald-500 to-teal-500",
    description: "Атомы, реакции и периодический закон Менделеева.",
    topicIds: ["periodicheskij-zakon"],
  },
  {
    id: "history",
    name: "История",
    emoji: "🏛️",
    category: "humanities",
    gradient: "from-amber-500 to-orange-500",
    description: "Ключевые события и эпохи, сформировавшие современный мир.",
    topicIds: ["drevnij-mir"],
  },
];

export function getSubject(id: string): Subject | undefined {
  return subjects.find((s) => s.id === id);
}
