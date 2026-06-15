"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Subject } from "@/lib/types";
import { useProgress } from "@/context/ProgressContext";
import ProgressBar from "@/components/ui/ProgressBar";

export default function SubjectCard({ subject }: { subject: Subject }) {
  const { completedTopics } = useProgress();
  const total = subject.topicIds.length;
  const done = subject.topicIds.filter((id) =>
    completedTopics.includes(id),
  ).length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <Link
        href={`/subject/${subject.id}`}
        className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-xl"
      >
        <div className="flex items-start justify-between">
          <span
            className={`grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${subject.gradient} text-2xl shadow-sm`}
          >
            {subject.emoji}
          </span>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500">
            {total} тем
          </span>
        </div>
        <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-indigo-700">
          {subject.name}
        </h3>
        <p className="mt-1 flex-1 text-sm text-slate-500">
          {subject.description}
        </p>
        <div className="mt-4">
          <div className="mb-1 flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Прогресс</span>
            <span>{percent}%</span>
          </div>
          <ProgressBar value={percent} gradient={subject.gradient} />
        </div>
      </Link>
    </motion.div>
  );
}
