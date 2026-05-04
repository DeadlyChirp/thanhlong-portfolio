'use client';

import { useTranslations } from 'next-intl';

import { Reveal, RevealText } from '@/components/motion/reveal';
import { Magnetic } from '@/components/ui/magnetic';
import { Link } from '@/i18n/routing';

export function AboutSection() {
  const t = useTranslations('about');

  const meta = [
    { label: t('based'), value: t('basedValue') },
    { label: t('languages'), value: t('languagesValue') },
    { label: t('stack'), value: t('stackValue') },
  ];

  return (
    <section
      id="about"
      className="relative mx-auto max-w-[1600px] border-t border-line px-6 py-24 md:px-10 md:py-40"
    >
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-4">
          <Reveal>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              {t('kicker')}
            </div>
          </Reveal>

          {/* Photo placeholder — drop /public/photo.jpg to replace */}
          <div className="mt-6 aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl bg-gradient-to-br from-zinc-700 via-zinc-800 to-zinc-900">
            <div className="flex h-full w-full items-end p-4">
              <div className="font-mono text-[10px] uppercase tracking-widest text-fg/40">
                [ drop /public/photo.jpg ]
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-8">
          <h2 className="font-display text-5xl leading-[1.05] tracking-tight md:text-7xl">
            <RevealText text={t('title')} />
          </h2>

          <Reveal delay={0.2} className="mt-10">
            <p className="max-w-2xl text-lg leading-relaxed text-fg/85 md:text-xl">
              {t('body')}
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {meta.map((item, i) => (
              <Reveal key={item.label} delay={0.3 + i * 0.06}>
                <div className="border-t border-line pt-4">
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                    {item.label}
                  </div>
                  <div className="mt-2 text-sm">{item.value}</div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.6} className="mt-14">
            <Magnetic>
              <Link
                href="/about"
                data-cursor="more"
                className="group inline-flex items-center gap-3 rounded-full border border-line px-7 py-4 text-sm transition-colors hover:border-accent hover:text-accent"
              >
                {t('cta')}
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </Magnetic>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
