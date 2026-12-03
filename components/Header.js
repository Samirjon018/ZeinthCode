import Link from "next/link";
import AuthButton from "./AuthButton";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold text-emerald-400">
          {"</>"} Zeinth Code
        </Link>
        <nav className="flex items-center gap-6 text-sm text-slate-300">
          <Link href="/" className="hover:text-white">Bosh sahifa</Link>
          <Link href="/#tillar" className="hover:text-white">Tillar</Link>
          <Link href="/#nega" className="hover:text-white">Afzalliklar</Link>
          <a
            href="https://github.com/Samirjon018"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-slate-700 px-3 py-1.5 hover:border-emerald-500 hover:text-white"
          >
           
            GitHub
          </a>
           <AuthButton />
        </nav>
      </div>
    </header>
  );
}