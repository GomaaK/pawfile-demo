import type { MediaItem, Skill } from "@/data/types";
import { PracticeTick } from "./PracticeTick";
import { MediaCard } from "./MediaCard";

export const statusStyle: Record<string, { pill: string; pct: number }> = {
  Learning: { pill: "bg-orange-50 text-orange-700 ring-orange-100", pct: 30 },
  Practising: { pill: "bg-amber-50 text-amber-700 ring-amber-100", pct: 62 },
  Solid: { pill: "bg-emerald-50 text-emerald-700 ring-emerald-100", pct: 100 },
};

export function SkillCard({ dog, s, media }: { dog: string; s: Skill; media: MediaItem[] }) {
  const st = statusStyle[s.status];
  return (
    <article id={`skill-${s.slug}`} className="card scroll-mt-36 p-6">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-bold leading-snug">{s.name}</h3>
        <span className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ring-1 ${st.pill}`}>{s.status}</span>
      </div>
      <div className="bar mt-3"><span style={{ width: `${st.pct}%` }} /></div>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">{s.summary}</p>

      <details className="mt-4 rounded-xl bg-cream open:ring-1 open:ring-brand-100">
        <summary className="cursor-pointer select-none rounded-xl px-4 py-3 text-sm font-bold text-brand-700">How to do it, and the homework</summary>
        <div className="space-y-5 px-4 pb-5 text-sm text-ink-soft">
          <div>
            <div className="mb-2 font-bold text-emerald-700">✅ Do</div>
            <ul className="space-y-1.5">{s.dos.map((x) => <li key={x} className="flex gap-2"><span className="text-emerald-600">•</span><span>{x}</span></li>)}</ul>
          </div>
          <div>
            <div className="mb-2 font-bold text-rose-700">🚫 Don’t</div>
            <ul className="space-y-1.5">{s.donts.map((x) => <li key={x} className="flex gap-2"><span className="text-rose-600">•</span><span>{x}</span></li>)}</ul>
          </div>
          <div>
            <div className="mb-2 font-bold text-ink">📋 Homework</div>
            <ul className="space-y-1.5">{s.homework.map((x) => <li key={x} className="flex gap-2"><span className="text-brand">•</span><span>{x}</span></li>)}</ul>
          </div>
        </div>
      </details>

      <PracticeTick id={`${dog}:${s.slug}`} />

      {media.length > 0 && (
        <details className="mt-3">
          <summary className="cursor-pointer select-none py-2 text-sm font-bold text-brand-700">Watch &amp; listen ({media.length})</summary>
          <div className="mt-2 space-y-4">{media.map((m) => <MediaCard key={m.key} m={m} />)}</div>
        </details>
      )}
    </article>
  );
}
