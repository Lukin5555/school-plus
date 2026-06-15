"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import type { Subject } from "@/lib/types";
import { useProgress } from "@/context/ProgressContext";

interface TopicItem {
  id: string;
  title: string;
  summary: string;
  readingMinutes: number;
  testId: string;
}

export default function SubjectDetail({
  subject,
  topics,
}: {
  subject: Subject;
  topics: TopicItem[];
}) {
  const { completedTopics } = useProgress();
  const [openId, setOpenId] = useState<string | null>(topics[0]?.id ?? null);

  const done = topics.filter((t) => completedTopics.includes(t.id)).length;
  const percent = topics.length === 0 ? 0 : Math.round((done / topics.length) * 100);

  return (
    <div>
      <header
        className={`rounded-3xl bg-gradient-to-br ${subject.gradient} p-7 text-white shadow-lg`}
      >
        <div className="flex items-center gap-4">
          <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white/20 text-4xl backdrop-blur">
            {subject.emoji}
          </span>
          <div>
            <h1 className="text-3xl font-extrabold">{subject.name}</h1>
            <p className="mt-1 max-w-xl text-sm text-white/90">
              {subject.description}
            </p>
          </div>
        </div>
        <div className="mt-6">
          <div className="mb-1.5 flex items-center justify-between text-sm font-medium">
            <span>Прогресс изучения</span>
            <span>
              {percent}% · {done}/{topics.length} тем
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/30">
            <motion.div
              className="h-full rounded-full bg-white"
              initial={{ width: 0 }}
              animate={{ width: `${percent}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>
        </div>
      </header>

      <h2 className="mb-4 mt-8 text-xl font-bold text-slate-900">
        Темы и модули
      </h2>
      <div className="space-y-3">
        {topics.map((topic, i) => {
          const isOpen = openId === topic.id;
          const isDone = completedTopics.includes(topic.id);
          return (
            <div
              key={topic.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <button
                onClick={() => setOpenId(isOpen ? null : topic.id)}
                className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
              >
                <span className="flex items-center gap-3">
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg text-sm font-bold ${
                      isDone
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-indigo-50 text-indigo-700"
                    }`}
                  >
                    {isDone ? "✓" : i + 1}
                  </span>
                  <span className="font-semibold text-slate-800">
                    {topic.title}
                  </span>
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  className="text-slate-400"
                >
                  ▾
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-slate-100 px-5 py-4">
                      <p className="text-sm text-slate-500">{topic.summary}</p>
                      <p className="mt-1 text-xs text-slate-400">
                        ⏱️ ~{topic.readingMinutes} мин
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <Link
                          href={`/topic/${topic.id}`}
                          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
                        >
                          📖 Конспект
                        </Link>
                        <Link
                          href={`/test/${topic.testId}`}
                          className="rounded-lg border border-indigo-200 bg-white px-4 py-2 text-sm font-semibold text-indigo-700 transition-colors hover:bg-indigo-50"
                        >
                          🎯 Мини-тест
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
