"use client";
import { useState } from "react";
import { speakText, stopSpeaking } from "./A11yPanel";

export function ReadButton({ targetId, label }: { targetId: string; label: string }) {
  const [on, setOn] = useState(false);
  const go = () => {
    if (on) { stopSpeaking(); setOn(false); return; }
    const el = document.getElementById(targetId);
    if (!el) return;
    const c = el.cloneNode(true) as HTMLElement;
    c.querySelectorAll("button,video,audio,svg,script,[data-noread]").forEach((n) => n.remove());
    if (speakText(c.textContent ?? "")) setOn(true);
  };
  return (
    <button onClick={go} aria-pressed={on} aria-label={`${on ? "Stop reading" : "Read aloud"}: ${label}`} data-noread className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-4 text-sm font-bold text-ink ring-1 ring-ink/20 hover:bg-brand-50">
      <span aria-hidden>🔊</span> {on ? "Stop" : "Read aloud"}
    </button>
  );
}
