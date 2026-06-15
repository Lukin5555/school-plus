import Link from "next/link";
import { tests } from "@/content/quizzes";
import { subjects, getSubject } from "@/content/subjects";
import { getTopicMeta } from "@/lib/content";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

export const metadata = { title: "Тесты — School+" };

export default function TestsPage() {
  const grouped = subjects
    .map((subject) => ({
      subject,
      items: tests.filter((t) => t.subjectId === subject.id),
    }))
    .filter((g) => g.items.length > 0);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900">Тесты</h1>
        <p className="mt-2 text-slate-500">
          Проверь свои знания: таймер, карта вопросов и разбор ошибок в каждом тесте.
        </p>
      </header>

      <div className="space-y-10">
        {grouped.map(({ subject, items }) => (
          <section key={subject.id}>
            <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-slate-800">
              <span>{subject.emoji}</span> {subject.name}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {items.map((test, i) => {
                const topic = test.topicId ? getTopicMeta(test.topicId) : undefined;
                const subj = getSubject(test.subjectId);
                return (
                  <RevealOnScroll key={test.id} delay={i * 0.05}>
                    <Link
                      href={`/test/${test.id}`}
                      className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                    >
                      <div>
                        <h3 className="font-bold text-slate-900 group-hover:text-indigo-700">
                          {test.title}
                        </h3>
                        {topic && (
                          <p className="mt-1 text-sm text-slate-500">
                            Тема: {topic.title}
                          </p>
                        )}
                      </div>
                      <div className="mt-4 flex items-center gap-3 text-xs font-medium text-slate-500">
                        <span className="rounded-full bg-slate-100 px-2.5 py-1">
                          {test.questions.length} вопросов
                        </span>
                        <span className="rounded-full bg-slate-100 px-2.5 py-1">
                          ⏱️ {Math.round(test.durationSec / 60)} мин
                        </span>
                        <span className="rounded-full bg-amber-50 px-2.5 py-1 text-amber-700">
                          +{test.xpReward} XP
                        </span>
                      </div>
                      {subj && (
                        <span className="sr-only">{subj.name}</span>
                      )}
                    </Link>
                  </RevealOnScroll>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
