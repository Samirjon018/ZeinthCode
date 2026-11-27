"use client";
import { useState } from "react";

function buildDoc(lang, code) {
  if (lang === "javascript") {
    return `<body style="font-family:monospace;padding:12px"><pre id="out"></pre><script>
const out = document.getElementById("out");
console.log = (...a) => { out.textContent += a.join(" ") + "\\n"; };
try { ${code} } catch (e) { out.textContent += "Xato: " + e.message; }
<\/script></body>`;
  }
  if (lang === "css") {
    return `<style>${code}</style><h1>Sarlavha</h1><p>Oddiy matn</p><button>Tugma</button>`;
  }
  return code; // html
}

export default function CodeEditor({ lang, initialCode }) {
  const [code, setCode] = useState(initialCode);
  const [doc, setDoc] = useState(buildDoc(lang, initialCode));

  return (
    <div className="mt-8 grid gap-4 md:grid-cols-2">
      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="font-semibold">Kod</span>
          <div className="flex gap-2">
            <button
              onClick={() => setDoc(buildDoc(lang, code))}
              className="rounded-lg bg-emerald-500 px-4 py-1.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
            >
              ▶ Ishga tushirish
            </button>
            <button
              onClick={() => { setCode(initialCode); setDoc(buildDoc(lang, initialCode)); }}
              className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm hover:border-emerald-500"
            >
              Asliga qaytarish
            </button>
          </div>
        </div>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
          className="h-72 w-full resize-none rounded-xl border border-slate-800 bg-slate-900 p-4 font-mono text-sm text-emerald-300 outline-none focus:border-emerald-500"
        />
      </div>
      <div>
        <div className="mb-2 py-1.5 font-semibold">Natija</div>
        <iframe
          title="Natija"
          srcDoc={doc}
          sandbox="allow-scripts"
          className="h-72 w-full rounded-xl bg-white"
        />
      </div>
    </div>
  );
}