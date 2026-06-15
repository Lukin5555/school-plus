import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-slate-500 sm:flex-row">
        <div className="flex items-center gap-2 font-bold text-slate-700">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-indigo-600 to-blue-600 text-white">
            S
          </span>
          School+
        </div>
        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <Link href="/subjects" className="hover:text-indigo-600">
            Предметы
          </Link>
          <Link href="/tests" className="hover:text-indigo-600">
            Тесты
          </Link>
          <Link href="/progress" className="hover:text-indigo-600">
            Прогресс
          </Link>
          <Link href="/profile" className="hover:text-indigo-600">
            Профиль
          </Link>
        </nav>
        <p>© {new Date().getFullYear()} School+ · Прототип</p>
      </div>
    </footer>
  );
}
