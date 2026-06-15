import Link from "next/link";
import { notFound } from "next/navigation";
import { subjects, getSubject } from "@/content/subjects";
import { getTopicsForSubject } from "@/lib/content";
import SubjectDetail from "@/components/subjects/SubjectDetail";

export function generateStaticParams() {
  return subjects.map((s) => ({ id: s.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const subject = getSubject(id);
  return { title: subject ? `${subject.name} — School+` : "Предмет не найден" };
}

export default async function SubjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const subject = getSubject(id);
  if (!subject) notFound();

  const topics = getTopicsForSubject(id).map((t) => ({
    id: t.id,
    title: t.title,
    summary: t.summary,
    readingMinutes: t.readingMinutes,
    testId: t.testId,
  }));

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <nav className="mb-4 flex items-center gap-1.5 text-sm text-slate-500">
        <Link href="/subjects" className="hover:text-indigo-600">
          Предметы
        </Link>
        <span>/</span>
        <span className="text-slate-700">{subject.name}</span>
      </nav>
      <SubjectDetail subject={subject} topics={topics} />
    </div>
  );
}
