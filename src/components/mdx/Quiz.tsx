"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface QuizProps {
  question: string;
  options: string[];
  /** Index of the correct option */
  answer: number;
  explanation?: string;
}

/**
 * Interactive single-question quiz embedded directly in Markdown via `<Quiz />`.
 * This component is only bundled & sent to the browser when a document actually
 * contains a `<Quiz />` tag (see `renderMarkdown` lazy import).
 */
export default function Quiz({ question, options, answer, explanation }: QuizProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const answered = selected !== null;
  const correct = selected === answer;

  return (
    <div className="not-prose my-6 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5">
      <p className="mb-4 flex items-center gap-2 font-semibold text-slate-800">
        <span className="text-lg">🧠</span> {question}
      </p>
      <div className="flex flex-col gap-2">
        {options.map((option, index) => {
          const isChosen = selected === index;
          const isAnswer = index === answer;
          let style =
            "border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50";
          if (answered && isAnswer) {
            style = "border-emerald-400 bg-emerald-50 text-emerald-800";
          } else if (answered && isChosen && !isAnswer) {
            style = "border-rose-400 bg-rose-50 text-rose-800";
          }
          return (
            <button
              key={index}
              type="button"
              disabled={answered}
              onClick={() => setSelected(index)}
              className={`flex items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition-colors disabled:cursor-default ${style}`}
            >
              <span>{option}</span>
              {answered && isAnswer && <span>✓</span>}
              {answered && isChosen && !isAnswer && <span>✕</span>}
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {answered && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 overflow-hidden"
          >
            <p
              className={`text-sm font-semibold ${
                correct ? "text-emerald-700" : "text-rose-700"
              }`}
            >
              {correct ? "Верно! 🎉" : "Не совсем так."}
            </p>
            {explanation && (
              <p className="mt-1 text-sm text-slate-600">{explanation}</p>
            )}
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="mt-3 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
            >
              Попробовать снова
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
