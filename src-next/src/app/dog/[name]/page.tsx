import Link from "next/link";
import { notFound } from "next/navigation";
import { dogs, getDog } from "@/data/dogs";
import { getOwner } from "@/data/owners";
import { getTrainer } from "@/data/trainers";
import { Reveal } from "@/components/Reveal";
import { Bar } from "@/components/Bar";
import { Gallery } from "@/components/Gallery";
import { RealDogProfile } from "@/components/RealDogProfile";

export function generateStaticParams() {
  return dogs.map((d) => ({ name: d.slug }));
}

export function generateMetadata({ params }: { params: { name: string } }) {
  const d = getDog(params.name);
  if (!d) return {};
  return {
    title: `${d.name} — PawFile`,
    description: `${d.name}'s training journey, commands, and behavior tracker on PawFile.`,
  };
}

const levelStyles: Record<string, string> = {
  beginner: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  intermediate: "bg-amber-50 text-amber-700 ring-amber-100",
  advanced: "bg-rose-50 text-rose-700 ring-rose-100",
};

const statusStyles: Record<string, string> = {
  "In Progress": "bg-amber-50 text-amber-700 ring-amber-100",
  Improving: "bg-sky-50 text-sky-700 ring-sky-100",
  Resolved: "bg-emerald-50 text-emerald-700 ring-emerald-100",
};

