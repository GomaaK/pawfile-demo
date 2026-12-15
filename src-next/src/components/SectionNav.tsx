"use client";
import { useEffect, useState } from "react";

export function SectionNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const [top, setTop] = useState(64);
  useEffect(() => {
    const h = document.querySelector("header");
    if (!h) return;
    const set = () => setTop(Math.round(h.getBoundingClientRect().height));
    set();
    const ro = new ResizeObserver(set);
    ro.observe(h);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-35% 0px -60% 0px" },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [items]);
  return (
    <nav aria-label="On this page" style={{ top }} className="sticky z-30 border-b border-ink/5 bg-cream/90 backdrop-blur">
      <div className="container-x flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
        {items.map((i) => (
          <a
            key={i.id}
            aria-current={active === i.id ? "true" : undefined}
            href={`#${i.id}`}
            className={`flex min-h-[44px] items-center whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition ${
              active === i.id ? "bg-brand-700 text-white" : "text-ink-soft hover:bg-brand-50"
            }`}
          >
            {i.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
