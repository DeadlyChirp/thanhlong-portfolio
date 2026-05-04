import { Link } from '@/i18n/routing';

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[80svh] max-w-[1400px] flex-col items-start justify-center px-6 md:px-10">
      <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
        404
      </div>
      <h1 className="mt-4 font-display text-6xl leading-[0.95] tracking-tight md:text-9xl">
        Page not found.
      </h1>
      <Link
        href="/"
        className="mt-10 inline-flex items-center gap-3 rounded-full border border-line px-6 py-3 text-sm hover:border-accent hover:text-accent"
      >
        ← Back home
      </Link>
    </section>
  );
}
