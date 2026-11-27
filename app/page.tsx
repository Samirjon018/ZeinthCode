import Link from "next/link";
import { languages } from "../data/languages";
import { lessons } from "../data/lessons";
import CardProgress from "../components/CardProgress";


export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <span className="text-xl font-bold text-emerald-400">{"</>"} KodMaktab</span>
        <nav className="flex gap-6 text-sm text-slate-300">
          <a href="#tillar" className="hover:text-white">Tillar</a>
          <a href="#" className="hover:text-white">Biz haqimizda</a>
        </nav>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-20 text-center">
        <h1 className="text-4xl font-bold sm:text-6xl">
          Dasturlashni <span className="text-emerald-400">noldan</span> o'rganing
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
          Eng mashhur dasturlash tillari bo'yicha sodda darslar, misollar va mashqlar. Hammasi o'zbek tilida.
        </p>
        <a href="#tillar" className="mt-8 inline-block rounded-lg bg-emerald-500 px-6 py-3 font-semibold text-slate-950 hover:bg-emerald-400">
          O'rganishni boshlash
        </a>
      </section>

      <section id="tillar" className="mx-auto max-w-5xl px-6 pb-24">
        <h2 className="mb-8 text-2xl font-bold">Tilni tanlang</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {languages.map((lang) => (
            <Link
  key={lang.slug}
  href={`/languages/${lang.slug}`}
  className="rounded-xl border border-slate-800 bg-slate-900 p-5 transition hover:-translate-y-1 hover:border-emerald-500"
>
  <div className="text-4xl">{lang.icon}</div>
  <h3 className="mt-4 text-lg font-semibold">{lang.name}</h3>
  <p className="mt-1 text-sm text-slate-400">{lang.desc}</p>
  <div className="mt-4 text-xs text-slate-500">{lang.level}</div>
<CardProgress
  lang={lang.slug}
  total={(lessons as Record<string, unknown[]>)[lang.slug]?.length ?? 0}
/>
</Link>
          ))}
        </div>
      </section>
    </main>
  );
}
