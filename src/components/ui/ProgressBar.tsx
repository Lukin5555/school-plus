"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  /** 0 - 100 */
  value: number;
  className?: string;
  gradient?: string;
  height?: string;
}

export default function ProgressBar({
  value,
  className = "",
  gradient = "from-indigo-500 to-blue-500",
  height = "h-2",
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div
      className={`w-full overflow-hidden rounded-full bg-slate-200 ${height} ${className}`}
    >
      <motion.div
        className={`h-full rounded-full bg-gradient-to-r ${gradient}`}
        initial={{ width: 0 }}
        animate={{ width: `${clamped}%` }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
    </div>
  );
}
