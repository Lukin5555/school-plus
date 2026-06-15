import { subjects } from "@/content/subjects";
import { getAllTopicMeta } from "@/lib/content";
import ProfileView from "@/components/profile/ProfileView";

export const metadata = { title: "Профиль — School+" };

export default function ProfilePage() {
  const topics = getAllTopicMeta().map((t) => ({
    id: t.id,
    title: t.title,
    subjectId: t.subjectId,
  }));
  return <ProfileView subjects={subjects} topics={topics} />;
}
