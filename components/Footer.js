import Link from "next/link";
import { languages } from "../data/languages";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 sm:grid-cols-3">
        <div>
          <p className="text-xl font-bold text-emerald-400">{"</>"} Zeinth Code</p>
          <p className="mt-3 text-sm text-slate-400">
            Dasturlashni o'zbek tilida, noldan va bepul o'rganing.
          </p>
        </div>
        <div>
          <p className="font-semibold text-slate-200">Tillar</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            {languages.map((l) => (
              <li key={l.slug}>
                <Link href={`/languages/${l.slug}`} className="hover:text-emerald-400">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-slate-200">Aloqa</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            <li>
              <a href="https://github.com/Samirjon018" target="_blank" rel="noreferrer" className="hover:text-emerald-400">
                GitHub: Samirjon018
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Zeinth Code. Barcha huquqlar himoyalangan.
      </div>
    </footer>
  );
}