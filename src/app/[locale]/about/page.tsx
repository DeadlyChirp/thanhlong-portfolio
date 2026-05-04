import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';

import { Reveal, RevealText } from '@/components/motion/reveal';
import type { Locale } from '@/i18n/routing';

export default function AboutPage({
  params,
}: {
  params: { locale: Locale };
}) {
  setRequestLocale(params.locale);
  const t = useTranslations('about');

  return (
    <section className="relative mx-auto max-w-[1400px] px-6 pb-32 pt-40 md:px-10">
      <Reveal>
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          {t('kicker')}
        </div>
      </Reveal>

      <h1 className="mt-6 max-w-4xl font-display text-6xl leading-[0.95] tracking-tight md:text-8xl">
        <RevealText text={t('title')} />
      </h1>

      <Reveal delay={0.3} className="mt-12 max-w-2xl">
        <p className="text-lg leading-relaxed text-fg/85 md:text-xl">{t('body')}</p>
      </Reveal>

      <div className="mt-20 grid grid-cols-1 gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-zinc-700 via-zinc-800 to-zinc-900">
            <div className="flex h-full w-full items-end p-4">
              <div className="font-mono text-[10px] uppercase tracking-widest text-fg/40">
                [ drop /public/photo.jpg ]
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-12 md:col-span-7">
          <Block title="Background">
            [ Placeholder — pull from CV: education, key roles, side projects, founding story. ]
          </Block>
          <Block title="Approach">
            [ Placeholder — how you work, what you believe about product/design/users. ]
          </Block>
          <Block title="Currently">
            [ Placeholder — what you&rsquo;re focused on right now and what you&rsquo;re open to. ]
          </Block>
        </div>
      </div>
    </section>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line pt-6">
      <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
        {title}
      </div>
      <p className="mt-3 text-base leading-relaxed text-fg/85">{children}</p>
    </div>
  );
}
