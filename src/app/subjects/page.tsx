import { subjects } from "@/content/subjects";
import { getAllTopicMeta } from "@/lib/content";
import SubjectsExplorer from "@/components/subjects/SubjectsExplorer";

export const metadata = { title: "Предметы — School+" };

export default function SubjectsPage() {
  const topicIndex = getAllTopicMeta().map((t) => ({
    id: t.id,
    title: t.title,
    summary: t.summary,
    subjectId: t.subjectId,
  }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900">Каталог предметов</h1>
        <p className="mt-2 text-slate-500">
          Найди предмет или конкретную тему — и начинай учиться.
        </p>
      </header>
      <SubjectsExplorer subjects={subjects} topics={topicIndex} />
    </div>
  );
}
