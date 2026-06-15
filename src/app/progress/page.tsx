import { subjects } from "@/content/subjects";
import { getAllTopicMeta } from "@/lib/content";
import ProgressView from "@/components/progress/ProgressView";

export const metadata = { title: "Прогресс — School+" };

export default function ProgressPage() {
  const topics = getAllTopicMeta().map((t) => ({
    id: t.id,
    title: t.title,
    subjectId: t.subjectId,
  }));
  return <ProgressView subjects={subjects} topics={topics} />;
}
