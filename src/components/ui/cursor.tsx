'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Custom cursor — small dot that grows and fills with text on hoverable
 * elements. Standard pattern in motion-rich portfolios. Disabled on touch.
 */
export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });

  const [hovering, setHovering] = useState<string | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    // Enable only on devices with a fine pointer
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setEnabled(mq.matches);
    const onChange = () => setEnabled(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };

    const over = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const cursorTarget = target.closest('[data-cursor]') as HTMLElement | null;
      if (cursorTarget) {
        setHovering(cursorTarget.dataset.cursor || 'view');
      } else if (target.closest('a, button')) {
        setHovering('link');
      } else {
        setHovering(null);
      }
    };

    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', over);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const isHovering = hovering !== null;
  const label = hovering && hovering !== 'link' ? hovering : '';

  return (
    <motion.div
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[1000] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
      aria-hidden="true"
    >
      <motion.div
        animate={{
          width: isHovering ? (label ? 96 : 56) : 12,
          height: isHovering ? (label ? 96 : 56) : 12,
        }}
        transition={{ type: 'spring', stiffness: 250, damping: 22 }}
        className="flex items-center justify-center rounded-full bg-fg text-bg"
      >
        {label && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-mono text-[10px] uppercase tracking-widest"
          >
            {label}
          </motion.span>
        )}
      </motion.div>
    </motion.div>
  );
}
