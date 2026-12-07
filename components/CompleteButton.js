"use client";
import { useProgress } from "./useProgress";

export default function CompleteButton({ lang, lessonSlug }) {
  const { progress, toggle } = useProgress();
  const done = (progress[lang] || []).includes(lessonSlug);

  return (
    <button
      onClick={() => toggle(lang, lessonSlug)}
      className={
        done
          ? "mt-8 rounded-lg border border-emerald-500 bg-emerald-500/10 px-5 py-2.5 font-semibold text-emerald-400"
          : "mt-8 rounded-lg border border-slate-700 px-5 py-2.5 font-semibold hover:border-emerald-500"
      }
    >
     {done ? "✓ Tugatildi (+10 XP)" : "Darsni tugatdim (+10 XP)"}
    </button>
  );
}