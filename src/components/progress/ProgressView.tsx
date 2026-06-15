"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Subject } from "@/lib/types";
import { useProgress } from "@/context/ProgressContext";
import {
  subjectProgress,
  weeklyActivity,
  recommendWeakTopics,
  type TopicLite,
} from "@/lib/analytics";

export default function ProgressView({
  subjects,
  topics,
}: {
  subjects: Subject[];
  topics: TopicLite[];
}) {
  const { results, completedTopics, xp } = useProgress();
  const activity = weeklyActivity(results);
  const maxXp = Math.max(1, ...activity.map((d) => d.xp));
  const weak = recommendWeakTopics(results, topics, completedTopics, 3);
  const subjectName = (id: string) =>
    subjects.find((s) => s.id === id)?.name ?? "";

  const avgScore =
    results.length === 0
      ? 0
      : Math.round(
          results.reduce((s, r) => s + r.percent, 0) / results.length,
        );

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="mb-1 text-3xl font-extrabold text-slate-900">Аналитика</h1>
      <p className="mb-8 text-slate-500">
        Отслеживай прогресс по предметам и свою активность.
      </p>

      <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <SummaryCard value={`${xp}`} label="Всего XP" emoji="⭐" />
        <SummaryCard value={`${results.length}`} label="Тестов" emoji="🎯" />
        <SummaryCard
          value={`${completedTopics.length}`}
          label="Тем изучено"
          emoji="📚"
        />
        <SummaryCard value={`${avgScore}%`} label="Средний балл" emoji="📈" />
      </div>

      {/* Subject progress bars */}
      <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-lg font-bold text-slate-900">
          Прогресс по предметам
        </h2>
        <div className="space-y-4">
          {subjects.map((subject) => {
            const percent = subjectProgress(subject, completedTopics);
            return (
              <div key={subject.id}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-700">
                    {subject.emoji} {subject.name}
                  </span>
                  <span className="font-semibold text-slate-500">{percent}%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    className={`h-full rounded-full bg-gradient-to-r ${subject.gradient}`}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${percent}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Weekly activity */}
      <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-lg font-bold text-slate-900">
          Активность за неделю
        </h2>
        <div className="flex h-44 items-end justify-between gap-2">
          {activity.map((day, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-2">
              <div className="flex h-32 w-full items-end justify-center">
                <motion.div
                  className="w-full max-w-10 rounded-t-lg bg-gradient-to-t from-indigo-500 to-blue-400"
                  initial={{ height: 0 }}
                  whileInView={{ height: `${(day.xp / maxXp) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.06 }}
                  title={`${day.xp} XP · ${day.tests} тест(ов)`}
                />
              </div>
              <span className="text-xs font-medium text-slate-400">
                {day.label}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-slate-400">
          Высота столбца — заработанный за день XP
        </p>
      </section>

      {/* Weak spots */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-1 text-lg font-bold text-slate-900">
          Рекомендуем повторить
        </h2>
        <p className="mb-4 text-sm text-slate-500">
          Топ-3 темы на основе твоих ошибок.
        </p>
        <div className="space-y-2">
          {weak.map((t, i) => (
            <Link
              key={t.id}
              href={`/topic/${t.id}`}
              className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 transition-colors hover:bg-indigo-50"
            >
              <span className="flex items-center gap-3">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-amber-100 text-sm font-bold text-amber-700">
                  {i + 1}
                </span>
                <span className="font-medium text-slate-800">{t.title}</span>
              </span>
              <span className="text-xs text-slate-400">
                {subjectName(t.subjectId)} · {t.reason}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function SummaryCard({
  value,
  label,
  emoji,
}: {
  value: string;
  label: string;
  emoji: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="text-2xl">{emoji}</div>
      <div className="mt-1 text-2xl font-extrabold text-slate-900">{value}</div>
      <div className="text-xs text-slate-400">{label}</div>
    </div>
  );
}
