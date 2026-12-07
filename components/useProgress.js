"use client";
import { useEffect, useState, useCallback } from "react";
import { supabase } from "../lib/supabase";
import { recordActivity } from "./useActivity";

const KEY = "kodmaktab-progress"; // o'zgartirmang: eski progress saqlanib qoladi

let currentUser = null;
let syncedFor = null;
let started = false;

function read() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}

function write(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {}
  window.dispatchEvent(new Event("progress-change"));
}

// Kirgandan keyin: bazadagi va brauzerdagi progressni birlashtiradi
async function syncFromServer(user) {
  if (syncedFor === user.id) return;
  syncedFor = user.id;

  const { data: rows, error } = await supabase
    .from("progress")
    .select("lang, lesson");
  if (error) {
    syncedFor = null;
    return;
  }

  const merged = {};
  const onServer = new Set();
  for (const r of rows) {
    (merged[r.lang] ||= []).push(r.lesson);
    onServer.add(`${r.lang}/${r.lesson}`);
  }

  const toUpload = [];
  for (const [lang, list] of Object.entries(read())) {
    for (const lesson of list) {
      if (!onServer.has(`${lang}/${lesson}`)) {
        (merged[lang] ||= []).push(lesson);
        toUpload.push({ user_id: user.id, lang, lesson });
      }
    }
  }
  if (toUpload.length) await supabase.from("progress").upsert(toUpload);

  write(merged);
}

function start() {
  if (started || typeof window === "undefined") return;
  started = true;

  supabase.auth.getSession().then(({ data }) => {
    currentUser = data.session?.user ?? null;
    if (currentUser) syncFromServer(currentUser);
  });

  supabase.auth.onAuthStateChange((event, session) => {
    currentUser = session?.user ?? null;
    if (currentUser) {
      setTimeout(() => syncFromServer(currentUser), 0);
    } else if (event === "SIGNED_OUT") {
      syncedFor = null;
      write({}); // boshqa odam shu brauzerda ko'rmasligi uchun
    }
  });
}

export function useProgress() {
  const [progress, setProgress] = useState({});

  useEffect(() => {
    start();
    const sync = () => setProgress(read());
    sync();
    window.addEventListener("progress-change", sync);
    return () => window.removeEventListener("progress-change", sync);
  }, []);

  const toggle = useCallback(async (lang, lessonSlug) => {
    const data = read();
    const list = data[lang] || [];
    const wasDone = list.includes(lessonSlug);
    data[lang] = wasDone
      ? list.filter((s) => s !== lessonSlug)
      : [...list, lessonSlug];
    write(data);
        write(data);
    if (!wasDone) recordActivity();

    if (currentUser) {
      if (wasDone) {
        await supabase
          .from("progress")
          .delete()
          .match({ user_id: currentUser.id, lang, lesson: lessonSlug });
      } else {
        await supabase
          .from("progress")
          .upsert({ user_id: currentUser.id, lang, lesson: lessonSlug });
      }
    }
  }, []);

  return { progress, toggle };
}