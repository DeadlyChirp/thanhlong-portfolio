'use client';

import { type ReactNode } from 'react';

type MarqueeProps = {
  children: ReactNode;
  /** "slow" doubles the duration */
  speed?: 'normal' | 'slow';
  /** reverse direction */
  reverse?: boolean;
  className?: string;
};

/**
 * Pure-CSS marquee that loops content. We render the children twice so the
 * loop is seamless. Pause on hover for accessibility.
 */
export function Marquee({
  children,
  speed = 'normal',
  reverse = false,
  className = '',
}: MarqueeProps) {
  const animationClass =
    speed === 'slow' ? 'animate-marquee-slow' : 'animate-marquee';

  return (
    <div
      className={`relative flex w-full overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <div
        className={`flex shrink-0 ${animationClass} hover:[animation-play-state:paused]`}
        style={{
          animationDirection: reverse ? 'reverse' : 'normal',
        }}
      >
        <div className="flex shrink-0 items-center gap-12 pr-12">{children}</div>
        <div className="flex shrink-0 items-center gap-12 pr-12">{children}</div>
      </div>
    </div>
  );
}
