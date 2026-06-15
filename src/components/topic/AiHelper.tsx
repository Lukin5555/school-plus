"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  role: "user" | "ai";
  text: string;
}

interface AiHelperProps {
  topicTitle: string;
  summary: string;
}

function buildMockReply(topicTitle: string, summary: string, question: string): string {
  const q = question.toLowerCase();
  if (q.includes("пример") || q.includes("задач")) {
    return `Конечно! Разберём «${topicTitle}» на примере. Возьми простое условие и применяй определения шаг за шагом: выпиши известные величины, подбери подходящую формулу и аккуратно подставь числа. В конспекте выше есть готовый разбор — повтори его и попробуй заменить числа своими.`;
  }
  if (q.includes("зачем") || q.includes("для чего") || q.includes("пригод")) {
    return `Тема «${topicTitle}» нужна, чтобы понимать более сложные разделы и решать практические задачи. ${summary} Без этой базы дальше будет сложнее, поэтому стоит разобраться сейчас.`;
  }
  if (q.includes("коротк") || q.includes("проще") || q.includes("суть")) {
    return `Если совсем просто: ${summary} Главное — запомнить ключевые определения и одну-две основные формулы, а остальное выводится из них.`;
  }
  return `Хороший вопрос про «${topicTitle}»! ${summary} Давай разберём по шагам: сначала вспомним определение, затем основную формулу, а потом применим её. Если что-то осталось непонятным — спроси про конкретный пример, и я покажу решение.`;
}

export default function AiHelper({ topicTitle, summary }: AiHelperProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  function openHelper() {
    setOpen(true);
    if (messages.length === 0) {
      setMessages([
        {
          role: "ai",
          text: `Привет! Я объясню тему «${topicTitle}» простыми словами. ${summary} Спроси что угодно — например, «приведи пример» или «объясни короче».`,
        },
      ]);
    }
  }

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: buildMockReply(topicTitle, summary, trimmed) },
      ]);
      setTyping(false);
    }, 700);
  }

  const suggestions = ["Приведи пример", "Зачем это нужно?", "Объясни короче"];

  return (
    <section className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 to-blue-50 p-6">
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <span>🤖</span> AI-помощник
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Не понял тему? Попроси объяснить её простыми словами.
          </p>
        </div>
        {!open && (
          <button
            onClick={openHelper}
            className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
          >
            🤖 Объясни тему
          </button>
        )}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 overflow-hidden"
          >
            <div className="max-h-80 overflow-y-auto rounded-xl border border-indigo-100 bg-white p-4 scrollbar-thin">
              <div className="flex flex-col gap-3">
                {messages.map((m, i) => (
                  <div
                    key={i}
                    className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-sm ${
                        m.role === "user"
                          ? "bg-indigo-600 text-white"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                ))}
                {typing && (
                  <div className="flex justify-start">
                    <div className="rounded-2xl bg-slate-100 px-3.5 py-2 text-sm text-slate-500">
                      печатает…
                    </div>
                  </div>
                )}
                <div ref={endRef} />
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="rounded-full border border-indigo-200 bg-white px-3 py-1 text-xs font-medium text-indigo-700 transition-colors hover:bg-indigo-50"
                >
                  {s}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="mt-3 flex gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Задай вопрос по теме…"
                className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-indigo-400 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
              >
                ➤
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
