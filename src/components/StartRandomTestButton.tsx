"use client";

import { useRouter } from "next/navigation";
import { tests } from "@/content/quizzes";

export default function StartRandomTestButton({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const router = useRouter();

  function startRandom() {
    const test = tests[Math.floor(Math.random() * tests.length)];
    router.push(`/test/${test.id}`);
  }

  return (
    <button type="button" onClick={startRandom} className={className}>
      {children}
    </button>
  );
}
