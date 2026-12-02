import Link from "next/link";
import { notFound } from "next/navigation";
import { languages } from "../../../data/languages";
import { lessons } from "../../../data/lessons";
import LessonLink from "../../../components/LessonLink";
export const instant = false;

export function generateStaticParams() {
  return languages.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const lang = languages.find((l) => l.slug === slug);
  if (!lang) return {};
  return {
    title: `${lang.name} darslari | Zeinth Code`,
    description: lang.desc,
  };
}

export default async function LessonPage({ params })  {
  const { slug } = await params;
  const lang = languages.find((l) => l.slug === slug);
  if (!lang) notFound();
  const list = lessons[slug] || [];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-3xl px-6 py-10">
        <Link href="/" className="text-sm text-slate-400 hover:text-white">← Bosh sahifa</Link>
        <h1 className="mt-6 text-4xl font-bold">
          {lang.icon} {lang.name}
        </h1>
        <p className="mt-2 text-slate-400">{lang.desc}</p>

        <h2 className="mt-10 mb-4 text-xl font-semibold">Darslar</h2>
        <ol className="space-y-3">
        {list.map((lesson, i) => (
  <li key={lesson.slug}>
    <LessonLink lang={slug} lesson={lesson} index={i} />
  </li>
))}
              
        </ol>
      </div>
    </main>
  );
}