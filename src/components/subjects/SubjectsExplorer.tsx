"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Subject, SubjectCategory } from "@/lib/types";
import SubjectCard from "@/components/SubjectCard";

interface TopicIndexItem {
  id: string;
  title: string;
  summary: string;
  subjectId: string;
}

type Filter = "all" | SubjectCategory;

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "Все" },
  { value: "technical", label: "Технические" },
  { value: "humanities", label: "Гуманитарные" },
];

export default function SubjectsExplorer({
  subjects,
  topics,
}: {
  subjects: Subject[];
  topics: TopicIndexItem[];
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const normalized = query.trim().toLowerCase();

  const filteredSubjects = useMemo(() => {
    return subjects.filter((s) => {
      const byCategory = filter === "all" || s.category === filter;
      const byQuery =
        normalized === "" ||
        s.name.toLowerCase().includes(normalized) ||
        s.description.toLowerCase().includes(normalized);
      return byCategory && byQuery;
    });
  }, [subjects, filter, normalized]);

  const matchingTopics = useMemo(() => {
    if (normalized === "") return [];
    return topics.filter(
      (t) =>
        t.title.toLowerCase().includes(normalized) ||
        t.summary.toLowerCase().includes(normalized),
    );
  }, [topics, normalized]);

  const subjectName = (id: string) =>
    subjects.find((s) => s.id === id)?.name ?? "";

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-md">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            🔍
          </span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск по предметам и темам…"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm shadow-sm focus:border-indigo-400 focus:outline-none"
          />
        </div>
        <div className="flex gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                filter === f.value
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {normalized !== "" && (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-sm font-semibold text-slate-500">
            Найденные темы ({matchingTopics.length})
          </h2>
          {matchingTopics.length === 0 ? (
            <p className="mt-2 text-sm text-slate-400">
              По запросу «{query}» темы не найдены.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-slate-100">
              {matchingTopics.map((t) => (
                <li key={t.id}>
                  <Link
                    href={`/topic/${t.id}`}
                    className="flex items-center justify-between py-2.5 text-sm hover:text-indigo-600"
                  >
                    <span className="font-medium text-slate-800">{t.title}</span>
                    <span className="text-xs text-slate-400">
                      {subjectName(t.subjectId)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredSubjects.map((subject) => (
          <SubjectCard key={subject.id} subject={subject} />
        ))}
      </motion.div>

      {filteredSubjects.length === 0 && (
        <p className="mt-10 text-center text-slate-400">
          Предметы не найдены. Попробуй изменить запрос или фильтр.
        </p>
      )}
    </div>
  );
}
