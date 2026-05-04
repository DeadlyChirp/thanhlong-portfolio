import { setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';

import { Hero } from '@/components/sections/hero';
import { SelectedWork } from '@/components/sections/selected-work';
import { AboutSection } from '@/components/sections/about-section';
import { Marquee } from '@/components/ui/marquee';
import type { Locale } from '@/i18n/routing';

export default function HomePage({
  params,
}: {
  params: { locale: Locale };
}) {
  setRequestLocale(params.locale);

  return (
    <>
      <Hero />

      {/* Marquee transition between Hero and Work */}
      <MarqueeBand />

      <SelectedWork locale={params.locale} />

      <AboutSection />
    </>
  );
}

function MarqueeBand() {
  const tMarquee = useTranslations('marquee');
  const phrases = (tMarquee.raw('phrases') as string[] | undefined) ?? [
    'Product Design',
    'End-to-end',
  ];

  return (
    <div className="border-y border-line bg-surface py-8">
      <Marquee speed="slow">
        {phrases.map((p, i) => (
          <span
            key={i}
            className="font-display text-3xl tracking-tight text-fg/60 md:text-4xl"
          >
            {p}
            <span className="ml-12 text-accent">/</span>
          </span>
        ))}
      </Marquee>
    </div>
  );
}
