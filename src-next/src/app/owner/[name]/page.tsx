import Link from "next/link";
import { notFound } from "next/navigation";
import { owners, getOwner } from "@/data/owners";
import { getDogsByOwner } from "@/data/dogs";
import { Reveal } from "@/components/Reveal";

export function generateStaticParams() {
  return owners.map((o) => ({ name: o.slug }));
}

export function generateMetadata({ params }: { params: { name: string } }) {
  const o = getOwner(params.name);
  if (!o) return {};
  return {
    title: `${o.name} — PawFile`,
    description: o.bio,
  };
}

export default function OwnerPage({ params }: { params: { name: string } }) {
  const owner = getOwner(params.name);
  if (!owner) notFound();
  const dogs = getDogsByOwner(owner.slug);
  const pct = (owner.assessment.score / owner.assessment.total) * 100;

  return (
    <>
      {/* Hero */}
      <section className="border-b border-ink/5 bg-gradient-to-b from-brand-50/50 to-cream">
        <div className="container-x py-12 sm:py-16">
          <Reveal>
            <Link href="/community/" className="text-sm font-semibold text-brand-700 hover:underline">
              ← Back to Community
            </Link>
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-6 grid gap-8 md:grid-cols-[auto,1fr] md:items-center">
              <div className="grid h-28 w-28 place-items-center rounded-3xl bg-white text-6xl shadow-warm">
                {owner.avatar}
              </div>
              <div>
                <div className="text-sm font-semibold uppercase tracking-wider text-brand-700">
                  Owner profile
                </div>
                <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">{owner.name}</h1>
                <p className="mt-3 max-w-2xl text-ink-soft">{owner.bio}</p>
                <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-ink-muted">
                  <span>📍 {owner.location}</span>
                  <span aria-hidden>·</span>
                  <span>🗓️ Member since {owner.memberSince}</span>
                  <span aria-hidden>·</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-100">
                    🏅 {owner.assessment.label}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Journey */}
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-3">
          <Reveal>
            <div className="lg:col-span-2">
              <h2 className="h-section">My Journey</h2>
              <p className="mt-2 text-ink-soft">Milestones since joining PawFile.</p>
              <ol className="relative mt-8 space-y-6 border-l-2 border-brand-100 pl-6">
                {owner.journey.map((j, i) => (
                  <li key={i} className="relative">
                    <span className="absolute -left-[33px] top-1 grid h-6 w-6 place-items-center rounded-full bg-brand-700 text-[10px] font-bold text-white shadow-warm">
                      {i + 1}
                    </span>
                    <div className="card p-5">
                      <div className="text-xs font-semibold uppercase tracking-wider text-brand-700">
                        {j.date}
                      </div>
                      <h3 className="mt-1 font-bold">{j.title}</h3>
                      <p className="mt-2 text-sm text-ink-soft">{j.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          {/* Assessment */}
          <Reveal delay={120}>
            <div>
              <h2 className="h-section">Knowledge Assessment</h2>
              <div className="mt-4 card p-6 text-center">
                <div className="relative mx-auto h-32 w-32">
                  <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                    <circle cx="50" cy="50" r="44" fill="none" stroke="#FBE2D0" strokeWidth="10" />
                    <circle
                      cx="50"
                      cy="50"
                      r="44"
                      fill="none"
                      stroke="#E8773A"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray={`${(pct / 100) * 276.46} 276.46`}
                    />
                  </svg>
                  <div className="absolute inset-0 grid place-items-center">
                    <div>
                      <div className="text-2xl font-extrabold leading-none">
                        {owner.assessment.score}
                        <span className="text-sm text-ink-muted">/{owner.assessment.total}</span>
                      </div>
                      <div className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-brand-700">
                        {owner.assessment.label}
                      </div>
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-sm text-ink-soft">
                  Scored {owner.assessment.score} out of {owner.assessment.total} on the PawFile
                  Knowledge Assessment.
                </p>
                <Link href="/assessment/" className="btn-ghost mt-5 !py-2 !px-4 !text-sm">
                  Take it yourself →
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* My Dogs */}
      <section className="section bg-sand/40">
        <div className="container-x">
          <Reveal>
            <h2 className="h-section">My Dogs</h2>
            <p className="mt-2 text-ink-soft">{dogs.length} dog{dogs.length === 1 ? "" : "s"} on PawFile.</p>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {dogs.map((d, i) => (
              <Reveal key={d.slug} delay={i * 60}>
                <Link
                  href={`/dog/${d.slug}/`}
                  className="card card-hover group block p-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-50 text-4xl">
                      {d.emoji}
                    </div>
                    <span className="text-xs font-semibold text-brand-700 transition group-hover:translate-x-1">
                      View →
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold">{d.name}</h3>
                  <div className="mt-1 text-sm text-ink-muted">
                    {d.breed} · {d.age}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {d.personality.slice(0, 3).map((p) => (
                      <span key={p} className="chip">{p}</span>
                    ))}
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
