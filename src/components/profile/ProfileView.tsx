"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Subject } from "@/lib/types";
import { useAuth } from "@/context/AuthContext";
import { useProgress } from "@/context/ProgressContext";
import { recommendWeakTopics, type TopicLite } from "@/lib/analytics";

export default function ProfileView({
  subjects,
  topics,
}: {
  subjects: Subject[];
  topics: TopicLite[];
}) {
  const { user } = useAuth();
  const {
    xp,
    level,
    xpIntoLevel,
    xpForLevel,
    badges,
    results,
    completedTopics,
    reset,
  } = useProgress();

  const weak = recommendWeakTopics(results, topics, completedTopics);
  const subjectName = (id: string) =>
    subjects.find((s) => s.id === id)?.name ?? "";
  const earnedBadges = badges.filter((b) => b.earned).length;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-extrabold text-slate-900">Профиль</h1>

      {/* User panel */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl bg-gradient-to-br from-indigo-600 to-blue-600 p-7 text-white shadow-lg"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white/20 text-3xl font-bold backdrop-blur">
              {(user?.displayName ?? "Г")[0].toUpperCase()}
            </span>
            <div>
              <h2 className="text-2xl font-bold">
                {user?.displayName ?? "Гость"}
              </h2>
              <p className="text-sm text-white/80">
                {user?.email ?? "Войди, чтобы сохранять прогресс на устройстве"}
              </p>
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-extrabold">{level}</div>
            <div className="text-xs uppercase tracking-wide text-white/70">
              уровень
            </div>
          </div>
        </div>

        <div className="mt-6">
          <div className="mb-1.5 flex items-center justify-between text-sm font-medium">
            <span>
              XP до {level + 1} уровня
            </span>
            <span>
              {xpIntoLevel} / {xpForLevel}
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/30">
            <motion.div
              className="h-full rounded-full bg-white"
              initial={{ width: 0 }}
              animate={{ width: `${(xpIntoLevel / xpForLevel) * 100}%` }}
              transition={{ duration: 0.8 }}
            />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3 text-center">
          <PanelStat value={xp} label="Всего XP" />
          <PanelStat value={results.length} label="Тестов пройдено" />
          <PanelStat value={completedTopics.length} label="Тем изучено" />
        </div>
      </motion.div>

      {/* Badges */}
      <section className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">Достижения</h2>
          <span className="text-sm text-slate-400">
            {earnedBadges} / {badges.length}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {badges.map((badge, i) => (
            <motion.div
              key={badge.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className={`rounded-2xl border p-4 text-center ${
                badge.earned
                  ? "border-indigo-200 bg-white shadow-sm"
                  : "border-slate-200 bg-slate-50 opacity-60"
              }`}
            >
              <div
                className={`mx-auto grid h-12 w-12 place-items-center rounded-xl text-2xl ${
                  badge.earned ? "bg-indigo-50" : "grayscale"
                }`}
              >
                {badge.earned ? badge.emoji : "🔒"}
              </div>
              <h3 className="mt-2 text-sm font-bold text-slate-800">
                {badge.title}
              </h3>
              <p className="mt-0.5 text-xs text-slate-400">{badge.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Smart recommendations */}
      <section className="mt-8">
        <h2 className="mb-1 text-xl font-bold text-slate-900">
          Твои слабые места
        </h2>
        <p className="mb-4 text-sm text-slate-500">
          Smart Recommendations: темы, которые стоит повторить.
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          {weak.map((t) => (
            <Link
              key={t.id}
              href={`/topic/${t.id}`}
              className="group rounded-2xl border border-amber-200 bg-amber-50 p-4 transition-shadow hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="text-xl">📌</span>
                <span className="text-xs font-medium text-amber-700">
                  {subjectName(t.subjectId)}
                </span>
              </div>
              <h3 className="mt-2 font-bold text-slate-900 group-hover:text-amber-800">
                {t.title}
              </h3>
              <p className="mt-0.5 text-xs text-amber-700">{t.reason}</p>
            </Link>
          ))}
        </div>
      </section>

      <div className="mt-10 border-t border-slate-200 pt-6">
        <button
          onClick={reset}
          className="text-sm font-medium text-slate-400 hover:text-rose-600"
        >
          Сбросить прогресс
        </button>
      </div>
    </div>
  );
}

function PanelStat({ value, label }: { value: number; label: string }) {
  return (
    <div className="rounded-xl bg-white/15 py-3 backdrop-blur">
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-xs text-white/70">{label}</div>
    </div>
  );
}
