import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { subjects, getSubject } from "@/content/subjects";
import { getUnderstandCheck, getTestByTopic } from "@/content/quizzes";
import type { Topic } from "@/lib/types";

const TOPICS_DIR = path.join(process.cwd(), "src", "content", "topics");

export interface TopicMeta {
  id: string;
  subjectId: string;
  title: string;
  summary: string;
  readingMinutes: number;
  testId: string;
}

interface TopicFrontmatter {
  id: string;
  subjectId: string;
  title: string;
  summary: string;
  readingMinutes: number;
  testId: string;
}

function readTopicFile(id: string): { data: TopicFrontmatter; body: string } {
  const filePath = path.join(TOPICS_DIR, `${id}.md`);
  const raw = fs.readFileSync(filePath, "utf-8");
  const parsed = matter(raw);
  return { data: parsed.data as TopicFrontmatter, body: parsed.content };
}

/** Returns the metadata of every topic (no markdown body parsing of content). */
export function getAllTopicMeta(): TopicMeta[] {
  const files = fs.readdirSync(TOPICS_DIR).filter((f) => f.endsWith(".md"));
  return files.map((file) => {
    const id = file.replace(/\.md$/, "");
    const { data } = readTopicFile(id);
    return {
      id: data.id,
      subjectId: data.subjectId,
      title: data.title,
      summary: data.summary,
      readingMinutes: data.readingMinutes,
      testId: data.testId,
    };
  });
}

export function getTopicMeta(id: string): TopicMeta | undefined {
  return getAllTopicMeta().find((t) => t.id === id);
}

export function getTopicsForSubject(subjectId: string): TopicMeta[] {
  const subject = getSubject(subjectId);
  if (!subject) return [];
  const all = getAllTopicMeta();
  return subject.topicIds
    .map((id) => all.find((t) => t.id === id))
    .filter((t): t is TopicMeta => Boolean(t));
}

/** Full topic including markdown body and embedded quiz data. */
export function getTopic(id: string): (Topic & { meta: TopicMeta }) | undefined {
  let file;
  try {
    file = readTopicFile(id);
  } catch {
    return undefined;
  }
  const { data, body } = file;
  const meta: TopicMeta = {
    id: data.id,
    subjectId: data.subjectId,
    title: data.title,
    summary: data.summary,
    readingMinutes: data.readingMinutes,
    testId: data.testId,
  };
  return {
    ...meta,
    content: body,
    understandCheck: getUnderstandCheck(id),
    testId: getTestByTopic(id)?.id ?? data.testId,
    meta,
  };
}

/** Map of topic title -> topic id, used to resolve [[Wikilinks]]. */
export function getTitleToIdMap(): Record<string, string> {
  const map: Record<string, string> = {};
  for (const t of getAllTopicMeta()) {
    map[t.title] = t.id;
  }
  return map;
}

export { subjects, getSubject };
