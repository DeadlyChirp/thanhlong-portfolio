'use client';

import { useTranslations } from 'next-intl';

import { Reveal, RevealText } from '@/components/motion/reveal';
import { ProjectCard } from '@/components/ui/project-card';
import { Magnetic } from '@/components/ui/magnetic';
import { Link } from '@/i18n/routing';
import { projects } from '@/data/projects';
import type { Locale } from '@/i18n/routing';

export function SelectedWork({ locale }: { locale: Locale }) {
  const t = useTranslations('selectedWork');

  return (
    <section
      id="work"
      className="relative mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-40"
    >
      <div className="mb-16 flex items-end justify-between gap-8 md:mb-24">
        <div>
          <Reveal>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              {t('kicker')} ({projects.length})
            </div>
          </Reveal>
          <h2 className="mt-4 font-display text-5xl leading-[0.95] tracking-tight md:text-7xl">
            <RevealText text={t('title')} />
          </h2>
        </div>

        <Magnetic className="hidden md:block">
          <Link
            href="/work"
            data-cursor="all"
            className="group flex items-center gap-3 rounded-full border border-line px-6 py-3 text-sm transition-colors hover:border-accent hover:text-accent"
          >
            {t('viewAll')}
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </Magnetic>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.slug}
            project={project}
            locale={locale}
            index={i}
          />
        ))}
      </div>
    </section>
  );
}
