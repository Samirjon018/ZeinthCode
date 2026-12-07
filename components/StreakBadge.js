"use client";
import { useActivity } from "./useActivity";

export default function StreakBadge() {
  const { streak } = useActivity();
  if (!streak) return null;

  return (
    <span
      title="Ketma-ket o'qigan kunlaringiz"
      className="rounded-full border border-orange-500/40 bg-orange-500/10 px-3 py-1 text-sm font-semibold text-orange-300"
    >
      🔥 {streak}
    </span>
  );
}