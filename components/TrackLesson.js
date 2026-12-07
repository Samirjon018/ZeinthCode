"use client";
import { useEffect } from "react";

export const LAST_LESSON_KEY = "zeinth-last-lesson";

export default function TrackLesson({ lang, lesson }) {
  useEffect(() => {
    try {
      localStorage.setItem(LAST_LESSON_KEY, JSON.stringify({ lang, lesson }));
    } catch {}
  }, [lang, lesson]);

  return null;
}