import { notFound } from "next/navigation";
import { tests, getTest } from "@/content/quizzes";
import TestRunner from "@/components/test/TestRunner";

export function generateStaticParams() {
  return tests.map((t) => ({ id: t.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const test = getTest(id);
  return { title: test ? `${test.title} — School+` : "Тест не найден" };
}

export default async function TestPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const test = getTest(id);
  if (!test) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <TestRunner test={test} />
    </div>
  );
}
