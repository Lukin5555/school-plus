"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";

interface CommentNode {
  id: string;
  author: string;
  text: string;
  date: string;
  parentId: string | null;
}

function storageKey(topicId: string) {
  return `schoolplus.comments.${topicId}`;
}

const SEED: Omit<CommentNode, "id">[] = [
  {
    author: "Айгерим",
    text: "Спасибо, наконец-то понятно объяснили! 🙌",
    date: new Date(Date.now() - 86400000).toISOString(),
    parentId: null,
  },
];

export default function Comments({ topicId }: { topicId: string }) {
  const { user } = useAuth();
  const [comments, setComments] = useState<CommentNode[]>([]);
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const idCounter = useRef(0);

  useEffect(() => {
    let initial: CommentNode[] = [];
    try {
      const stored = localStorage.getItem(storageKey(topicId));
      initial = stored
        ? (JSON.parse(stored) as CommentNode[])
        : SEED.map((c, i) => ({ ...c, id: `seed-${i}` }));
    } catch {
      initial = [];
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setComments(initial);
  }, [topicId]);

  function persist(next: CommentNode[]) {
    setComments(next);
    try {
      localStorage.setItem(storageKey(topicId), JSON.stringify(next));
    } catch {
      // ignore
    }
  }

  function authorName(fallback: string) {
    return user?.displayName || fallback || "Гость";
  }

  function addComment(parentId: string | null, body: string, who: string) {
    const trimmed = body.trim();
    if (!trimmed) return;
    const node: CommentNode = {
      id: `c-${idCounter.current++}-${comments.length}`,
      author: authorName(who),
      text: trimmed,
      date: new Date().toISOString(),
      parentId,
    };
    persist([...comments, node]);
  }

  function renderTree(parentId: string | null, depth = 0) {
    const nodes = comments.filter((c) => c.parentId === parentId);
    if (nodes.length === 0) return null;
    return (
      <div className={depth > 0 ? "mt-3 space-y-3 border-l-2 border-slate-100 pl-4" : "space-y-3"}>
        {nodes.map((node) => (
          <div key={node.id}>
            <div className="rounded-xl bg-slate-50 p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-slate-800">
                  {node.author}
                </span>
                <span className="text-xs text-slate-400">
                  {new Date(node.date).toLocaleDateString("ru-RU", {
                    day: "numeric",
                    month: "short",
                  })}
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-600">{node.text}</p>
              <button
                onClick={() =>
                  setReplyTo(replyTo === node.id ? null : node.id)
                }
                className="mt-1 text-xs font-medium text-indigo-600 hover:text-indigo-800"
              >
                Ответить
              </button>
              <AnimatePresence>
                {replyTo === node.id && (
                  <motion.form
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    onSubmit={(e) => {
                      e.preventDefault();
                      addComment(node.id, replyText, "Гость");
                      setReplyText("");
                      setReplyTo(null);
                    }}
                    className="mt-2 flex gap-2 overflow-hidden"
                  >
                    <input
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder="Ваш ответ…"
                      className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-sm focus:border-indigo-400 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-indigo-700"
                    >
                      Отправить
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
            {renderTree(node.id, depth + 1)}
          </div>
        ))}
      </div>
    );
  }

  const rootCount = comments.length;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900">
        <span>💬</span> Комментарии
        <span className="text-sm font-normal text-slate-400">({rootCount})</span>
      </h2>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          addComment(null, text, name);
          setText("");
        }}
        className="mb-6 flex flex-col gap-2"
      >
        {!user && (
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ваше имя (необязательно)"
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-400 focus:outline-none"
          />
        )}
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Поделитесь мыслями или задайте вопрос…"
          rows={3}
          className="resize-none rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-400 focus:outline-none"
        />
        <button
          type="submit"
          className="self-end rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
        >
          Оставить комментарий
        </button>
      </form>

      {rootCount === 0 ? (
        <p className="text-sm text-slate-400">
          Пока нет комментариев. Будьте первым!
        </p>
      ) : (
        renderTree(null)
      )}
    </section>
  );
}
