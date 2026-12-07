"use client";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const KEY = "zeinth-days";

let currentUser = null;
let syncedFor = null;
let started = false;

// Mahalliy sana: YYYY-MM-DD
const fmt = (d) => d.toLocaleDateString("sv-SE");

function read() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

function write(days) {
  try {
    localStorage.setItem(KEY, JSON.stringify(days));
  } catch {}
  window.dispatchEvent(new Event("activity-change"));
}

function calcStreak(days) {
  const set = new Set(days);
  const d = new Date();
  if (!set.has(fmt(d))) d.setDate(d.getDate() - 1); // bugun hali o'qimagan bo'lsa, kechadan sanaladi
  let n = 0;
  while (set.has(fmt(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

async function syncFromServer(user) {
  if (syncedFor === user.id) return;
  syncedFor = user.id;

  const { data: rows, error } = await supabase.from("activity_days").select("day");
  if (error) {
    syncedFor = null;
    return;
  }

  const server = new Set(rows.map((r) => r.day));
  const local = read();
  const toUpload = local
    .filter((d) => !server.has(d))
    .map((day) => ({ user_id: user.id, day }));

  if (toUpload.length) {
    await supabase
      .from("activity_days")
      .upsert(toUpload, { onConflict: "user_id,day", ignoreDuplicates: true });
  }
  write([...new Set([...server, ...local])]);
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
      write([]);
    }
  });
}

// Bugungi kunni "faol" deb belgilaydi (dars tugatilganda yoki test yechilganda)
export async function recordActivity() {
  const day = fmt(new Date());
  const days = read();
  if (!days.includes(day)) {
    days.push(day);
    write(days);
  }
  const { data } = await supabase.auth.getSession();
  const user = data.session?.user;
  if (user) {
    await supabase
      .from("activity_days")
      .upsert({ user_id: user.id, day }, { onConflict: "user_id,day", ignoreDuplicates: true });
  }
}

export function useActivity() {
  const [days, setDays] = useState([]);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    start();
    const sync = () => {
      const d = read();
      setDays(d);
      setStreak(calcStreak(d));
    };
    sync();
    window.addEventListener("activity-change", sync);
    return () => window.removeEventListener("activity-change", sync);
  }, []);

  return { days, streak };
}