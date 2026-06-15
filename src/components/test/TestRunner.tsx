"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Test } from "@/lib/types";
import { useProgress } from "@/context/ProgressContext";
import TestResults from "@/components/test/TestResults";

type Phase = "intro" | "running" | "results";

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function TestRunner({ test }: { test: Test }) {
  const { addResult } = useProgress();
  const [phase, setPhase] = useState<Phase>("intro");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [timeLeft, setTimeLeft] = useState(test.durationSec);
  const [timeSpent, setTimeSpent] = useState(0);
  const savedRef = useRef(false);

  const question = test.questions[current];
  const answeredCount = Object.keys(answers).length;

  const finish = useCallback(() => {
    setPhase("results");
  }, []);

  // countdown timer
  useEffect(() => {
    if (phase !== "running") return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          finish();
          return 0;
        }
        return prev - 1;
      });
      setTimeSpent((t) => t + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [phase, finish]);

  const result = useMemo(() => {
    const wrongQuestionIds: string[] = [];
    let score = 0;
    for (const q of test.questions) {
      if (answers[q.id] === q.correctIndex) score += 1;
      else wrongQuestionIds.push(q.id);
    }
    const total = test.questions.length;
    const percent = total === 0 ? 0 : Math.round((score / total) * 100);
    const xpEarned = Math.round((test.xpReward * score) / Math.max(1, total));
    return { score, total, percent, xpEarned, wrongQuestionIds };
  }, [answers, test]);

  // persist result once when entering results phase
  useEffect(() => {
    if (phase !== "results" || savedRef.current) return;
    savedRef.current = true;
    addResult({
      testId: test.id,
      subjectId: test.subjectId,
      topicId: test.topicId,
      title: test.title,
      score: result.score,
      total: result.total,
      percent: result.percent,
      timeSpentSec: timeSpent,
      xpEarned: result.xpEarned,
      wrongQuestionIds: result.wrongQuestionIds,
      date: new Date().toISOString(),
    });
  }, [phase, addResult, test, result, timeSpent]);

  function select(optionIndex: number) {
    setAnswers((prev) => ({ ...prev, [question.id]: optionIndex }));
  }

  if (phase === "intro") {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-indigo-50 text-3xl">
          🎯
        </div>
        <h1 className="mt-4 text-2xl font-extrabold text-slate-900">
          {test.title}
        </h1>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-sm font-medium text-slate-600">
          <span className="rounded-full bg-slate-100 px-3 py-1.5">
            {test.questions.length} вопросов
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1.5">
            ⏱️ {Math.round(test.durationSec / 60)} мин
          </span>
          <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-700">
            +{test.xpReward} XP
          </span>
        </div>
        <p className="mx-auto mt-5 max-w-md text-sm text-slate-500">
          Запустится таймер обратного отсчёта. Можно пропускать вопросы и
          возвращаться к ним через карту вопросов. Удачи!
        </p>
        <button
          onClick={() => setPhase("running")}
          className="mt-6 rounded-xl bg-indigo-600 px-8 py-3 font-semibold text-white shadow-lg shadow-indigo-200 transition-transform hover:-translate-y-0.5 hover:bg-indigo-700"
        >
          Начать тест
        </button>
      </div>
    );
  }

  if (phase === "results") {
    return (
      <TestResults
        test={test}
        answers={answers}
        result={result}
        timeSpent={timeSpent}
        onRetry={() => {
          savedRef.current = false;
          setAnswers({});
          setCurrent(0);
          setTimeLeft(test.durationSec);
          setTimeSpent(0);
          setPhase("intro");
        }}
      />
    );
  }

  // running
  const progressPercent = ((current + 1) / test.questions.length) * 100;
  const lowTime = timeLeft <= 30;

  return (
    <div>
      {/* Strip progress + timer */}
      <div className="mb-5 flex items-center gap-4">
        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-200">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-blue-500"
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <span
          className={`rounded-lg px-3 py-1.5 text-sm font-bold tabular-nums ${
            lowTime
              ? "animate-pulse bg-rose-100 text-rose-700"
              : "bg-slate-100 text-slate-700"
          }`}
        >
          ⏱️ {formatTime(timeLeft)}
        </span>
      </div>

      {/* Question map */}
      <div className="mb-5 flex flex-wrap gap-2">
        {test.questions.map((q, i) => {
          const isAnswered = answers[q.id] !== undefined;
          const isCurrent = i === current;
          return (
            <button
              key={q.id}
              onClick={() => setCurrent(i)}
              className={`h-9 w-9 rounded-lg text-sm font-semibold transition-colors ${
                isCurrent
                  ? "bg-indigo-600 text-white ring-2 ring-indigo-300"
                  : isAnswered
                    ? "bg-indigo-100 text-indigo-700"
                    : "bg-white text-slate-500 ring-1 ring-slate-200 hover:bg-slate-50"
              }`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>

      {/* Question card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25 }}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <p className="text-sm font-medium text-slate-400">
            Вопрос {current + 1} из {test.questions.length}
          </p>
          <h2 className="mt-1 text-lg font-bold text-slate-900">
            {question.text}
          </h2>
          <div className="mt-5 grid gap-2.5">
            {question.options.map((opt, oi) => {
              const chosen = answers[question.id] === oi;
              return (
                <button
                  key={oi}
                  onClick={() => select(oi)}
                  className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${
                    chosen
                      ? "border-indigo-500 bg-indigo-50 text-indigo-800"
                      : "border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/50"
                  }`}
                >
                  <span
                    className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border text-xs ${
                      chosen
                        ? "border-indigo-500 bg-indigo-500 text-white"
                        : "border-slate-300 text-slate-400"
                    }`}
                  >
                    {String.fromCharCode(65 + oi)}
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="mt-5 flex items-center justify-between gap-3">
        <button
          onClick={() => setCurrent((c) => Math.max(0, c - 1))}
          disabled={current === 0}
          className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-40"
        >
          ← Назад
        </button>

        <span className="text-sm text-slate-400">
          Отвечено: {answeredCount}/{test.questions.length}
        </span>

        {current < test.questions.length - 1 ? (
          <button
            onClick={() => setCurrent((c) => Math.min(test.questions.length - 1, c + 1))}
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
          >
            {answers[question.id] === undefined ? "Пропустить" : "Далее"} →
          </button>
        ) : (
          <button
            onClick={finish}
            className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
          >
            Завершить ✓
          </button>
        )}
      </div>

      <button
        onClick={finish}
        className="mx-auto mt-6 block text-sm font-medium text-slate-400 hover:text-indigo-600"
      >
        Завершить тест досрочно
      </button>
    </div>
  );
}
