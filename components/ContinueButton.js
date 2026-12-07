"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { languages } from "../data/languages";
import { lessons } from "../data/lessons";

const KEY = "zeinth-last-lesson";
const style =
  "rounded-lg border border-slate-700 px-6 py-3 font-semibold hover:border-emerald-500";

export default function ContinueButton() {
  const [last, setLast] = useState(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      if (!saved) return;
      const lang = languages.find((l) => l.slug === saved.lang);
      const lesson = (lessons[saved.lang] || []).find(
        (l) => l.slug === saved.lesson
      );
      if (lang && lesson) setLast({ lang, lesson });
    } catch {}
  }, []);

  if (!last) {
    return (
      <Link href="/languages/html/html-nima" className={style}>
        Birinchi dars
      </Link>
    );
  }

  return (
    <Link
      href={`/languages/${last.lang.slug}/${last.lesson.slug}`}
      className={style}
    >
      ▶ Davom etish: {last.lang.name}, {last.lesson.title}
    </Link>
  );
}