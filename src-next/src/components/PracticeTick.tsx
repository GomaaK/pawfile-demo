"use client";
import { useEffect, useState } from "react";

const iso = (d: Date) => d.toISOString().slice(0, 10);

/** Practice tracker saved on this device only (static site, no accounts yet). */
export function PracticeTick({ id }: { id: string }) {
  const [days, setDays] = useState<string[]>([]);
  useEffect(() => {
    try { setDays(JSON.parse(localStorage.getItem(`pf:${id}`) ?? "[]")); } catch { /* ignore */ }
  }, [id]);
  const today = iso(new Date());
  const week = Array.from({ length: 7 }, (_, i) => iso(new Date(Date.now() - (6 - i) * 864e5)));
  const done = days.includes(today);
  const toggle = () => {
    const next = done ? days.filter((d) => d !== today) : [...days, today];
    setDays(next);
    localStorage.setItem(`pf:${id}`, JSON.stringify(next));
  };
  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-cream p-3">
      <div>
        <div className="flex gap-1" aria-label="Last 7 days">
          {week.map((d) => <span key={d} title={d} className={`h-2.5 w-6 rounded-full ${days.includes(d) ? "bg-emerald-500" : "bg-sand"}`} />)}
        </div>
        <div className="mt-1 text-xs text-ink-muted">{week.filter((d) => days.includes(d)).length} of the last 7 days · saved on this device</div>
      </div>
      <button onClick={toggle} className={`rounded-full px-4 py-2 text-sm font-bold transition ${done ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200" : "bg-brand text-white hover:bg-brand-600"}`}>
        {done ? "✓ Practised today" : "We practised today"}
      </button>
    </div>
  );
}
