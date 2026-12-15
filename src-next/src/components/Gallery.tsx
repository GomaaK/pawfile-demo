"use client";

import { useMemo, useState } from "react";

type Item = { tab: string; emoji: string; caption: string };

export function Gallery({ items }: { items: Item[] }) {
  const tabs = useMemo(() => Array.from(new Set(items.map((i) => i.tab))), [items]);
  const [active, setActive] = useState(tabs[0] ?? "");

  const filtered = items.filter((i) => i.tab === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setActive(t)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              t === active
                ? "bg-brand-700 text-white shadow-warm"
                : "bg-sand text-ink-soft hover:bg-brand-50 hover:text-brand-700"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {filtered.map((it, i) => (
          <figure
            key={`${it.caption}-${i}`}
            className="group overflow-hidden rounded-2xl bg-gradient-to-br from-brand-50 to-amber-50 p-1 shadow-soft"
          >
            <div className="flex aspect-square items-center justify-center rounded-xl bg-cream text-5xl transition group-hover:scale-105 sm:text-6xl">
              {it.emoji}
            </div>
            <figcaption className="px-2 py-2 text-xs text-ink-muted">{it.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
