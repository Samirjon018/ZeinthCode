import Link from "next/link";
import { languages } from "../data/languages";
import { lessons } from "../data/lessons";
import CardProgress from "../components/CardProgress";

const features = [
  { icon: "⌨️", title: "Brauzerda kod yozing", desc: "Hech narsa o'rnatmasdan, darsning o'zida kod yozib natijani darhol ko'ring." },
  { icon: "✅", title: "Mini-testlar", desc: "Har dars oxirida bilimingizni tekshiring va xatolaringizdan o'rganing." },
  { icon: "📈", title: "Progressni kuzating", desc: "Qaysi darslarni tugatganingiz belgilanadi, yutuqlaringiz ko'rinib turadi." },
  { icon: "🇺🇿", title: "O'zbek tilida va bepul", desc: "Hammasi sodda o'zbek tilida tushuntirilgan va hech qanday to'lovsiz." },
];

export default function Home() {
  const lessonMap = lessons as Record<string, unknown[]>;
  const totalLessons = Object.values(lessonMap).reduce((sum, l) => sum + l.length, 0);

  const stats = [
    { value: languages.length, label: "ta til" },
    { value: totalLessons, label: "ta dars" },
    { value: "100%", label: "bepul" },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-emerald-500/20 blur-3xl" />
       <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              Yangi boshlovchilar uchun
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-6xl">
              Dasturlashni <span className="text-emerald-400">noldan</span> o'rganing
            </h1>
            <p className="mt-6 max-w-xl text-lg text-slate-400">
              Eng mashhur dasturlash tillari bo'yicha sodda darslar, misollar va testlar.
              Hammasi o'zbek tilida va brauzerning o'zida.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="#tillar" className="rounded-lg bg-emerald-500 px-6 py-3 font-semibold text-slate-950 hover:bg-emerald-400">
                O'rganishni boshlash
              </Link>
              <Link href="/languages/html/html-nima" className="rounded-lg border border-slate-700 px-6 py-3 font-semibold hover:border-emerald-500">
                Birinchi dars
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900 shadow-2xl shadow-emerald-500/5">
            <div className="flex gap-2 border-b border-slate-800 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-500/80" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
              <span className="h-3 w-3 rounded-full bg-green-500/80" />
            </div>
            <pre className="overflow-x-auto p-4 text-xs leading-6 text-emerald-300 sm:p-6 sm:text-sm sm:leading-7">
{`function salom(ism) {
  return "Salom, " + ism + "!";
}

console.log(salom("Zeinth Code"));
 // Salom, Zeinth Code!`} 
            </pre>
          </div>
        </div>
      </section>

      {/* Statistika */}
      <section className="border-y border-slate-800 bg-slate-900/50">
        <div className="mx-auto grid max-w-6xl grid-cols-3 gap-4 px-6 py-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-3xl font-bold text-emerald-400 sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-sm text-slate-400">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tillar */}
      <section id="tillar" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
        <h2 className="text-3xl font-bold">Tilni tanlang</h2>
        <p className="mt-2 text-slate-400">Qaysi tildan boshlashni o'zingiz hal qiling.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
              <CardProgress lang={lang.slug} total={lessonMap[lang.slug]?.length ?? 0} />
            </Link>
          ))}
        </div>
      </section>

      {/* Afzalliklar */}
      <section id="nega" className="scroll-mt-20 border-t border-slate-800 bg-slate-900/40">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-center text-3xl font-bold">Nima uchun Zeinth Code?</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div key={f.title} className="rounded-xl border border-slate-800 bg-slate-950 p-6">
                <div className="text-3xl">{f.icon}</div>
                <h3 className="mt-4 font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Yakuniy chaqiriq */}
      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <h2 className="text-3xl font-bold">Bugun boshlang</h2>
        <p className="mx-auto mt-3 max-w-xl text-slate-400">
          Birinchi darsga atigi bir necha daqiqa kerak. Sinab ko'ring!
        </p>
        <Link href="/languages/html/html-nima" className="mt-8 inline-block rounded-lg bg-emerald-500 px-8 py-3 font-semibold text-slate-950 hover:bg-emerald-400">
          Birinchi darsni boshlash
        </Link>
      </section>
    </main>
  );
}