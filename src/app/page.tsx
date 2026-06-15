import Link from "next/link";
import { subjects } from "@/content/subjects";
import SubjectCard from "@/components/SubjectCard";
import StartRandomTestButton from "@/components/StartRandomTestButton";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

const ADVANTAGES = [
  {
    emoji: "📝",
    title: "Краткие конспекты",
    text: "Только суть темы — с формулами, примерами и понятными объяснениями.",
  },
  {
    emoji: "🎯",
    title: "Тесты как в ЕНТ",
    text: "Реалистичные тесты с таймером, картой вопросов и подсчётом баллов.",
  },
  {
    emoji: "💡",
    title: "Объяснение ошибок",
    text: "После теста — разбор каждой ошибки с развёрнутым объяснением.",
  },
  {
    emoji: "✨",
    title: "Удобный интерфейс",
    text: "Плавные анимации, тёмный акцент и приятная навигация на любом устройстве.",
  },
];

export default function Home() {
  const popular = subjects.slice(0, 5);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-indigo-50 via-white to-slate-50" />
        <div className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-indigo-200/40 blur-3xl" />
        <div className="absolute -left-24 top-32 -z-10 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:py-28">
          <RevealOnScroll>
            <span className="inline-block rounded-full border border-indigo-200 bg-white/70 px-4 py-1.5 text-sm font-medium text-indigo-700">
              Образовательная платформа нового поколения
            </span>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold leading-tight text-slate-900 sm:text-6xl">
              School+ — Конспекты, тесты и объяснения по{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
                всем предметам
              </span>
            </h1>
          </RevealOnScroll>
          <RevealOnScroll delay={0.2}>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
              Учись эффективно: краткие конспекты, интерактивные тесты и AI-помощник,
              который объяснит любую тему простыми словами.
            </p>
          </RevealOnScroll>
          <RevealOnScroll delay={0.3}>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/subjects"
                className="w-full rounded-xl bg-indigo-600 px-7 py-3 text-base font-semibold text-white shadow-lg shadow-indigo-200 transition-transform hover:-translate-y-0.5 hover:bg-indigo-700 sm:w-auto"
              >
                Выбери предмет
              </Link>
              <StartRandomTestButton className="w-full rounded-xl border border-slate-200 bg-white px-7 py-3 text-base font-semibold text-slate-700 shadow-sm transition-transform hover:-translate-y-0.5 hover:border-indigo-300 sm:w-auto">
                Начать тест
              </StartRandomTestButton>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Advantages */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <RevealOnScroll>
          <h2 className="text-center text-3xl font-bold text-slate-900">
            Почему School+
          </h2>
        </RevealOnScroll>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ADVANTAGES.map((adv, i) => (
            <RevealOnScroll key={adv.title} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-indigo-50 text-2xl">
                  {adv.emoji}
                </div>
                <h3 className="mt-4 font-bold text-slate-900">{adv.title}</h3>
                <p className="mt-1 text-sm text-slate-500">{adv.text}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Popular subjects */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <RevealOnScroll>
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">
                Популярные предметы
              </h2>
              <p className="mt-2 text-slate-500">
                Начни с одного из самых востребованных направлений.
              </p>
            </div>
            <Link
              href="/subjects"
              className="hidden text-sm font-semibold text-indigo-600 hover:text-indigo-800 sm:block"
            >
              Все предметы →
            </Link>
          </div>
        </RevealOnScroll>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {popular.map((subject, i) => (
            <RevealOnScroll key={subject.id} delay={i * 0.06}>
              <SubjectCard subject={subject} />
            </RevealOnScroll>
          ))}
        </div>
      </section>
    </div>
  );
}
