"use client";
import { useEffect, useState, useCallback } from "react";

const KEY = "Zeinth Code-progress";

function read() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}

export function useProgress() {
  const [progress, setProgress] = useState({});

  useEffect(() => {
    const sync = () => setProgress(read());
    sync();
    window.addEventListener("progress-change", sync);
    return () => window.removeEventListener("progress-change", sync);
  }, []);

  const toggle = useCallback((lang, lessonSlug) => {
    const data = read();
    const list = data[lang] || [];
    data[lang] = list.includes(lessonSlug)
      ? list.filter((s) => s !== lessonSlug)
      : [...list, lessonSlug];
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch {}
    window.dispatchEvent(new Event("progress-change"));
  }, []);

  return { progress, toggle };
}