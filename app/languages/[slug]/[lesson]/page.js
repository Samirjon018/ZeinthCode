import Link from "next/link";
import { notFound } from "next/navigation";
import { languages } from "../../../../data/languages";
import { lessons } from "../../../../data/lessons";
import CodeEditor from "../../../../components/CodeEditor";
import CompleteButton from "../../../../components/CompleteButton";
import Quiz from "../../../../components/Quiz";
import { quizzes } from "../../../../data/quizzes";
import TrackLesson from "../../../../components/TrackLesson";
import PythonEditor from "../../../../components/PythonEditor";
export const instant = false;

export function generateStaticParams() {
  return Object.entries(lessons).flatMap(([slug, list]) =>
    list.map((l) => ({ slug, lesson: l.slug }))
  );
}

export async function generateMetadata({ params }) {
  const { slug, lesson: lessonSlug } = await params;
  const lang = languages.find((l) => l.slug === slug);
  const lesson = (lessons[slug] || []).find((l) => l.slug === lessonSlug);
  if (!lang || !lesson) return {};
  return {
    title: `${lesson.title} | ${lang.name} | Zeinth Code`,
    description: lesson.text[0],
  };
}

export default async function LessonPage({ params }) {
  const { slug, lesson: lessonSlug } = await params;
  const lang = languages.find((l) => l.slug === slug);
  const list = lessons[slug] || [];
  const index = list.findIndex((l) => l.slug === lessonSlug);
  if (!lang || index === -1) notFound();

  const lesson = list[index];
  const prev = list[index - 1];
  const next = list[index + 1];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <TrackLesson lang={slug} lesson={lesson.slug} />
      <div className="mx-auto max-w-3xl px-6 py-10">
        <Link href={`/languages/${slug}`} className="text-sm text-slate-400 hover:text-white">
          ← {lang.name} darslari
        </Link>
        <p className="mt-6 text-sm text-emerald-400">{index + 1}-dars</p>
        <h1 className="mt-1 text-2xl font-bold sm:text-3xl">{lesson.title}</h1>

        <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-300">
          {lesson.text.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <h2 className="mt-8 font-semibold">O'zingiz sinab ko'ring</h2>
{slug === "python" ? (
  <PythonEditor initialCode={lesson.code} />
) : ["html", "css", "javascript"].includes(slug) ? (
  <CodeEditor lang={slug} initialCode={lesson.code} />
) : (
  <pre className="mt-3 overflow-x-auto rounded-xl bg-slate-900 p-5 text-sm text-emerald-300">
    <code>{lesson.code}</code>
  </pre>
)}


{quizzes[`${slug}/${lesson.slug}`] && (
  <Quiz
    key={`${slug}/${lesson.slug}`}
    questions={quizzes[`${slug}/${lesson.slug}`]}
  />
)}

<CompleteButton lang={slug} lessonSlug={lesson.slug} />

        <div className="mt-10 flex justify-between">
          {prev ? (
            <Link href={`/languages/${slug}/${prev.slug}`} className="rounded-lg border border-slate-700 px-4 py-2 hover:border-emerald-500">
              ← Oldingi
            </Link>
          ) : <span />}
          {next ? (
            <Link href={`/languages/${slug}/${next.slug}`} className="rounded-lg bg-emerald-500 px-4 py-2 font-semibold text-slate-950 hover:bg-emerald-400">
              Keyingi →
            </Link>
          ) : <span />}
        </div>
      </div>
    </main>
  );
}
