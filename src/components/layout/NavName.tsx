'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { HOME_NAV_RIGHT_ENTER_EASE } from '@/src/components/ui/homeNavbarMotion';

const FOLD = { duration: 0.45, ease: HOME_NAV_RIGHT_ENTER_EASE };
/** Waits for the breadcrumb to clear, then fades in as it drops into place. */
const DROP_PX = 10;
const DROP = { duration: 0.35, delay: 0.12, ease: HOME_NAV_RIGHT_ENTER_EASE };

/** The name beside the duck. It folds away on a case study, and drops back in from the top on the way home. */
export function NavName({ folded }: { folded: boolean }) {
  const reduced = useReducedMotion();
  const still = { duration: 0 };

  return (
    <motion.span
      className="block overflow-hidden whitespace-nowrap"
      aria-hidden={folded}
      initial={false}
      animate={folded ? { width: 0, opacity: 0, y: 0 } : { width: 'auto', opacity: 1, y: [-DROP_PX, 0] }}
      transition={reduced ? still : folded ? FOLD : { ...DROP, width: still }}
    >
      <span className="block pl-3 font-sans text-base font-bold uppercase tracking-[0.15em] text-name-gradient">
        Vassili Prokopenko
      </span>
    </motion.span>
  );
}
