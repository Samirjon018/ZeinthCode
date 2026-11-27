"use client";
import { useProgress } from "./useProgress";

export default function CardProgress({ lang, total }) {
  const { progress } = useProgress();
  const done = (progress[lang] || []).length;
  const percent = total ? Math.round((done / total) * 100) : 0;

  return (
    <div className="mt-3">
      <div className="h-1.5 w-full rounded-full bg-slate-800">
        <div
          className="h-1.5 rounded-full bg-emerald-500 transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="mt-1 text-xs text-slate-500">
        {done} / {total} dars
      </p>
    </div>
  );
}