"use client";
import { useState } from "react";

const PYODIDE_VERSION = "0.27.0";
const BASE = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

let pyodidePromise = null;

function loadScript(src) {
  return new Promise((resolve, reject) => {
    if (window.loadPyodide) return resolve();
    const s = document.createElement("script");
    s.src = src;
    s.onload = resolve;
    s.onerror = () => reject(new Error("Python yuklanmadi. Internetni tekshiring."));
    document.head.appendChild(s);
  });
}

// Python faqat birinchi marta yuklanadi, keyin xotirada qoladi
function getPyodide() {
  if (!pyodidePromise) {
    pyodidePromise = loadScript(BASE + "pyodide.js")
      .then(() => window.loadPyodide({ indexURL: BASE }))
      .catch((e) => {
        pyodidePromise = null;
        throw e;
      });
  }
  return pyodidePromise;
}

export default function PythonEditor({ initialCode }) {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | running

  const run = async () => {
    if (status !== "idle") return;
    setOutput("");
    setStatus("loading");
    let out = "";
    try {
      const pyodide = await getPyodide();
      setStatus("running");
      pyodide.setStdout({ batched: (line) => { out += line + "\n"; } });
      pyodide.setStderr({ batched: (line) => { out += line + "\n"; } });
      await pyodide.runPythonAsync(code);
      setOutput(out || "(Natija yo'q. Natijani ko'rish uchun print() ishlating)");
    } catch (e) {
      const msg = String(e.message || e).trim().split("\n").slice(-4).join("\n");
      setOutput(out + "Xato:\n" + msg);
    } finally {
      setStatus("idle");
    }
  };

  const busy = status !== "idle";

  return (
    <div className="mt-6 grid gap-4 md:grid-cols-2">
      <div>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="font-semibold">Python kodi</span>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={run}
              disabled={busy}
              className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400 disabled:opacity-60"
            >
              {status === "loading"
                ? "Python yuklanmoqda..."
                : status === "running"
                ? "Ishlayapti..."
                : "▶ Ishga tushirish"}
            </button>
            <button
              onClick={() => {
                setCode(initialCode);
                setOutput("");
              }}
              className="rounded-lg border border-slate-700 px-3 py-2 text-sm hover:border-emerald-500"
            >
              Asliga qaytarish
            </button>
          </div>
        </div>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          className="h-64 w-full resize-none rounded-xl border border-slate-800 bg-slate-900 p-4 font-mono text-base text-emerald-300 outline-none focus:border-emerald-500 md:h-72 md:text-sm"
        />
      </div>
      <div>
        <div className="mb-2 py-2 font-semibold">Natija</div>
        <pre className="h-64 overflow-auto whitespace-pre-wrap rounded-xl border border-slate-800 bg-slate-900 p-4 font-mono text-sm text-slate-200 md:h-72">
          {status === "loading"
            ? "Python birinchi marta yuklanmoqda, bir necha soniya kuting..."
            : output}
        </pre>
      </div>
    </div>
  );
}