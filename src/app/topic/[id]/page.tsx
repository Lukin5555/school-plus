import Link from "next/link";
import { notFound } from "next/navigation";
import { getTopic, getAllTopicMeta, getSubject } from "@/lib/content";
import { renderMarkdown } from "@/lib/mdx";
import UnderstandCheck from "@/components/topic/UnderstandCheck";
import AiHelper from "@/components/topic/AiHelper";
import Comments from "@/components/topic/Comments";
import TopicVisitTracker from "@/components/topic/TopicVisitTracker";

export function generateStaticParams() {
  return getAllTopicMeta().map((t) => ({ id: t.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const topic = getTopic(id);
  return { title: topic ? `${topic.title} — School+` : "Тема не найдена" };
}

export default async function TopicPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const topic = getTopic(id);
  if (!topic) notFound();

  const subject = getSubject(topic.subjectId);
  const { content } = await renderMarkdown(topic.content);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <TopicVisitTracker topicId={topic.id} />

      <nav className="mb-4 flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
        <Link href="/subjects" className="hover:text-indigo-600">
          Предметы
        </Link>
        <span>/</span>
        {subject && (
          <>
            <Link
              href={`/subject/${subject.id}`}
              className="hover:text-indigo-600"
            >
              {subject.name}
            </Link>
            <span>/</span>
          </>
        )}
        <span className="text-slate-700">{topic.title}</span>
      </nav>

      <header className="mb-6">
        <h1 className="text-3xl font-extrabold text-slate-900">{topic.title}</h1>
        <p className="mt-2 text-slate-600">{topic.summary}</p>
        <div className="mt-3 flex items-center gap-3 text-sm text-slate-400">
          <span>⏱️ ~{topic.readingMinutes} мин чтения</span>
          {subject && (
            <span>
              {subject.emoji} {subject.name}
            </span>
          )}
        </div>
      </header>

      <article className="markdown-body rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        {content}
      </article>

      <div className="mt-8 space-y-8">
        <UnderstandCheck questions={topic.understandCheck} />

        <AiHelper topicTitle={topic.title} summary={topic.summary} />

        <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 p-6 text-center text-white shadow-lg">
          <h2 className="text-xl font-bold">Готов проверить знания?</h2>
          <p className="mt-1 text-sm text-indigo-100">
            Пройди полный тест по теме «{topic.title}» и заработай XP.
          </p>
          <Link
            href={`/test/${topic.testId}`}
            className="mt-4 inline-block rounded-xl bg-white px-6 py-2.5 text-sm font-semibold text-indigo-700 transition-transform hover:-translate-y-0.5"
          >
            Пройти полный тест по теме →
          </Link>
        </div>

        <Comments topicId={topic.id} />
      </div>
    </div>
  );
}
