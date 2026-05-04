import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';

import { Reveal, RevealText } from '@/components/motion/reveal';
import { Link } from '@/i18n/routing';
import { projects } from '@/data/projects';
import type { Locale } from '@/i18n/routing';
import { routing } from '@/i18n/routing';

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    projects.map((p) => ({ locale, slug: p.slug }))
  );
}

export default function CaseStudyPage({
  params,
}: {
  params: { locale: Locale; slug: string };
}) {
  setRequestLocale(params.locale);
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  return (
    <article className="relative mx-auto max-w-[1400px] px-6 pb-32 pt-40 md:px-10">
      {/* Header */}
      <header className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-12">
        <div className="md:col-span-8">
          <Reveal>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              {project.client} · {project.year}
            </div>
          </Reveal>
          <h1 className="mt-4 font-display text-5xl leading-[0.95] tracking-tight md:text-7xl">
            <RevealText text={project.title[params.locale]} />
          </h1>
          <Reveal delay={0.3} className="mt-8 max-w-2xl">
            <p className="text-lg leading-relaxed text-fg/85 md:text-xl">
              {project.summary[params.locale]}
            </p>
          </Reveal>
        </div>

        <aside className="space-y-6 md:col-span-4">
          <Meta label="Role" value={project.role[params.locale]} />
          <Meta label="Year" value={String(project.year)} />
          <Meta label="Stack" value={project.stack.join(' · ')} />
        </aside>
      </header>

      {/* Hero visual placeholder */}
      <div
        className={`relative mb-24 aspect-[16/9] w-full overflow-hidden rounded-2xl ${project.placeholderGradient}`}
      >
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute bottom-6 left-6 font-mono text-xs uppercase tracking-widest text-fg/60">
          [ hero — drop /public/projects/{project.slug}/hero.jpg ]
        </div>
      </div>

      {/* Case study body — placeholder structure */}
      <div className="mx-auto max-w-3xl space-y-16 text-fg/90">
        <Section title="Context">
          <p className="text-lg leading-relaxed">
            [ Placeholder — the case study narrative goes here. We&rsquo;ll write this together
            in a follow-up session. Format: Context → Problem → Process → Decisions → Outcome. ]
          </p>
        </Section>

        <Section title="Problem">
          <p className="text-lg leading-relaxed">
            [ What was broken / what was the user need / what was the business pain? ]
          </p>
        </Section>

        <Section title="Process">
          <p className="text-lg leading-relaxed">
            [ Research, hypotheses, sketches, iterations, decisions made and rejected. ]
          </p>
        </Section>

        <Section title="Outcome">
          <p className="text-lg leading-relaxed">
            [ What shipped, what we learned, what we&rsquo;d do differently. Quantitative
            evidence wherever possible. ]
          </p>
        </Section>
      </div>

      {/* Back link */}
      <div className="mt-32 border-t border-line pt-10">
        <Link
          href="/work"
          className="group inline-flex items-center gap-3 text-sm text-muted transition-colors hover:text-fg"
        >
          <span className="transition-transform group-hover:-translate-x-1">←</span>
          All projects
        </Link>
      </div>
    </article>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-t border-line pt-3">
      <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
        {label}
      </div>
      <div className="mt-1 text-sm">{value}</div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
        {title}
      </h2>
      {children}
    </section>
  );
}
