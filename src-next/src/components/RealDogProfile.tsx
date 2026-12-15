import Link from "next/link";
import type { Dog, Trainer } from "@/data/types";
import { Reveal } from "./Reveal";
import { Prose } from "./Prose";
import { SectionNav } from "./SectionNav";
import { SkillCard, statusStyle } from "./SkillCard";
import { MediaLibrary } from "./MediaLibrary";
import { asset, mins } from "./asset";
import { ReadButton } from "./ReadButton";

const GUIDE_ICON: Record<string, string> = { rules: "📌", exercise: "🏃", equipment: "🦮", health: "🩺" };

export function RealDogProfile({ dog, trainer }: { dog: Dog; trainer: Trainer | null }) {
  const skills = dog.skills ?? [];
  const media = dog.media ?? [];
  const guides = dog.guides ?? [];
  const g = (slug: string) => guides.find((x) => x.slug === slug);
  const total = media.reduce((a, m) => a + m.secs, 0);
  const pct = Math.round(skills.reduce((a, s) => a + statusStyle[s.status].pct, 0) / Math.max(1, skills.length));
  const nav = [
    { id: "start", label: "Start here" },
    { id: "skills", label: "Skills" },
    { id: "media", label: "Videos & voice notes" },
    { id: "exercise", label: "Exercise" },
    { id: "equipment", label: "Equipment" },
    { id: "health", label: "Health" },
  ];
  const focus = skills.filter((s) => s.status !== "Solid").slice(0, 3);
  return (
    <>
      <section className="relative overflow-hidden border-b border-ink/5 bg-gradient-to-br from-brand-50 via-amber-50 to-cream">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-brand-100/50 blur-3xl" aria-hidden />
        <div className="container-x py-10 sm:py-14">
          <Reveal>
            <Link href="/community/" className="text-sm font-semibold text-brand-700 hover:underline">← All dogs</Link>
          </Reveal>
          <div className="mt-5 grid items-center gap-8 lg:grid-cols-[1fr,auto]">
            <Reveal delay={60}>
              <div>
                <div className="text-sm font-semibold uppercase tracking-wider text-brand-700">Dog profile</div>
                <h1 className="mt-1 text-4xl font-extrabold tracking-tight sm:text-5xl">{dog.name} <span className="text-3xl">{dog.emoji}</span></h1>
                <p className="mt-3 text-lg text-ink-soft">{dog.breed}</p>
                <p className="mt-3 max-w-xl text-ink-soft">{dog.about}</p>
                <div className="mt-4 flex flex-wrap gap-2">{dog.personality.map((p) => <span key={p} className="chip">{p}</span>)}</div>
                <div className="mt-6 grid max-w-md grid-cols-3 gap-3 text-center">
                  {[
                    [String(skills.length), "skills"],
                    [String(media.length), "recordings"],
                    [`${Math.round(total / 60)} min`, "to watch"],
                  ].map(([a, b]) => (
                    <div key={b} className="rounded-2xl bg-white/70 px-2 py-3 ring-1 ring-ink/10">
                      <div className="text-xl font-extrabold text-brand-700">{a}</div>
                      <div className="text-xs text-ink-muted">{b}</div>
                    </div>
                  ))}
                </div>
                {trainer && (
                  <div className="mt-5 inline-flex items-center gap-3 rounded-2xl bg-white/70 px-4 py-3 ring-1 ring-ink/10 backdrop-blur">
                    <span aria-hidden className="text-2xl">{trainer.emoji}</span>
                    <div className="text-sm">
                      <div className="font-semibold">Trained by {trainer.name}</div>
                      <Link href={`/trainer/${trainer.slug}/`} className="text-xs text-brand-700 hover:underline">See trainer profile →</Link>
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
            <Reveal delay={120}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(`/media/ricky/${dog.photo}`)} alt={`${dog.name} asleep on his back in red plaid pyjamas`} className="mx-auto aspect-[4/3] w-full max-w-md rounded-[2rem] object-cover shadow-warm lg:w-96" />
            </Reveal>
          </div>
        </div>
      </section>

      <SectionNav items={nav} />

      <div className="container-x pt-6">
        <div className="rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-900 ring-1 ring-amber-100" role="note">
          <b>Early draft.</b> Written from {trainer?.name ?? "the trainer"}’s recordings. She reviews it before it is final.
        </div>
      </div>

      <section id="start" className="section scroll-mt-40">
        <div className="container-x grid gap-6 lg:grid-cols-[1.2fr,1fr]">
          <Reveal>
            <div id="rules" className="card h-full p-6 sm:p-8">
              <h2 className="h-section">{g("rules")?.title ?? "House rules"}</h2>
              <ReadButton targetId="rules" label="house rules" />
              <div className="mt-4"><Prose text={g("rules")?.body ?? ""} /></div>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="card h-full bg-gradient-to-br from-brand-50 to-cream p-6 sm:p-8">
              <h2 className="text-xl font-extrabold">This week’s focus</h2>
              <p className="mt-1 text-sm text-ink-soft">Where to put the effort first.</p>
              <ul className="mt-5 space-y-4">
                {focus.map((s) => (
                  <li key={s.slug}>
                    <a href={`#skill-${s.slug}`} className="font-bold text-ink hover:text-brand-700">{s.name}</a>
                    <div className="text-sm text-ink-soft">{s.homework[0]}</div>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <div className="flex justify-between text-xs font-semibold text-ink-muted"><span>Programme progress</span><span>{pct}%</span></div>
                <div className="bar mt-1" role="progressbar" aria-label="Programme progress" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${pct}%` }} /></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="skills" className="section scroll-mt-40 bg-sand/40">
        <div className="container-x">
          <Reveal>
            <h2 className="h-section">Skills</h2>
            <p className="mt-2 max-w-2xl text-ink-soft">One card per skill: where {dog.name} is now, how to do it, the homework, and the videos. Tick “We practised today” to keep a streak.</p>
          </Reveal>
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {skills.map((s, i) => (
              <Reveal key={s.slug} delay={i * 40}>
                <SkillCard dog={dog.slug} s={s} media={media.filter((m) => m.skill === s.slug)} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="media" className="section scroll-mt-40">
        <div className="container-x">
          <Reveal>
            <h2 className="h-section">Videos &amp; voice notes</h2>
            <p className="mt-2 text-ink-soft">All {media.length} recordings, {mins(total)} in total. Filter by skill.</p>
          </Reveal>
          <div className="mt-6"><MediaLibrary media={media} skills={skills} /></div>
        </div>
      </section>

      {(["exercise", "equipment", "health"] as const).map((slug, i) => {
        const gd = g(slug);
        if (!gd) return null;
        return (
          <section key={slug} id={slug} className={`section scroll-mt-40 ${i % 2 === 0 ? "bg-sand/40" : ""}`}>
            <div className="container-x">
              <Reveal>
                <div className="mx-auto max-w-3xl">
                  <h2 className="h-section"><span aria-hidden>{GUIDE_ICON[slug]} </span>{gd.title}</h2>
                  <ReadButton targetId={`guide-${slug}`} label={gd.title} />
                  <div id={`guide-${slug}`} className="card mt-6 p-6 sm:p-8"><Prose text={gd.body} /></div>
                </div>
              </Reveal>
            </div>
          </section>
        );
      })}

      <section className="section">
        <div className="container-x">
          <Reveal>
            <div className="rounded-3xl bg-ink p-8 text-center text-cream sm:p-12">
              <h2 className="text-2xl font-extrabold sm:text-3xl">Questions about {dog.name}’s plan?</h2>
              <p className="mx-auto mt-3 max-w-xl text-cream/80">Ask {trainer?.name ?? "the trainer"}. Every skill here comes from her sessions, and she updates this page as {dog.name} learns.</p>
              <Link href={trainer ? `/trainer/${trainer.slug}/` : "/community/"} className="btn-primary mt-6">See {trainer?.name ?? "the trainer"}’s programs →</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