export default function DogPage({ params }: { params: { name: string } }) {
  const dog = getDog(params.name);
  if (!dog) notFound();
  const owner = dog.ownerSlug ? getOwner(dog.ownerSlug) : null;
  const trainer = dog.trainer ? getTrainer(dog.trainer) : null;
  if (dog.real) return <RealDogProfile dog={dog} trainer={trainer ?? null} />;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-ink/5 bg-gradient-to-br from-brand-50 via-amber-50 to-cream">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-brand-100/50 blur-3xl" aria-hidden />
        <div className="container-x py-12 sm:py-16">
          <Reveal>
            <Link
              href={owner ? `/owner/${owner.slug}/` : "/community/"}
              className="text-sm font-semibold text-brand-700 hover:underline"
            >
              ← {owner ? `${owner.name}'s profile` : "Back to community"}
            </Link>
          </Reveal>
          <div className="mt-6 grid items-center gap-10 lg:grid-cols-[1fr,auto]">
            <Reveal delay={80}>
              <div>
                <div className="flex flex-wrap items-center gap-2 text-sm font-semibold uppercase tracking-wider text-brand-700">
                  Dog profile
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-amber-800">SAMPLE · MOCK DATA</span>
                </div>
                <h1 className="mt-1 text-4xl font-extrabold tracking-tight sm:text-5xl">
                  {dog.name} <span className="text-3xl">{dog.emoji}</span>
                </h1>
                <p className="mt-3 text-lg text-ink-soft">
                  {dog.breed}{dog.age ? ` · ${dog.age}` : ""}
                  {owner ? <> · cared for by <Link href={`/owner/${owner.slug}/`} className="font-semibold text-brand-700 hover:underline">{owner.name}</Link></> : null}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {dog.personality.map((p) => (
                    <span key={p} className="chip">{p}</span>
                  ))}
                </div>
                {trainer && (
                  <div className="mt-6 inline-flex items-center gap-3 rounded-2xl bg-white/70 px-4 py-3 ring-1 ring-ink/10 backdrop-blur">
                    <span className="text-2xl">{trainer.emoji}</span>
                    <div className="text-sm">
                      <div className="font-semibold">Working with {trainer.name}</div>
                      <Link href={`/trainer/${trainer.slug}/`} className="text-xs text-brand-700 hover:underline">
                        See trainer profile →
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
            <Reveal delay={140}>
              <div className="relative mx-auto aspect-square w-72 rounded-[2rem] bg-cream p-6 shadow-warm sm:w-80">
                <div className="grid h-full w-full place-items-center rounded-3xl bg-gradient-to-br from-brand-100 to-amber-100">
                  <div className="text-[10rem] leading-none">{dog.hero}</div>
                </div>

              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* If this dog has full data (Taco), show all the rich sections */}
      {dog.sessions ? (
        <>
          {/* Training Journey */}
          <section className="section">
            <div className="container-x">
              <Reveal>
                <h2 className="h-section">Training Journey</h2>
                <p className="mt-2 text-ink-soft">Session-by-session log of what we've worked on.</p>
              </Reveal>
              <ol className="relative mt-10 space-y-6 border-l-2 border-brand-100 pl-6 sm:pl-8">
                {dog.sessions.map((s, i) => (
                  <li key={i} className="relative">
                  <Reveal delay={i * 50}>
                    <div>
                      <span className="absolute -left-[33px] top-2 grid h-6 w-6 place-items-center rounded-full bg-brand-700 text-[10px] font-bold text-white shadow-warm sm:-left-[41px]">
                        {i + 1}
                      </span>
                      <div className="card p-6">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-lg font-bold">{s.title}</h3>
                          <div className="text-xs font-semibold uppercase tracking-wider text-brand-700">
                            {s.date}
                          </div>
                        </div>
                        <div className="mt-1 text-sm font-medium text-ink-soft">Focus: {s.focus}</div>
                        <p className="mt-3 text-sm text-ink-soft">{s.notes}</p>
                      </div>
                    </div>
                  </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Commands Learned */}
          <section className="section bg-sand/40">
            <div className="container-x">
              <Reveal>
                <h2 className="h-section">Commands Learned</h2>
                <p className="mt-2 text-ink-soft">All commands at beginner level — building consistency before adding complexity.</p>
              </Reveal>
              <Reveal delay={80}>
                <div className="mt-8 overflow-hidden rounded-2xl bg-cream shadow-soft">
                  <div className="hidden grid-cols-12 gap-3 bg-sand px-6 py-3 text-xs font-bold uppercase tracking-wider text-ink-muted md:grid">
                    <div className="col-span-2">Command</div>
                    <div className="col-span-3">Meaning</div>
                    <div className="col-span-3">Hand Signal</div>
                    <div className="col-span-1">Level</div>
                    <div className="col-span-3">Progress</div>
                  </div>
                  <ul className="divide-y divide-sand">
                    {(dog.commands ?? []).map((c) => (
                      <li key={c.name} className="grid grid-cols-1 gap-y-2 px-6 py-4 md:grid-cols-12 md:items-center md:gap-3">
                        <div className="col-span-2 font-bold">{c.name}</div>
                        <div className="col-span-3 text-sm text-ink-soft">{c.meaning}</div>
                        <div className="col-span-3 text-sm text-ink-soft">{c.signal}</div>
                        <div className="col-span-1">
                          <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ring-1 ${levelStyles[c.level]}`}>
                            {c.level}
                          </span>
                        </div>
                        <div className="col-span-3">
                          <div className="flex items-center gap-3">
                            <Bar value={c.progress} label={`${c.name} progress`} />
                            <span className="w-9 text-right text-xs font-semibold text-ink-muted">{c.progress}%</span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </section>

          {/* Behavior Issues */}
          <section className="section">
            <div className="container-x">
              <Reveal>
                <h2 className="h-section">Behavioral Issues Tracker</h2>
                <p className="mt-2 text-ink-soft">Real challenges, honest progress.</p>
              </Reveal>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {(dog.issues ?? []).map((it, i) => (
                  <Reveal key={it.title} delay={i * 60}>
                    <div className="card p-6">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold">{it.title}</h3>
                        <span className={`inline-flex rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ring-1 ${statusStyles[it.status]}`}>
                          {it.status}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-ink-soft">{it.description}</p>
                      <div className="mt-4 flex items-center gap-3">
                        <Bar value={it.progress} label={`${it.title} progress`} />
                        <span className="w-9 text-right text-xs font-semibold text-ink-muted">{it.progress}%</span>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Daily Routine */}
          <section className="section bg-sand/40">
            <div className="container-x">
              <Reveal>
                <h2 className="h-section">Daily Routine</h2>
                <p className="mt-2 text-ink-soft">A predictable rhythm is the backbone of a calm dog.</p>
              </Reveal>
              <div className="mt-8 overflow-hidden rounded-2xl bg-cream p-2 shadow-soft sm:p-4">
                <ol className="grid gap-2 sm:grid-cols-2">
                  {(dog.routine ?? []).map((r, i) => (
                    <li key={i}>
                    <Reveal delay={i * 30}>
                      <div className="flex items-center gap-4 rounded-xl px-4 py-3 transition hover:bg-sand">
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-2xl">
                          {r.emoji}
                        </span>
                        <div className="flex-1">
                          <div className="font-semibold">{r.activity}</div>
                          <div className="text-xs text-ink-muted">{r.time}</div>
                        </div>
                      </div>
                    </Reveal>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          {/* Before & After */}
          <section className="section">
            <div className="container-x">
              <Reveal>
                <h2 className="h-section">Before & After</h2>
                <p className="mt-2 text-ink-soft">Where {dog.name} started · where {dog.name} is now.</p>
              </Reveal>
              <div className="mt-8 grid gap-5 md:grid-cols-3">
                {(dog.beforeAfter ?? []).map((ba, i) => (
                  <Reveal key={ba.area} delay={i * 80}>
                    <div className="card overflow-hidden">
                      <div className="bg-rose-50/70 p-5">
                        <div className="text-xs font-bold uppercase tracking-wider text-rose-700">Before</div>
                        <p className="mt-1 text-sm text-ink-soft">{ba.before}</p>
                      </div>
                      <div className="bg-emerald-50/70 p-5">
                        <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">After</div>
                        <p className="mt-1 text-sm text-ink-soft">{ba.after}</p>
                      </div>
                      <div className="border-t border-sand bg-cream p-4 text-center text-sm font-semibold">
                        {ba.area}
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* The Report */}
          <section className="section bg-sand/40">
            <div className="container-x">
              <Reveal>
                <div className="mx-auto max-w-3xl">
                  <span className="chip mb-3">Behaviorist's report</span>
                  <h2 className="h-section">The Report</h2>
                  <p className="mt-2 text-ink-soft">
                    Maha's full behaviorist write-up after the 2-week aggression rehab.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={80}>
                <article className="mx-auto mt-8 max-w-3xl overflow-hidden rounded-3xl bg-cream shadow-warm">
                  <div className="bg-ink p-6 text-cream sm:p-8">
                    <div className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/70">PawFile Report</div>
                    <div className="mt-1 text-2xl font-extrabold">{dog.name} · Behavioral Assessment</div>
                    <div className="mt-1 text-sm text-cream/70">Prepared by Maha · After 14 days of structured training</div>
                  </div>
                  <div className="space-y-6 p-6 sm:p-10">
                    {(dog.report ?? []).map((sec, i) => (
                      <div key={sec.heading}>
                        <div className="flex items-center gap-3">
                          <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-700 text-xs font-bold text-white">
                            {i + 1}
                          </span>
                          <h3 className="text-lg font-bold">{sec.heading}</h3>
                        </div>
                        <p className="mt-3 pl-11 text-sm leading-relaxed text-ink-soft">{sec.body}</p>
                      </div>
                    ))}
                  </div>
                </article>
              </Reveal>
            </div>
          </section>

          {/* Gallery */}
          <section className="section">
            <div className="container-x">
              <Reveal>
                <h2 className="h-section">Media Gallery</h2>
                <p className="mt-2 text-ink-soft">Snapshots from the journey, organized by chapter.</p>
              </Reveal>
              <div className="mt-8">
                <Gallery items={dog.gallery ?? []} />
              </div>
            </div>
          </section>

          {/* Trainer Note */}
          {trainer && dog.trainerNote && (
            <section className="section bg-sand/40">
              <div className="container-x">
                <Reveal>
                  <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-brand-50 to-amber-50 p-8 shadow-warm sm:p-10">
                    <div className="grid gap-6 md:grid-cols-[auto,1fr]">
                      <div className="grid h-20 w-20 place-items-center rounded-3xl bg-white text-5xl shadow-soft">
                        {trainer.emoji}
                      </div>
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-brand-700">A note from</div>
                        <div className="text-xl font-extrabold">{trainer.name}, {trainer.title}</div>
                        <p className="mt-3 text-ink-soft">{dog.trainerNote}</p>
                        <Link href={`/trainer/${trainer.slug}/`} className="btn-ghost mt-5 !py-2 !px-4 !text-sm">
                          See {trainer.name}'s programs →
                        </Link>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </section>
          )}
        </>
      ) : (
        <section className="section">
          <div className="container-x">
            <Reveal>
              <div className="card p-8 text-center">
                <div className="text-5xl">{dog.emoji}</div>
                <h2 className="mt-4 text-xl font-bold">{dog.name}'s journey is being written.</h2>
                <p className="mt-2 text-ink-soft">
                  {owner ? `${owner.name} hasn't filled in a full PawFile journal yet.` : ""} Check back soon.
                </p>
                <Link href="/dog/ricky/" className="btn-primary mt-6 !py-2 !px-4 !text-sm">
                  See a fully-filled profile: Ricky →
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      )}
    </>
  );
}
