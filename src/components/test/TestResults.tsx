"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Test } from "@/lib/types";

interface ResultData {
  score: number;
  total: number;
  percent: number;
  xpEarned: number;
  wrongQuestionIds: string[];
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m > 0 ? `${m} мин ${s} с` : `${s} с`;
}

export default function TestResults({
  test,
  answers,
  result,
  timeSpent,
  onRetry,
}: {
  test: Test;
  answers: Record<string, number>;
  result: ResultData;
  timeSpent: number;
  onRetry: () => void;
}) {
  const wrong = test.questions.filter((q) =>
    result.wrongQuestionIds.includes(q.id),
  );
  const passed = result.percent >= 60;
  const circumference = 2 * Math.PI * 52;

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm"
      >
        <p className="text-sm font-medium text-slate-400">Результат теста</p>
        <h1 className="mt-1 text-2xl font-extrabold text-slate-900">
          {test.title}
        </h1>

        <div className="relative mx-auto mt-6 h-32 w-32">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="12"
            />
            <motion.circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke={passed ? "#10b981" : "#f43f5e"}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{
                strokeDashoffset:
                  circumference - (circumference * result.percent) / 100,
              }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </svg>
          <div className="absolute inset-0 grid place-items-center">
            <div>
              <div className="text-3xl font-extrabold text-slate-900">
                {result.percent}%
              </div>
              <div className="text-xs text-slate-400">правильно</div>
            </div>
          </div>
        </div>

        <p className="mt-3 font-semibold text-slate-700">
          {passed ? "Отличная работа! 🎉" : "Есть над чем поработать 💪"}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat label="Баллы" value={`${result.score}/${result.total}`} />
          <Stat label="Правильно" value={`${result.percent}%`} />
          <Stat label="Время" value={formatDuration(timeSpent)} />
          <Stat label="Получено XP" value={`+${result.xpEarned}`} accent />
        </div>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            onClick={onRetry}
            className="rounded-xl border border-slate-200 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            Пройти заново
          </button>
          {test.topicId && (
            <Link
              href={`/topic/${test.topicId}`}
              className="rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
            >
              Вернуться к конспекту
            </Link>
          )}
          <Link
            href="/tests"
            className="rounded-xl border border-slate-200 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            К списку тестов
          </Link>
        </div>
      </motion.div>

      {/* Работа над ошибками */}
      <section className="mt-8">
        <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-slate-900">
          <span>🔧</span> Работа над ошибками
        </h2>
        {wrong.length === 0 ? (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center text-emerald-800">
            Ни одной ошибки — безупречно! 🌟
          </div>
        ) : (
          <div className="space-y-4">
            {wrong.map((q) => {
              const chosen = answers[q.id];
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <p className="font-semibold text-slate-900">{q.text}</p>
                  <div className="mt-3 space-y-1.5 text-sm">
                    <p className="text-rose-700">
                      <span className="font-medium">Твой ответ:</span>{" "}
                      {chosen !== undefined ? q.options[chosen] : "нет ответа"} ✕
                    </p>
                    <p className="text-emerald-700">
                      <span className="font-medium">Правильный ответ:</span>{" "}
                      {q.options[q.correctIndex]} ✓
                    </p>
                  </div>
                  <div className="mt-3 rounded-xl bg-indigo-50 p-3 text-sm text-indigo-900">
                    <span className="font-semibold">Объяснение: </span>
                    {q.explanation}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

function Stat({
  label,
  value,
  accent = false,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`rounded-xl p-3 ${accent ? "bg-amber-50" : "bg-slate-50"}`}
    >
      <div
        className={`text-lg font-bold ${accent ? "text-amber-700" : "text-slate-900"}`}
      >
        {value}
      </div>
      <div className="text-xs text-slate-400">{label}</div>
    </div>
  );
}
