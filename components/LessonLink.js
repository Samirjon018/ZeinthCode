"use client";
import Link from "next/link";
import { useProgress } from "./useProgress";

export default function LessonLink({ lang, lesson, index }) {
  const { progress } = useProgress();
  const done = (progress[lang] || []).includes(lesson.slug);

  return (
    <Link
      href={`/languages/${lang}/${lesson.slug}`}
      className="flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-900 p-4 transition hover:border-emerald-500"
    >
      <span
        className={
          done
            ? "flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500 font-bold text-slate-950"
            : "flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/10 font-bold text-emerald-400"
        }
      >
        {done ? "✓" : index + 1}
      </span>
      <span className="font-medium">{lesson.title}</span>
    </Link>
  );
}