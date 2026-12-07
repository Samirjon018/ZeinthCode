"use client";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { recordActivity } from "./useActivity";
export default function Quiz({ questions, lang, lessonSlug }) {
  const [picked, setPicked] = useState({});
  const [status, setStatus] = useState(""); // "", "saved", "login"

  const answered = Object.keys(picked).length;
  const finished = answered === questions.length;
  const score = questions.filter((q, i) => picked[i] === q.answer).length;

  useEffect(() => {
    if (!finished) return;
    let cancelled = false;
    recordActivity();

    (async () => {
      const { data } = await supabase.auth.getSession();
      const user = data.session?.user;
      if (!user) {
        if (!cancelled) setStatus("login");
        return;
      }

      const { data: old } = await supabase
        .from("quiz_results")
        .select("score")
        .match({ user_id: user.id, lang, lesson: lessonSlug })
        .maybeSingle();

      if (!old || score > old.score) {
        await supabase.from("quiz_results").upsert({
          user_id: user.id,
          lang,
          lesson: lessonSlug,
          score,
          total: questions.length,
          updated_at: new Date().toISOString(),
        });
      }
      if (!cancelled) setStatus("saved");
    })();

    return () => {
      cancelled = true;
    };
  }, [finished]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="mt-10 rounded-xl border border-slate-800 bg-slate-900 p-4 sm:p-6">
      <h2 className="text-xl font-semibold">Mini-test</h2>

      {questions.map((q, i) => {
        const locked = picked[i] !== undefined;
        return (
          <div key={i} className="mt-5">
            <p className="font-medium">
              {i + 1}. {q.q}
            </p>
            <div className="mt-2 grid gap-2">
              {q.options.map((opt, j) => {
                let style = "border-slate-700 hover:border-emerald-500";
                if (locked && j === q.answer) {
                  style = "border-emerald-500 bg-emerald-500/10 text-emerald-300";
                } else if (locked && picked[i] === j) {
                  style = "border-red-500 bg-red-500/10 text-red-300";
                }
                return (
                  <button
                    key={j}
                    disabled={locked}
                    onClick={() => setPicked({ ...picked, [i]: j })}
                    className={`rounded-lg border px-4 py-3 text-left ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      {finished && (
        <div className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-semibold text-emerald-400">
              Natija: {score} / {questions.length}
            </p>
            <button
              onClick={() => {
                setPicked({});
                setStatus("");
              }}
              className="rounded-lg border border-slate-700 px-4 py-2 text-sm hover:border-emerald-500"
            >
              Qayta urinish
            </button>
          </div>
          {status === "saved" && (
            <p className="mt-2 text-sm text-slate-400">✓ Natija profilingizda saqlandi</p>
          )}
          {status === "login" && (
            <p className="mt-2 text-sm text-slate-400">
              Natijani saqlash uchun tizimga kiring (yuqoridagi tugma).
            </p>
          )}
        </div>
      )}
    </div>
  );
}