"use client";
import { useState } from "react";
import type { MediaItem, Skill } from "@/data/types";
import { MediaCard } from "./MediaCard";

export function MediaLibrary({ media, skills }: { media: MediaItem[]; skills: Skill[] }) {
  const [f, setF] = useState<string>("all");
  const name = (s: string | null) => skills.find((k) => k.slug === s)?.name;
  const used = skills.filter((s) => media.some((m) => m.skill === s.slug));
  const list = media.filter((m) => f === "all" || (f === "general" ? !m.skill : m.skill === f));
  const chip = (id: string, label: string) => (
    <button key={id} onClick={() => setF(id)} aria-pressed={f === id} className={`min-h-[44px] whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold ring-1 transition ${f === id ? "bg-brand-700 text-white ring-brand-700" : "bg-white text-ink-soft ring-ink/10 hover:ring-brand/40"}`}>
      {label}
    </button>
  );
  return (
    <>
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
        {chip("all", `All (${media.length})`)}
        {used.map((s) => chip(s.slug, s.name))}
        {media.some((m) => !m.skill) && chip("general", "General")}
      </div>
      <p role="status" aria-live="polite" className="sr-only">{list.length} recordings shown</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((m) => <MediaCard key={m.key} m={m} skillName={name(m.skill)} />)}
      </div>
    </>
  );
}
