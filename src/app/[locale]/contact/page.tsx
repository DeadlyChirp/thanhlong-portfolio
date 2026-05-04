import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';

import { Reveal, RevealText } from '@/components/motion/reveal';
import type { Locale } from '@/i18n/routing';

export default function ContactPage({
  params,
}: {
  params: { locale: Locale };
}) {
  setRequestLocale(params.locale);
  const t = useTranslations('contact');

  return (
    <section className="relative mx-auto flex max-w-[1400px] flex-col px-6 pb-32 pt-40 md:px-10">
      <Reveal>
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          {t('kicker')}
        </div>
      </Reveal>

      <h1 className="mt-6 font-display text-6xl leading-[0.95] tracking-tight md:text-9xl">
        <RevealText text={t('title')} />
      </h1>

      <Reveal delay={0.3} className="mt-10 max-w-xl">
        <p className="text-lg leading-relaxed text-fg/85 md:text-xl">
          {t('subtitle')}
        </p>
      </Reveal>

      <div className="mt-20 grid max-w-3xl grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2">
        <ContactCell label={t('email')} value="thanhlongtng.6821@gmail.com" href="mailto:thanhlongtng.6821@gmail.com" />
        <ContactCell label={t('linkedin')} value="in/tang-thanh-long" href="https://www.linkedin.com/in/tang-thanh-long-7023ab226/" />
        <ContactCell label={t('github')} value="@DeadlyChirp" href="https://github.com/DeadlyChirp" />
        <ContactCell label="Location" value="Paris, France" href="" />
      </div>
    </section>
  );
}

function ContactCell({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href: string;
}) {
  const Tag = href ? 'a' : 'div';
  const props = href
    ? {
        href,
        target: href.startsWith('http') ? '_blank' : undefined,
        rel: href.startsWith('http') ? 'noreferrer' : undefined,
      }
    : {};

  return (
    <Tag
      {...props}
      data-cursor={href ? 'open' : undefined}
      className="group block bg-bg p-8 transition-colors hover:bg-surface md:p-10"
    >
      <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
        {label}
      </div>
      <div className="mt-3 flex items-center gap-3 font-display text-2xl tracking-tight md:text-3xl">
        {value}
        {href && (
          <span className="transition-transform group-hover:translate-x-1">→</span>
        )}
      </div>
    </Tag>
  );
}
