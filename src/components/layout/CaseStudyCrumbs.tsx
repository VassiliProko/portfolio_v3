'use client';

import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CaretRight } from '@phosphor-icons/react';
import { HOME_NAV_RIGHT_ENTER_EASE } from '@/src/components/ui/homeNavbarMotion';

/** Every page built on CaseStudyLayout, by path. A new case study needs a line here. */
export const CASE_STUDY_TITLES: Record<string, string> = {
  '/generallearning': 'General Learning',
  '/claudebuilderclub': 'Claude Builder Club',
  '/prettify-minerva': 'Prettify Minerva',
  '/mcss': 'McGill Chinese Students’ Society',
  '/jetpacks': 'Jetpacks',
  '/usthing': 'USThing',
  '/dojo-icons': 'RevisionDojo Icons',
};

function crumbMotion(reduced: boolean | null, delay: number) {
  return {
    initial: { opacity: 0, x: -10 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -10, transition: { duration: reduced ? 0 : 0.15 } },
    transition: reduced ? { duration: 0 } : { duration: 0.4, delay, ease: HOME_NAV_RIGHT_ENTER_EASE },
  };
}

/** "Work" beside the duck. It sits inside the home link, so the two read and click as one. */
export function CaseStudyWorkCrumb({ show }: { show: boolean }) {
  const reduced = useReducedMotion();

  return (
    <AnimatePresence initial={false} mode="popLayout">
      {show ? (
        <motion.span
          key="work"
          className="block shrink-0 pl-3 text-base font-medium text-text-muted transition-colors duration-micro ease-snap group-hover/home:text-text group-focus-visible/home:text-text"
          {...crumbMotion(reduced, 0.2)}
        >
          Work
        </motion.span>
      ) : null}
    </AnimatePresence>
  );
}

/** "› Project" after the home link. Each piece slides in once the name has folded away. */
export function CaseStudyCrumbs({ title }: { title?: string }) {
  const reduced = useReducedMotion();

  return (
    <AnimatePresence initial={false} mode="popLayout">
      {title ? (
        <motion.div
          key="crumbs"
          className="flex min-w-0 items-center gap-2 text-base font-medium"
          exit={{ opacity: 0, x: -10, transition: { duration: reduced ? 0 : 0.15 } }}
        >
          <motion.span className="flex shrink-0 text-text-muted" aria-hidden {...crumbMotion(reduced, 0.26)}>
            <CaretRight size={12} weight="bold" />
          </motion.span>
          {/* Keyed by title, so going from one case study to another swaps just the name. */}
          <motion.span key={title} className="min-w-0 truncate text-text" aria-current="page" {...crumbMotion(reduced, 0.32)}>
            {title}
          </motion.span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
