"use client";
import { useState } from "react";
import Link from "next/link";
import AuthButton from "./AuthButton";
import StreakBadge from "./StreakBadge";

const links = [
  { href: "/", label: "Bosh sahifa" },
  { href: "/#tillar", label: "Tillar" },
  { href: "/#nega", label: "Afzalliklar" },
  { href: "/profile", label: "Profil" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="text-lg font-bold text-emerald-400 sm:text-xl"
        >
          {"</>"} Zeinth Code
        </Link>

        <div className="flex items-center gap-3">
          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-white">
                {l.label}
              </Link>
            ))}
            <a
              href="https://github.com/Samirjon018"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-slate-700 px-3 py-1.5 hover:border-emerald-500 hover:text-white"
            >
              GitHub
            </a>
          </nav>

          <StreakBadge />
          <AuthButton />

          <button
            onClick={() => setOpen(!open)}
            aria-label="Menyu"
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-lg md:hidden"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col border-t border-slate-800 px-4 py-2 text-slate-300 md:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 hover:bg-slate-900 hover:text-white"
            >
              {l.label}
            </Link>
          ))}
          <a
            href="https://github.com/Samirjon018"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg px-3 py-3 hover:bg-slate-900 hover:text-white"
          >
            GitHub
          </a>
        </nav>
      )}
    </header>
  );
}