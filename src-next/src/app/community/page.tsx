import Link from "next/link";
import { owners } from "@/data/owners";
import { dogs as allDogs, getDogsByOwner } from "@/data/dogs";
import { asset } from "@/components/asset";
import { Reveal } from "@/components/Reveal";

export const metadata = {
  title: "Community — PawFile",
  description: "Real owners, real journeys. Browse the PawFile community.",
};

export default function CommunityPage() {
  return (
    <section className="section">
      <div className="container-x">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="chip mb-4">Community</span>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Real owners. Real dogs. Real journeys.
            </h1>
            <p className="mt-4 text-ink-soft">
              Browse the PawFile community to see how other owners are training, learning, and
              growing alongside their dogs.
            </p>
          </div>
        </Reveal>

        {allDogs.filter((d) => d.real).map((d) => (
          <Reveal key={d.slug}>
            <Link href={`/dog/${d.slug}/`} className="card card-hover mx-auto mt-10 grid max-w-3xl overflow-hidden sm:grid-cols-[220px,1fr]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(`/media/ricky/${d.photo}`)} alt={d.name} className="h-full max-h-60 w-full object-cover sm:max-h-none" />
              <div className="p-6">
                <span className="chip">Full profile</span>
                <h2 className="mt-2 text-2xl font-extrabold">{d.name} <span>{d.emoji}</span></h2>
                <p className="text-sm text-ink-muted">{d.breed} · trained by Maha</p>
                <p className="mt-3 text-sm text-ink-soft">{d.about}</p>
                <span className="mt-4 inline-block text-sm font-bold text-brand-700">Open profile →</span>
              </div>
            </Link>
          </Reveal>
        ))}
        <p className="mx-auto mt-12 max-w-2xl text-center text-sm text-ink-muted">The profiles below are sample profiles with mock data, shown to illustrate how the community will look.</p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {owners.map((o, i) => {
            const dogs = getDogsByOwner(o.slug);
            const featured = dogs[0];
            return (
              <Reveal key={o.slug} delay={i * 60}>
                <Link
                  href={`/owner/${o.slug}/`}
                  className="card card-hover group block h-full p-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-cream text-2xl shadow-soft">
                      {o.avatar}
                    </div>
                    <div>
                      <div className="font-bold text-ink">{o.name}</div>
                      <div className="text-xs text-ink-muted">{o.location}</div>
                    </div>
                  </div>

                  <div className="mt-5 rounded-2xl bg-cream p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-2xl">
                          {featured?.emoji ?? "🐾"}
                        </span>
                        <div>
                          <div className="text-sm font-semibold">{featured?.name}</div>
                          <div className="text-xs text-ink-muted">{featured?.breed}</div>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-brand-700">
                        {dogs.length} dog{dogs.length === 1 ? "" : "s"}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 line-clamp-3 text-sm text-ink-soft">{o.bio}</p>

                  <div className="mt-5 flex items-center justify-between text-xs text-ink-muted">
                    <span>Member since {o.memberSince}</span>
                    <span className="font-semibold text-brand-700 transition group-hover:translate-x-1">
                      View profile →
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
