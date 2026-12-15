import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="mx-auto max-w-md text-center">
          <div className="text-7xl">🦴</div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight">Lost the scent</h1>
          <p className="mt-2 text-ink-soft">We couldn't find that page. Want to head back to the pack?</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn-primary">Home</Link>
            <Link href="/community/" className="btn-ghost">Community →</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
