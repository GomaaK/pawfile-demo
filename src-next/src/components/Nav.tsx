"use client";

import Link from "next/link";
import { useState } from "react";
import { A11yPanel } from "./A11yPanel";

const links = [
  { href: "/", label: "Home" },
  { href: "/community", label: "Community" },
  { href: "/trainer/maha", label: "Trainers" },
  { href: "/assessment", label: "Assessment" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-ink/5 bg-cream/80 backdrop-blur">
      <div className="container-x flex min-h-[4rem] flex-wrap items-center justify-between gap-x-3 gap-y-2 py-2">
        <Link href="/" className="flex items-center gap-2 font-bold text-ink">
          <span className="text-2xl" aria-hidden>
            🐾
          </span>
          <span className="text-lg tracking-tight">PawFile</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-ink-soft transition hover:bg-brand-50 hover:text-brand-700"
            >
              {l.label}
            </Link>
          ))}
          <Link href="/community" className="ml-2 btn-primary !py-2 !px-4 !text-sm">
            Join the Pack
          </Link>
        </nav>
        <div className="flex items-center gap-2">
        <A11yPanel />
        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="md:hidden grid min-h-[48px] min-w-[48px] place-items-center rounded-full text-ink hover:bg-sand"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? (
              <>
                <path d="M6 6l12 12" />
                <path d="M18 6L6 18" />
              </>
            ) : (
              <>
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </>
            )}
          </svg>
        </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="border-t border-ink/5 bg-cream md:hidden">
          <div className="container-x flex flex-col py-2">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-medium text-ink hover:bg-sand"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
