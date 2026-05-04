'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useTranslations } from 'next-intl';

import { RevealText, Reveal } from '@/components/motion/reveal';

export function Hero() {
  const t = useTranslations('hero');
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  // Parallax: title moves up slightly as you scroll out
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden border-b border-line"
    >
      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg" />

      {/* Top status bar */}
      <div className="relative z-10 mx-auto flex max-w-[1600px] items-center justify-between px-6 pt-28 md:px-10 md:pt-32">
        <Reveal delay={0.6}>
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {t('available')}
          </div>
        </Reveal>
        <Reveal delay={0.7}>
          <div className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-muted md:block">
            Paris · 48.85°N / 2.35°E
          </div>
        </Reveal>
      </div>

      {/* Title */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 mx-auto mt-16 max-w-[1600px] px-6 md:mt-24 md:px-10"
      >
        <h1 className="font-display text-[18vw] leading-[0.85] tracking-[-0.04em] md:text-[14vw] lg:text-[12vw]">
          <span className="block">
            <RevealText text={t('lineOne')} delay={0.2} />
          </span>
          <span className="mt-2 block italic font-serif text-accent">
            <RevealText text={t('lineTwo')} delay={0.45} />
          </span>
        </h1>
      </motion.div>

      {/* Tagline + scroll hint */}
      <div className="absolute bottom-10 left-0 right-0 z-10 mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-end md:px-10">
        <Reveal delay={1.0} className="max-w-md">
          <p className="text-base text-fg/80 md:text-lg">{t('tagline')}</p>
        </Reveal>

        <Reveal delay={1.2}>
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            {t('scroll')}
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="block h-3 w-px bg-muted"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
