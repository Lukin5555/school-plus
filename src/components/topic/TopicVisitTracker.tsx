"use client";

import { useEffect } from "react";
import { useProgress } from "@/context/ProgressContext";

/** Marks a topic as completed (once) when its page is opened. */
export default function TopicVisitTracker({ topicId }: { topicId: string }) {
  const { markTopicCompleted } = useProgress();
  useEffect(() => {
    markTopicCompleted(topicId);
  }, [topicId, markTopicCompleted]);
  return null;
}
