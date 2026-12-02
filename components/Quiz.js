"use client";
import { useState } from "react";

export default function Quiz({ questions }) {
  const [picked, setPicked] = useState({});
  const answered = Object.keys(picked).length;
  const score = questions.filter((q, i) => picked[i] === q.answer).length;

  return (
    <div className="mt-10 rounded-xl border border-slate-800 bg-slate-900 p-6">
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
                    className={`rounded-lg border px-4 py-2 text-left ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      {answered === questions.length && (
        <div className="mt-6 flex items-center justify-between">
          <p className="font-semibold text-emerald-400">
            Natija: {score} / {questions.length}
          </p>
          <button
            onClick={() => setPicked({})}
            className="rounded-lg border border-slate-700 px-4 py-1.5 text-sm hover:border-emerald-500"
          >
            Qayta urinish
          </button>
        </div>
      )}
    </div>
  );
}