import type { ReactNode } from "react";

function inline(s: string): ReactNode[] {
  return s.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((p, i) => {
    if (p.startsWith("**")) return <strong key={i}>{p.slice(2, -2)}</strong>;
    if (p.startsWith("*") && p.length > 2) return <em key={i}>{p.slice(1, -1)}</em>;
    return p;
  });
}

/** Tiny markdown: "## heading", "- bullet", **bold**, *italic*, paragraphs. */
export function Prose({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (list.length) {
      out.push(
        <ul key={`u${out.length}`} className="mt-3 space-y-2">
          {list.map((l, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
              <span>{inline(l)}</span>
            </li>
          ))}
        </ul>,
      );
      list = [];
    }
  };
  text.split("\n").forEach((ln, i) => {
    if (ln.startsWith("- ")) return void list.push(ln.slice(2));
    flush();
    if (ln.startsWith("## ")) out.push(<h3 key={i} className="mt-6 text-base font-bold text-ink first:mt-0">{inline(ln.slice(3))}</h3>);
    else if (ln.trim()) out.push(<p key={i} className="mt-3 first:mt-0">{inline(ln)}</p>);
  });
  flush();
  return <div className="text-[15px] leading-relaxed text-ink-soft">{out}</div>;
}
