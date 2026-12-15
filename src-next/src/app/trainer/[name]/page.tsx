import Link from "next/link";
import { notFound } from "next/navigation";
import { trainers, getTrainer } from "@/data/trainers";
import { Reveal } from "@/components/Reveal";

export function generateStaticParams() {
  return trainers.map((t) => ({ name: t.slug }));
}

export function generateMetadata({ params }: { params: { name: string } }) {
  const t = getTrainer(params.name);
  if (!t) return {};
  return { title: `${t.name} — PawFile`, description: t.bio };
}

export default function TrainerPage({ params }: { params: { name: string } }) {
  const trainer = getTrainer(params.name);
  if (!trainer) notFound();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-ink/5 bg-gradient-to-br from-brand-50 to-amber-50">
        <div className="container-x py-14 sm:py-20">
          <Reveal>
            <Link href="/community/" className="text-sm font-semibold text-brand-700 hover:underline">
              ← Back to community
            </Link>
          </Reveal>
          <div className="mt-6 grid gap-10 md:grid-cols-[auto,1fr] md:items-center">
            <Reveal delay={80}>
              <div className="grid h-40 w-40 place-items-center rounded-3xl bg-white text-7xl shadow-warm md:h-48 md:w-48">
                {trainer.emoji}
              </div>
            </Reveal>
            <Reveal delay={140}>
              <div>
                <div className="text-sm font-semibold uppercase tracking-wider text-brand-700">
                  {trainer.title}
                </div>
                <h1 className="mt-1 text-4xl font-extrabold tracking-tight sm:text-5xl">{trainer.name}</h1>
                <p className="mt-4 max-w-2xl text-lg text-ink-soft">{trainer.bio}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {trainer.specialties.map((s) => (
                    <span key={s} className="chip">{s}</span>
                  ))}
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href="#book" className="btn-primary">Book {trainer.name.split(" ")[0]}</a>
                  <a href="#programs" className="btn-ghost">See programs</a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-3">
          <Reveal>
            <div>
              <h2 className="h-section">Methodology</h2>
              <p className="mt-2 text-ink-soft">How {trainer.name.split(" ")[0]} works.</p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="lg:col-span-2">
              <p className="text-lg leading-relaxed text-ink-soft">{trainer.methodology}</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {[
                  { emoji: "🧠", title: "Read first", body: "Understand the dog before building the plan." },
                  { emoji: "🛠️", title: "Build the routine", body: "Structure first, drills second, polish third." },
                  { emoji: "🌍", title: "Real environments", body: "Train where the dog actually lives." },
                ].map((p) => (
                  <div key={p.title} className="card p-5">
                    <div className="text-3xl">{p.emoji}</div>
                    <h3 className="mt-3 font-bold">{p.title}</h3>
                    <p className="mt-1 text-sm text-ink-soft">{p.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Portfolio */}
      {trainer.portfolio.length > 0 && (
        <section className="section bg-sand/40">
          <div className="container-x">
            <Reveal>
              <h2 className="h-section">Transformation Portfolio</h2>
              <p className="mt-2 text-ink-soft">Real dogs, real change.</p>
            </Reveal>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {trainer.portfolio.map((p, i) => (
                <Reveal key={p.dog} delay={i * 80}>
                  <div className="card overflow-hidden">
                    <div className="flex items-center gap-3 bg-cream p-5">
                      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-3xl">
                        {p.emoji}
                      </span>
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-brand-700">Case study</div>
                        <div className="text-lg font-bold">{p.dog}</div>
                      </div>
                    </div>
                    <div className="bg-rose-50/70 p-5">
                      <div className="text-xs font-bold uppercase tracking-wider text-rose-700">Before</div>
                      <p className="mt-1 text-sm text-ink-soft">{p.before}</p>
                    </div>
                    <div className="bg-emerald-50/70 p-5">
                      <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">After</div>
                      <p className="mt-1 text-sm text-ink-soft">{p.after}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Programs */}
      <section id="programs" className="section">
        <div className="container-x">
          <Reveal>
            <h2 className="h-section">Programs</h2>
            <p className="mt-2 text-ink-soft">Pick the path that fits your dog.</p>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {trainer.programs.map((pg, i) => (
              <Reveal key={pg.name} delay={i * 80}>
                <div className="card card-hover h-full p-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-brand-700">
                    {pg.duration}
                  </div>
                  <h3 className="mt-2 text-lg font-bold">{pg.name}</h3>
                  <p className="mt-3 text-sm text-ink-soft">{pg.description}</p>
                  <a href="#book" className="mt-5 inline-flex text-sm font-semibold text-brand-700 hover:underline">
                    Inquire →
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Book / Contact */}
      <section id="book" className="section">
        <div className="container-x">
          <Reveal>
            <div className="rounded-3xl bg-ink p-10 text-center text-cream shadow-warm sm:p-14">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Ready to work with {trainer.name.split(" ")[0]}?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-cream/80">
                Tell us about your dog. {trainer.name.split(" ")[0]} reads every PawFile profile
                before the first call.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href="mailto:hello@pawfile.app"
                  className="inline-flex items-center justify-center rounded-full bg-brand-700 px-7 py-3.5 text-base font-semibold text-white shadow-warm transition hover:bg-brand-600"
                >
                  Book a call
                </a>
                <Link
                  href="/community/"
                  className="inline-flex items-center justify-center rounded-full border border-cream/20 bg-transparent px-7 py-3.5 text-base font-semibold text-cream hover:bg-cream/5"
                >
                  Browse the community →
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
