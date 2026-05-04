import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';

import { ProjectCard } from '@/components/ui/project-card';
import { Reveal, RevealText } from '@/components/motion/reveal';
import { projects } from '@/data/projects';
import type { Locale } from '@/i18n/routing';

export default function WorkIndexPage({
  params,
}: {
  params: { locale: Locale };
}) {
  setRequestLocale(params.locale);
  const t = useTranslations('selectedWork');

  return (
    <section className="relative mx-auto max-w-[1600px] px-6 pb-32 pt-40 md:px-10">
      <Reveal>
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          {t('kicker')} · ({projects.length})
        </div>
      </Reveal>

      <h1 className="mt-6 max-w-4xl font-display text-6xl leading-[0.95] tracking-tight md:text-8xl">
        <RevealText text={t('title')} />
      </h1>

      <div className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} locale={params.locale} index={i} />
        ))}
      </div>
    </section>
  );
}
