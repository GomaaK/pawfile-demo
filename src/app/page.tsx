import Link from "next/link";
import { Reveal } from "@/components/Reveal";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-32 -right-24 h-96 w-96 rounded-full bg-brand-100/60 blur-3xl" />
          <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-orange-100/40 blur-3xl" />
        </div>
        <div className="container-x grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:py-28">
          <div>
            <Reveal>
              <span className="chip mb-5">A home for your dog's story</span>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                Every Dog Has a Story.
                <span className="block bg-gradient-to-r from-brand-500 to-amber-500 bg-clip-text text-transparent">
                  We Help You Tell It.
                </span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-xl text-lg text-ink-soft">
                Track training journeys, log behavior progress, work with vetted trainers, and share
                what you learn with a community that gets it. PawFile is the one place where your
                dog's story actually lives.
              </p>
            </Reveal>
            <Reveal delay={220}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/community" className="btn-primary">
                  Explore the Community
                </Link>
                <Link href="/dog/taco" className="btn-ghost">
                  See a Dog Profile →
                </Link>
              </div>
            </Reveal>
            <Reveal delay={280}>
              <div className="mt-10 flex items-center gap-6 text-sm text-ink-muted">
                <div className="flex -space-x-2">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-sand text-lg ring-2 ring-cream">🌮</span>
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-sand text-lg ring-2 ring-cream">🦁</span>
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-sand text-lg ring-2 ring-cream">🐔</span>
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-sand text-lg ring-2 ring-cream">🐾</span>
                </div>
                <span>Loved by 5 dogs and counting</span>
              </div>
            </Reveal>
          </div>
          <Reveal delay={120} className="relative">
            <div className="relative mx-auto aspect-square w-full max-w-md rounded-[2.5rem] bg-gradient-to-br from-brand-100 to-amber-100 p-8 shadow-warm">
              <div className="absolute inset-4 grid place-items-center rounded-[2rem] bg-cream">
                <div className="text-center">
                  <div className="text-8xl">🐕</div>
                  <div className="mt-2 text-sm font-medium text-ink-muted">Taco · Day 47</div>
                  <div className="mx-auto mt-4 max-w-[220px] rounded-2xl bg-sand p-4 text-left">
                    <div className="text-xs font-semibold text-brand-700">TODAY'S WIN</div>
                    <div className="mt-1 text-sm text-ink">
                      Held a 2-minute down-stay through the doorbell. 🎉
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -right-4 top-10 rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-ink shadow-warm rotate-3">
                +18% recall
              </div>
              <div className="absolute -left-4 bottom-12 rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-ink shadow-warm -rotate-3">
                Resolved: door bolting ✅
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section className="section">
        <div className="container-x">
          <Reveal>
            <h2 className="h-section text-center">How PawFile Works</h2>
            <p className="mx-auto mt-3 max-w-2xl text-center text-ink-soft">
              Three steps to a dog whose story you actually know.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              {
                n: "01",
                title: "Create your dog's profile",
                body: "Log breed, age, personality, and starting point. The journal grows with you.",
                emoji: "📔",
              },
              {
                n: "02",
                title: "Track the journey",
                body: "Sessions, commands, behavior issues, daily routine. Every win, every setback.",
                emoji: "📈",
              },
              {
                n: "03",
                title: "Work with a trainer",
                body: "Match with a behaviorist who reads the full picture before they meet your dog.",
                emoji: "👩‍🏫",
              },
            ].map((s, i) => (
              <Reveal key={s.n} delay={i * 80}>
                <div className="card card-hover h-full p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-4xl">{s.emoji}</span>
                    <span className="text-sm font-bold text-brand">{s.n}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm text-ink-soft">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section className="section bg-sand/40">
        <div className="container-x">
          <Reveal>
            <h2 className="h-section text-center">Everything Your Dog's Story Needs</h2>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { emoji: "🎯", title: "Training Journey", body: "Session-by-session log of what was worked on and what stuck." },
              { emoji: "🧠", title: "Knowledge Assessment", body: "A short quiz that scores your dog handling literacy." },
              { emoji: "📋", title: "Behavior Tracker", body: "Watch each issue move from In Progress to Resolved." },
              { emoji: "🍽️", title: "Daily Routine", body: "A clean, shareable schedule the whole household can follow." },
              { emoji: "📸", title: "Media Gallery", body: "Group photos and videos by training, home life, and milestones." },
              { emoji: "🤝", title: "Trainer Match", body: "Find someone whose method matches your dog — not just a star rating." },
            ].map((f, i) => (
              <Reveal key={f.title} delay={i * 50}>
                <div className="card card-hover p-5">
                  <div className="text-3xl">{f.emoji}</div>
                  <h3 className="mt-3 font-bold">{f.title}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{f.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured trainer */}
      <section className="section">
        <div className="container-x">
          <Reveal>
            <h2 className="h-section">Featured Trainer</h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-8 grid gap-8 overflow-hidden rounded-3xl bg-gradient-to-br from-brand-50 to-amber-50 p-8 shadow-warm md:grid-cols-[auto,1fr] md:p-10">
              <div className="grid place-items-center">
                <div className="grid h-32 w-32 place-items-center rounded-3xl bg-white text-7xl shadow-soft md:h-40 md:w-40">
                  👩‍🏫
                </div>
              </div>
              <div>
                <div className="text-sm font-semibold uppercase tracking-wider text-brand-700">Dog Behaviorist</div>
                <h3 className="mt-1 text-2xl font-extrabold sm:text-3xl">Maha</h3>
                <p className="mt-3 max-w-2xl text-ink-soft">
                  A decade of working with dogs others gave up on. Specializes in aggression rehab,
                  basic obedience, and behavioral modification. The trainer behind Taco's transformation.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["Aggression Rehab", "Basic Obedience", "Behavioral Modification", "Puppy Training"].map(
                    (s) => (
                      <span key={s} className="chip">{s}</span>
                    ),
                  )}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/trainer/maha" className="btn-primary !py-2.5">
                    See Maha's Work →
                  </Link>
                  <Link href="/dog/taco" className="btn-ghost !py-2.5">
                    Read Taco's Story
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container-x">
          <Reveal>
            <div className="rounded-3xl bg-ink p-10 text-center text-cream shadow-warm sm:p-14">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Your dog's story is worth telling.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-cream/80">
                Join the PawFile community. See what other owners are working on, learn from real
                journeys, and start your own.
              </p>
              <div className="mt-8 flex justify-center">
                <Link
                  href="/community"
                  className="inline-flex items-center justify-center rounded-full bg-brand px-7 py-3.5 text-base font-semibold text-white shadow-warm transition hover:bg-brand-600"
                >
                  Explore the Community →
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
