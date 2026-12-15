"use client";
import { useCallback, useEffect, useRef, useState } from "react";

type Settings = { size: number; hc: boolean; calm: boolean; spacious: boolean };
const DEFAULTS: Settings = { size: 112.5, hc: false, calm: false, spacious: false };
const SIZES = [100, 112.5, 125, 150, 175, 200];
const KEY = "pf-a11y";

function apply(s: Settings) {
  const h = document.documentElement;
  // keep the reader's place when the text grows or shrinks
  const ratio = h.scrollHeight > 0 ? window.scrollY / h.scrollHeight : 0;
  h.style.fontSize = `${s.size}%`;
  requestAnimationFrame(() => window.scrollTo(0, ratio * document.documentElement.scrollHeight));
  h.classList.toggle("hc", s.hc);
  h.classList.toggle("calm", s.calm);
  h.classList.toggle("spacious", s.spacious);
}

export function speakText(text: string) {
  const synth = window.speechSynthesis;
  if (!synth) return false;
  synth.cancel();
  const parts = text.replace(/\s+/g, " ").match(/[^.!?:]+[.!?:]?/g) ?? [text];
  let buf = "";
  const chunks: string[] = [];
  for (const p of parts) {
    if ((buf + p).length > 180) { if (buf) chunks.push(buf); buf = p; } else buf += p;
  }
  if (buf) chunks.push(buf);
  chunks.forEach((c) => {
    const u = new SpeechSynthesisUtterance(c.trim());
    u.lang = "en-US";
    u.rate = 0.95;
    synth.speak(u);
  });
  return true;
}
export const stopSpeaking = () => window.speechSynthesis?.cancel();

export function A11yPanel() {
  const [open, setOpen] = useState(false);
  const [s, setS] = useState<Settings>(DEFAULTS);
  const [reading, setReading] = useState(false);
  const [msg, setMsg] = useState("");
  const btn = useRef<HTMLButtonElement>(null);
  const [top, setTop] = useState(72);
  const toggle = () => {
    if (!open) {
      const h = document.querySelector("header");
      setTop(Math.round((h?.getBoundingClientRect().bottom ?? 64) + 8));
    }
    setOpen((v) => !v);
  };

  useEffect(() => {
    try {
      const saved = { ...DEFAULTS, ...(JSON.parse(localStorage.getItem(KEY) ?? "{}") as Partial<Settings>) };
      setS(saved);
    } catch { /* ignore */ }
  }, []);
  const update = useCallback((n: Settings, say?: string) => {
    setS(n);
    apply(n);
    localStorage.setItem(KEY, JSON.stringify(n));
    if (say) setMsg(say);
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) { setOpen(false); btn.current?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const i = Math.max(0, SIZES.indexOf(s.size));
  const bigger = () => i < SIZES.length - 1 && update({ ...s, size: SIZES[i + 1] }, `Text size ${SIZES[i + 1]} percent`);
  const smaller = () => i > 0 && update({ ...s, size: SIZES[i - 1] }, `Text size ${SIZES[i - 1]} percent`);
  const readPage = () => {
    if (reading) { stopSpeaking(); setReading(false); setMsg("Stopped reading"); return; }
    const main = document.getElementById("main");
    if (!main) return;
    const c = main.cloneNode(true) as HTMLElement;
    c.querySelectorAll("button,video,audio,svg,script,[data-noread]").forEach((n) => n.remove());
    if (!speakText(c.textContent ?? "")) { setMsg("Your browser can’t read aloud."); return; }
    setReading(true);
    setMsg("Reading the page aloud");
  };
  const row = "flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-cream p-3";
  const big = "min-h-[48px] min-w-[48px] rounded-full px-4 text-base font-bold ring-1 ring-ink/20 transition hover:bg-brand-50 disabled:opacity-40";
  const tog = (on: boolean) => `${big} ${on ? "bg-ink text-white hover:bg-ink" : "bg-white text-ink"}`;
  return (
    <div>
      <button
        ref={btn}
        aria-expanded={open}
        aria-controls="a11y-panel"
        onClick={toggle}
        className="flex min-h-[48px] items-center gap-2 rounded-full bg-white px-4 text-base font-bold text-ink ring-1 ring-ink/20 hover:bg-brand-50"
      >
        <span aria-hidden className="text-lg">Aa</span>
        <span className="hidden sm:inline">Display &amp; reading</span>
        <span className="sr-only sm:hidden">Display and reading options</span>
      </button>
      {open && (
        <div id="a11y-panel" role="region" aria-label="Display and reading options" style={{ top, maxHeight: `calc(100vh - ${top + 12}px)` }} className="a11y-panel fixed inset-x-3 z-50 overflow-y-auto overscroll-contain rounded-3xl bg-white p-4 shadow-warm ring-1 ring-ink/15 sm:left-auto sm:right-4 sm:w-[min(26rem,calc(100vw-2rem))]">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold">Display &amp; reading</h2>
            <button onClick={() => { setOpen(false); btn.current?.focus(); }} className={big}>Close</button>
          </div>
          <div className="mt-3 space-y-2.5">
            <button className={`${big} w-full bg-white text-ink`} onClick={() => { stopSpeaking(); setReading(false); update(DEFAULTS, "Settings reset"); }}>Reset to default</button>
            <div className={row}>
              <span className="font-semibold" id="ts">Text size: {s.size}%</span>
              <span className="flex gap-2" role="group" aria-labelledby="ts">
                <button className={big} onClick={smaller} disabled={i === 0} aria-label="Smaller text">A−</button>
                <button className={big} onClick={bigger} disabled={i === SIZES.length - 1} aria-label="Larger text">A+</button>
              </span>
            </div>
            <div className={row}><span className="font-semibold">High contrast</span>
              <button className={tog(s.hc)} aria-pressed={s.hc} onClick={() => update({ ...s, hc: !s.hc }, s.hc ? "High contrast off" : "High contrast on")}>{s.hc ? "On" : "Off"}</button></div>
            <div className={row}><span className="font-semibold">Wider spacing</span>
              <button className={tog(s.spacious)} aria-pressed={s.spacious} onClick={() => update({ ...s, spacious: !s.spacious }, s.spacious ? "Wider spacing off" : "Wider spacing on")}>{s.spacious ? "On" : "Off"}</button></div>
            <div className={row}><span className="font-semibold">Calm (no animation)</span>
              <button className={tog(s.calm)} aria-pressed={s.calm} onClick={() => update({ ...s, calm: !s.calm }, s.calm ? "Calm mode off" : "Calm mode on")}>{s.calm ? "On" : "Off"}</button></div>
            <div className={row}><span className="font-semibold">Read this page aloud</span>
              <button className={tog(reading)} aria-pressed={reading} onClick={readPage}>{reading ? "Stop" : "Read"}</button></div>
          </div>
          <p role="status" aria-live="polite" className="mt-3 min-h-[1.5rem] text-sm text-ink-soft">{msg}</p>
          <p className="text-xs text-ink-muted">Saved on this device. Everything works with a screen reader and the keyboard too.</p>
        </div>
      )}
    </div>
  );
}
