"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { supabase } from "../lib/supabase";
import { languages } from "../data/languages";
import { lessons } from "../data/lessons";
import { useProgress } from "./useProgress";
import { drawCertificate } from "../lib/certificate";

export default function CertificateView({ langSlug }) {
  const lang = languages.find((l) => l.slug === langSlug);
  const list = lessons[langSlug] || [];
  const { progress } = useProgress();
  const doneCount = list.filter((l) =>
    (progress[langSlug] || []).includes(l.slug)
  ).length;
  const eligible = list.length > 0 && doneCount === list.length;

  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const canvasRef = useRef(null);

  useEffect(() => {
    setDate(new Date().toLocaleDateString("ru-RU"));
    supabase.auth.getSession().then(({ data }) => {
      const u = data.session?.user;
      if (u) setName((prev) => prev || u.user_metadata?.full_name || "");
    });
  }, []);

  useEffect(() => {
    if (!eligible || !lang || !canvasRef.current) return;
    drawCertificate(canvasRef.current, {
      name: name.trim() || "Ismingiz",
      langName: lang.name,
      count: list.length,
      date,
    });
  }, [eligible, name, date, lang, list.length]);

  const download = () => {
    const a = document.createElement("a");
    a.href = canvasRef.current.toDataURL("image/png");
    a.download = `zeinth-code-${langSlug}-sertifikat.png`;
    a.click();
  };

  if (!lang) {
    return (
      <main className="min-h-screen bg-slate-950 px-4 py-20 text-center text-slate-100">
        <p>Bunday til topilmadi.</p>
      </main>
    );
  }

  if (!eligible) {
    const percent = list.length ? Math.round((doneCount / list.length) * 100) : 0;
    return (
      <main className="min-h-screen bg-slate-950 px-4 py-16 text-center text-slate-100">
        <h1 className="text-3xl font-bold">
          {lang.icon} {lang.name} sertifikati
        </h1>
        <p className="mx-auto mt-3 max-w-md text-slate-400">
          Sertifikat olish uchun {lang.name} bo'yicha hamma darslarni tugatishingiz kerak.
        </p>
        <div className="mx-auto mt-8 max-w-sm">
          <div className="h-2 w-full rounded-full bg-slate-800">
            <div
              className="h-2 rounded-full bg-emerald-500"
              style={{ width: `${percent}%` }}
            />
          </div>
          <p className="mt-2 text-sm text-slate-400">
            {doneCount} / {list.length} dars tugatilgan
          </p>
        </div>
        <Link
          href={`/languages/${langSlug}`}
          className="mt-8 inline-block rounded-lg bg-emerald-500 px-6 py-3 font-semibold text-slate-950 hover:bg-emerald-400"
        >
          Darslarni davom ettirish
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <Link href="/profile" className="text-sm text-slate-400 hover:text-white">
          ← Profil
        </Link>
        <h1 className="mt-4 text-2xl font-bold sm:text-3xl">
          🎓 Tabriklaymiz! {lang.name} bo'yicha sertifikatingiz tayyor
        </h1>

        <label className="mt-6 block text-sm text-slate-400">
          Sertifikatdagi ism
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={60}
            placeholder="Ism va familiyangiz"
            className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-base text-slate-100 outline-none focus:border-emerald-500"
          />
        </label>

        <canvas
          ref={canvasRef}
          className="mt-6 w-full rounded-xl border border-slate-800"
        />

        <button
          onClick={download}
          className="mt-6 rounded-lg bg-emerald-500 px-6 py-3 font-semibold text-slate-950 hover:bg-emerald-400"
        >
          ⬇ PNG sifatida yuklab olish
        </button>
      </div>
    </main>
  );
}