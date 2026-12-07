"use client";
import { useState } from "react";

export default function Avatar({ src, name, size = 32 }) {
  const [failed, setFailed] = useState(false);
  const letter = (name || "?").trim().charAt(0).toUpperCase();
  const box = { width: size, height: size };

  if (!src || failed) {
    return (
      <div
        style={box}
        className="flex shrink-0 items-center justify-center rounded-full bg-emerald-500 font-bold text-slate-950"
      >
        {letter}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt=""
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={box}
      className="shrink-0 rounded-full"
    />
  );
}