"use client";
import { useState } from "react";
import type { MediaItem } from "@/data/types";
import { asset, mins } from "./asset";

export function MediaCard({ m, skillName }: { m: MediaItem; skillName?: string }) {
  const [play, setPlay] = useState(false);
  const file = asset(`/media/ricky/${m.key}.${m.ext}`);
  const poster = asset(`/media/ricky/${m.key}.jpg`);
  return (
    <article className="card overflow-hidden">
      {m.kind === "video" ? (
        play ? (
          <video aria-label={m.title} className="max-h-[70vh] w-full bg-black" src={file} poster={poster} controls autoPlay playsInline />
        ) : (
          <button onClick={() => setPlay(true)} className="group relative block w-full bg-black" aria-label={`Play ${m.title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={poster} alt="" className="mx-auto max-h-[60vh] w-full object-cover opacity-90 transition group-hover:opacity-100" loading="lazy" />
            <span className="absolute inset-0 grid place-items-center">
              <span aria-hidden className="grid h-16 w-16 place-items-center rounded-full bg-white/90 text-2xl text-brand-700 shadow-warm transition group-hover:scale-105">▶</span>
            </span>
            <span className="absolute bottom-3 right-3 rounded-md bg-black/70 px-2 py-0.5 text-xs font-semibold text-white">{mins(m.secs)}</span>
          </button>
        )
      ) : (
        <div className="flex items-center gap-3 bg-gradient-to-br from-violet-50 to-brand-50 px-5 pt-5">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-2xl shadow-soft" aria-hidden>🎙️</span>
          <div className="text-xs font-semibold uppercase tracking-wider text-violet-700">Voice note · {mins(m.secs)}</div>
        </div>
      )}
      <div className="p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className={`rounded-full px-2.5 py-0.5 font-bold ${m.kind === "video" ? "bg-sky-50 text-sky-700" : "bg-violet-50 text-violet-700"}`}>
            {m.kind === "video" ? "Video" : "Audio"}
          </span>
          {skillName && <span className="chip">{skillName}</span>}
        </div>
        <h3 className="mt-2 font-bold leading-snug">{m.title}</h3>
        {m.kind === "audio" && <audio aria-label={m.title} className="mt-3 w-full" controls preload="none" src={file} />}
        <details className="mt-3 group">
          <summary className="min-h-[44px] cursor-pointer py-2 text-sm font-semibold text-brand-700">Key points (text version of this {m.kind === "video" ? "video" : "voice note"})</summary>
          <ul className="mt-2 space-y-1.5 text-sm text-ink-soft">
            {m.points.map((p) => (
              <li key={p} className="flex gap-2"><span className="text-brand">•</span><span>{p}</span></li>
            ))}
          </ul>
        </details>
      </div>
    </article>
  );
}
