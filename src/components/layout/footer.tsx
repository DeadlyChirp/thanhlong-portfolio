'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Marquee } from '@/components/ui/marquee';

export function Footer() {
  const t = useTranslations('footer');
  const tContact = useTranslations('contact');
  const tMarquee = useTranslations('marquee');
  const locale = useLocale();

  // Pull array of phrases via raw because next-intl stores them as a JSON array
  const phrases = (
    tMarquee.raw('phrases') as string[] | undefined
  ) ?? ['Product Design', 'End-to-end'];

  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-32 border-t border-line">
      {/* Marquee band */}
      <div className="border-b border-line py-10">
        <Marquee>
          {phrases.map((p, i) => (
            <span
              key={i}
              className="font-display text-5xl tracking-tight md:text-7xl"
            >
              {p}
              <span className="ml-12 text-accent">✦</span>
            </span>
          ))}
        </Marquee>
      </div>

      {/* Contact strip */}
      <div className="mx-auto max-w-[1600px] px-6 py-16 md:px-10 md:py-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              {tContact('kicker')}
            </div>
            <h2 className="mt-3 font-display text-5xl leading-[0.95] tracking-tight md:text-7xl">
              {tContact('title')}
            </h2>
            <p className="mt-4 max-w-md text-muted">
              {tContact('subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:col-span-5 md:grid-cols-2">
            <FooterLink
              label={tContact('email')}
              value="thanhlongtng.6821@gmail.com"
              href="mailto:thanhlongtng.6821@gmail.com"
            />
            <FooterLink
              label={tContact('linkedin')}
              value="in/tang-thanh-long"
              href="https://www.linkedin.com/in/tang-thanh-long-7023ab226/"
            />
            <FooterLink
              label={tContact('github')}
              value="@DeadlyChirp"
              href="https://github.com/DeadlyChirp"
            />
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 md:flex-row md:items-center">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            © {year} Thanh Long Tang. {t('rights')}
          </div>
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            {t('builtWith')}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noreferrer' : undefined}
      data-cursor="open"
      className="group block border-t border-line pt-4"
    >
      <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
        {label}
      </div>
      <div className="mt-1 flex items-center justify-between gap-4 text-base transition-colors group-hover:text-accent">
        <span className="truncate">{value}</span>
        <span className="transition-transform group-hover:translate-x-1">→</span>
      </div>
    </a>
  );
}
