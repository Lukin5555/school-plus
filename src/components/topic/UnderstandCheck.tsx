"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { QuizQuestion } from "@/lib/types";

export default function UnderstandCheck({
  questions,
}: {
  questions: QuizQuestion[];
}) {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  if (questions.length === 0) return null;

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter(
    (q) => answers[q.id] === q.correctIndex,
  ).length;
  const allAnswered = answeredCount === questions.length;

  return (
    <section className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <span>✅</span> Понял?
        </h2>
        <span className="text-sm font-medium text-slate-500">
          {answeredCount} / {questions.length}
        </span>
      </div>
      <p className="mb-4 text-sm text-slate-500">
        3 быстрых вопроса для самопроверки с мгновенным фидбеком.
      </p>

      <div className="flex flex-col gap-5">
        {questions.map((q, qi) => {
          const chosen = answers[q.id];
          const answered = chosen !== undefined;
          return (
            <div key={q.id}>
              <p className="mb-2 font-medium text-slate-800">
                {qi + 1}. {q.text}
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, oi) => {
                  const isChosen = chosen === oi;
                  const isCorrect = oi === q.correctIndex;
                  let style =
                    "border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50";
                  if (answered && isCorrect)
                    style = "border-emerald-400 bg-emerald-50 text-emerald-800";
                  else if (answered && isChosen && !isCorrect)
                    style = "border-rose-400 bg-rose-50 text-rose-800";
                  return (
                    <button
                      key={oi}
                      type="button"
                      disabled={answered}
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [q.id]: oi }))
                      }
                      className={`rounded-xl border px-3 py-2 text-left text-sm font-medium transition-colors disabled:cursor-default ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              <AnimatePresence>
                {answered && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-2 overflow-hidden text-sm text-slate-600"
                  >
                    <span
                      className={
                        chosen === q.correctIndex
                          ? "font-semibold text-emerald-700"
                          : "font-semibold text-rose-700"
                      }
                    >
                      {chosen === q.correctIndex ? "Верно. " : "Неверно. "}
                    </span>
                    {q.explanation}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      <AnimatePresence>
        {allAnswered && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-5 rounded-xl bg-indigo-50 p-4 text-center text-sm font-semibold text-indigo-800"
          >
            Результат: {correctCount} из {questions.length} правильно
            {correctCount === questions.length
              ? " — отлично! 🎉"
              : " — повтори конспект и попробуй полный тест."}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
