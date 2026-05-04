'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/routing';
import type { Project } from '@/data/projects';
import type { Locale } from '@/i18n/routing';

type ProjectCardProps = {
  project: Project;
  locale: Locale;
  index: number;
};

export function ProjectCard({ project, locale, index }: ProjectCardProps) {
  const t = useTranslations('selectedWork');
  const isLarge = !!project.featured;

  return (
    <Link
      href={{ pathname: '/work/[slug]', params: { slug: project.slug } }}
      data-cursor={t('viewCase')}
      className={`group relative block overflow-hidden rounded-2xl border border-line bg-surface ${
        isLarge ? 'md:col-span-2' : ''
      }`}
    >
      {/* Visual */}
      <div
        className={`relative w-full overflow-hidden ${
          isLarge ? 'aspect-[16/10]' : 'aspect-[4/5]'
        }`}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title[locale]}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            sizes={isLarge ? '(min-width: 768px) 66vw, 100vw' : '(min-width: 768px) 33vw, 100vw'}
          />
        ) : (
          <div className={`absolute inset-0 ${project.placeholderGradient}`}>
            <div className="absolute inset-0 bg-grid opacity-30" />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 + index * 0.1, duration: 1 }}
              className="absolute bottom-6 left-6 font-mono text-xs uppercase tracking-widest text-fg/60"
            >
              [ asset placeholder — drop image at /public/projects/{project.slug}/hero.jpg ]
            </motion.div>
          </div>
        )}

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </div>

      {/* Meta */}
      <div className="flex items-start justify-between gap-6 p-6 md:p-8">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            {project.client} · {project.year}
          </div>
          <h3 className="mt-2 font-display text-2xl leading-tight md:text-3xl">
            {project.title[locale]}
          </h3>
          <p className="mt-3 max-w-xl text-sm text-muted md:text-base">
            {project.summary[locale]}
          </p>
        </div>

        <div className="hidden shrink-0 items-center justify-center rounded-full border border-line p-3 transition-transform duration-500 group-hover:rotate-45 group-hover:border-accent md:flex">
          <ArrowUpRight />
        </div>
      </div>
    </Link>
  );
}

function ArrowUpRight() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M5 15L15 5M15 5H7M15 5V13"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
