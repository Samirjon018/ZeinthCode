"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../lib/supabase";
import { languages } from "../data/languages";
import { lessons } from "../data/lessons";
import { useProgress } from "./useProgress";
import Avatar from "./Avatar";
import { useActivity } from "./useActivity";
import { XP_LESSON, XP_QUIZ_POINT, levelInfo } from "../lib/xp";

export default function ProfileView() {
  const { progress } = useProgress();
  const { streak } = useActivity();
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  const [results, setResults] = useState({});

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setReady(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) {
      setResults({});
      return;
    }
    supabase
      .from("quiz_results")
      .select("lang, lesson, score, total")
      .then(({ data }) => {
        const map = {};
        (data || []).forEach((r) => {
          map[`${r.lang}/${r.lesson}`] = r;
        });
        setResults(map);
      });
  }, [user]);

  const login = () =>
    supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/profile` },
    });

  if (!ready) {
    return <main className="min-h-screen bg-slate-950" />;
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-slate-950 px-4 py-20 text-center text-slate-100">
        <h1 className="text-3xl font-bold">Mening progressim</h1>
        <p className="mx-auto mt-3 max-w-md text-slate-400">
          Tugatgan darslaringiz va test natijalaringizni ko'rish uchun tizimga kiring.
        </p>
        <button
          onClick={login}
          className="mt-8 rounded-lg bg-emerald-500 px-6 py-3 font-semibold text-slate-950 hover:bg-emerald-400"
        >
          Google bilan kirish
        </button>
      </main>
    );
  }

  const total = Object.values(lessons).reduce((s, l) => s + l.length, 0);
  const done = Object.entries(lessons).reduce(
    (s, [lang, list]) =>
      s + list.filter((l) => (progress[lang] || []).includes(l.slug)).length,
    0
  );
  const percent = total ? Math.round((done / total) * 100) : 0;

  const quizList = Object.values(results);
  const quizAvg = quizList.length
  
    ? Math.round(
        (quizList.reduce((s, r) => s + r.score / r.total, 0) / quizList.length) * 100
      )
    : 0;
    const xp =
  done * XP_LESSON +
  quizList.reduce((s, r) => s + r.score, 0) * XP_QUIZ_POINT;
const { level, inLevel } = levelInfo(xp);

  const name = user.user_metadata?.full_name || user.email;

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="flex items-center gap-4">
         <Avatar 
         src={user.user_metadata?.avatar_url || user.user_metadata?.picture}
         name={name}
             size={64}
                       />
          <div>
            
            <h1 className="text-2xl font-bold sm:text-3xl">{name}</h1>
            <p className="text-slate-400">Mening progressim</p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-3xl font-bold text-emerald-400">
              {done} / {total}
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
  <div className="rounded-xl border border-orange-500/30 bg-orange-500/5 p-5">
    <p className="text-3xl font-bold text-orange-300">🔥 {streak}</p>
    <p className="mt-1 text-sm text-slate-400">kun ketma-ket</p>
  </div>
  <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
    <p className="text-3xl font-bold text-yellow-300">⭐ {xp} XP</p>
    <p className="mt-1 text-sm text-slate-400">
      dars: +{XP_LESSON} XP, to'g'ri javob: +{XP_QUIZ_POINT} XP
    </p>
  </div>
  <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
    <p className="text-3xl font-bold text-emerald-400">{level}-daraja</p>
    <div className="mt-3 h-2 w-full rounded-full bg-slate-800">
      <div
        className="h-2 rounded-full bg-emerald-500 transition-all"
        style={{ width: `${inLevel}%` }}
      />
    </div>
    <p className="mt-1 text-xs text-slate-500">
      Keyingi darajagacha {100 - inLevel} XP
    </p>
  </div>
</div>
            <p className="mt-1 text-sm text-slate-400">tugatilgan darslar</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-3xl font-bold text-emerald-400">{percent}%</p>
            <p className="mt-1 text-sm text-slate-400">umumiy progress</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-3xl font-bold text-emerald-400">
              {quizList.length ? `${quizAvg}%` : "-"}
            </p>
            <p className="mt-1 text-sm text-slate-400">
              testlarning o'rtacha natijasi ({quizList.length} ta test)
            </p>
          </div>
        </div>

        <div className="mt-10 space-y-6">
          {languages.map((lang) => {
            const list = lessons[lang.slug] || [];
            const doneList = progress[lang.slug] || [];
            const langDone = list.filter((l) => doneList.includes(l.slug)).length;
            const langPercent = list.length
              ? Math.round((langDone / list.length) * 100)
              : 0;

            return (
              <section
                key={lang.slug}
                className="rounded-xl border border-slate-800 bg-slate-900 p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-lg font-semibold">
                    {lang.icon} {lang.name}
                  </h2>
                <div className="flex items-center gap-3">
  {list.length > 0 && langDone === list.length && (
    <Link
      href={`/certificate/${lang.slug}`}
      className="rounded-lg bg-emerald-500 px-3 py-1 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
    >
      🎓 Sertifikat
    </Link>
  )}
   <span className="text-sm text-slate-400">
    {langDone} / {list.length} dars
  </span>
    </div>
                </div>
                <div className="mt-3 h-2 w-full rounded-full bg-slate-800">
                  <div
                    className="h-2 rounded-full bg-emerald-500 transition-all"
                    style={{ width: `${langPercent}%` }}
                  />
                </div>

                <ul className="mt-4 space-y-1">
                  {list.map((l) => {
                    const isDone = doneList.includes(l.slug);
                    const r = results[`${lang.slug}/${l.slug}`];
                    return (
                      <li key={l.slug}>
                        <Link
                          href={`/languages/${lang.slug}/${l.slug}`}
                          className="flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm hover:bg-slate-800"
                        >
                          <span className={isDone ? "text-slate-200" : "text-slate-500"}>
                            {isDone ? "✓" : "○"} {l.title}
                          </span>
                          {r && (
                            <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs text-emerald-400">
                              Test: {r.score}/{r.total}
                            </span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}