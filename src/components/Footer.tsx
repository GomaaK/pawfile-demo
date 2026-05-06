import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-ink/5 bg-cream">
      <div className="container-x py-10 text-sm text-ink-muted">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-2 text-ink">
            <span className="text-xl" aria-hidden>🐾</span>
            <span className="font-bold tracking-tight">PawFile</span>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/" className="hover:text-brand">Home</Link>
            <Link href="/community" className="hover:text-brand">Community</Link>
            <Link href="/trainer/maha" className="hover:text-brand">Trainers</Link>
            <Link href="/assessment" className="hover:text-brand">Assessment</Link>
          </nav>
          <div>© {new Date().getFullYear()} PawFile · Built with love for dogs.</div>
        </div>
      </div>
    </footer>
  );
}
