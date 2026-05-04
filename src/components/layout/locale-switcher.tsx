'use client';

import { useLocale } from 'next-intl';
import { useTransition } from 'react';
import { useRouter, usePathname } from '@/i18n/routing';
import { routing } from '@/i18n/routing';

export function LocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const switchTo = (next: string) => {
    if (next === locale) return;
    startTransition(() => {
      // @ts-expect-error -- next-intl typed pathname is fine to reuse here
      router.replace(pathname, { locale: next });
    });
  };

  return (
    <div
      className={`flex items-center gap-1 font-mono text-xs uppercase ${
        isPending ? 'opacity-50' : ''
      }`}
    >
      {routing.locales.map((l, i) => (
        <span key={l} className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => switchTo(l)}
            className={`transition-colors ${
              l === locale ? 'text-fg' : 'text-muted hover:text-fg'
            }`}
            aria-current={l === locale ? 'true' : undefined}
          >
            {l}
          </button>
          {i < routing.locales.length - 1 && (
            <span className="text-muted">/</span>
          )}
        </span>
      ))}
    </div>
  );
}
