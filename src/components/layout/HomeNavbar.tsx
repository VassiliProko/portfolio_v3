'use client';

import React, { useCallback, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, useAnimationControls, useReducedMotion } from 'motion/react';
import { CASE_STUDY_TITLES, CaseStudyCrumbs, CaseStudyWorkCrumb } from '@/src/components/layout/CaseStudyCrumbs';
import { NavName } from '@/src/components/layout/NavName';
import { ThemeToggle } from '@/src/components/ui/ThemeToggle';
import { useHomeEnterAnimation } from '@/src/contexts/HomeEnterAnimationContext';
import {
  HOME_NAV_LOGO_PECK_COOLDOWN_MS,
  HOME_NAV_LOGO_PECK_EASE,
  HOME_NAV_LOGO_PECK_PEAK_AT,
  HOME_NAV_LOGO_PECK_REPEAT_DELAY_MS,
  HOME_NAV_LOGO_PECK_ROTATE,
  HOME_NAV_LOGO_PECK_S,
  HOME_NAV_LOGO_PECK_X,
  HOME_NAV_LOGO_PECK_Y,
  HOME_NAV_RIGHT_ENTER_EASE,
  HOME_NAV_RIGHT_ENTER_OFFSET_PX,
  HOME_NAV_RIGHT_ENTER_S,
} from '@/src/components/ui/homeNavbarMotion';

export const HomeNavbar: React.FC = () => {
  const pathname = usePathname();
  const caseStudyTitle = CASE_STUDY_TITLES[pathname];
  const { enableNavbarEnter, duckIntroActive, notifyNavbarPeak } = useHomeEnterAnimation();
  const prefersReducedMotion = useReducedMotion();
  const enterCompleteRef = useRef(!enableNavbarEnter);
  const isHomeHoveringRef = useRef(false);
  /** A peck, the rest after it, then the longer wait before repeating under a resting pointer. */
  const peckPhaseRef = useRef<'idle' | 'pecking' | 'cooling' | 'waiting'>('idle');
  /** The pointer came back before the last peck had rested. */
  const peckAgainRef = useRef(false);
  const startPeckRef = useRef<(() => void) | null>(null);
  const peckRepeatTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navControls = useAnimationControls();
  const peckControls = useAnimationControls();
  const shouldEnterFromTop = enableNavbarEnter && !duckIntroActive;

  useEffect(() => {
    if (!shouldEnterFromTop) {
      if (!enableNavbarEnter) {
        navControls.set({ opacity: 1, y: 0 });
        enterCompleteRef.current = true;
        notifyNavbarPeak();
      }
      return;
    }

    enterCompleteRef.current = false;
    let cancelled = false;

    const runSequence = async () => {
      if (prefersReducedMotion) {
        navControls.set({ opacity: 1, y: 0 });
        notifyNavbarPeak();
        enterCompleteRef.current = true;
        return;
      }

      navControls.set({ opacity: 0, y: -HOME_NAV_RIGHT_ENTER_OFFSET_PX });
      notifyNavbarPeak();

      await navControls.start({
        opacity: 1,
        y: 0,
        transition: {
          duration: HOME_NAV_RIGHT_ENTER_S,
          ease: HOME_NAV_RIGHT_ENTER_EASE,
        },
      });

      if (!cancelled) {
        enterCompleteRef.current = true;
      }
    };

    void runSequence();

    return () => {
      cancelled = true;
    };
  }, [
    enableNavbarEnter,
    navControls,
    notifyNavbarPeak,
    prefersReducedMotion,
    shouldEnterFromTop,
  ]);

  const runPeckOnce = useCallback(async () => {
    await peckControls.start({
      x: [0, HOME_NAV_LOGO_PECK_X, 0],
      y: [0, HOME_NAV_LOGO_PECK_Y, 0],
      rotate: [0, HOME_NAV_LOGO_PECK_ROTATE, 0],
      transition: {
        duration: HOME_NAV_LOGO_PECK_S,
        times: [0, HOME_NAV_LOGO_PECK_PEAK_AT, 1],
        ease: HOME_NAV_LOGO_PECK_EASE,
      },
    });
  }, [peckControls]);

  const clearPeckRepeat = useCallback(() => {
    if (peckRepeatTimeoutRef.current) {
      clearTimeout(peckRepeatTimeoutRef.current);
      peckRepeatTimeoutRef.current = null;
    }
  }, []);

  // Once started, a peck always plays out and rests, whatever the pointer does.
  const startPeck = useCallback(() => {
    clearPeckRepeat();
    peckPhaseRef.current = 'pecking';
    peckAgainRef.current = false;

    void runPeckOnce().then(() => {
      peckPhaseRef.current = 'cooling';
      peckRepeatTimeoutRef.current = setTimeout(() => {
        if (!isHomeHoveringRef.current) {
          peckPhaseRef.current = 'idle';
        } else if (peckAgainRef.current) {
          startPeckRef.current?.();
        } else {
          peckPhaseRef.current = 'waiting';
          peckRepeatTimeoutRef.current = setTimeout(
            () => startPeckRef.current?.(),
            HOME_NAV_LOGO_PECK_REPEAT_DELAY_MS - HOME_NAV_LOGO_PECK_COOLDOWN_MS,
          );
        }
      }, HOME_NAV_LOGO_PECK_COOLDOWN_MS);
    });
  }, [clearPeckRepeat, runPeckOnce]);

  useEffect(() => {
    startPeckRef.current = startPeck;
  }, [startPeck]);

  const handleHomeMouseEnter = useCallback(() => {
    if (prefersReducedMotion || !enterCompleteRef.current) {
      return;
    }

    isHomeHoveringRef.current = true;

    if (peckPhaseRef.current === 'idle' || peckPhaseRef.current === 'waiting') {
      startPeck();
    } else {
      peckAgainRef.current = true;
    }
  }, [prefersReducedMotion, startPeck]);

  const handleHomeMouseLeave = useCallback(() => {
    isHomeHoveringRef.current = false;

    if (peckPhaseRef.current === 'waiting') {
      clearPeckRepeat();
      peckPhaseRef.current = 'idle';
    }
  }, [clearPeckRepeat]);

  const handleHomeClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      if (pathname !== '/' || window.scrollY <= 0) {
        return;
      }

      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [pathname],
  );

  useEffect(
    () => () => {
      isHomeHoveringRef.current = false;
      clearPeckRepeat();
    },
    [clearPeckRepeat],
  );

  return (
    <div className="relative">
      <motion.div
        className="relative z-10 flex w-full items-center justify-between bg-background"
        animate={navControls}
        initial={
          enableNavbarEnter
            ? { opacity: 0, y: -HOME_NAV_RIGHT_ENTER_OFFSET_PX }
            : false
        }
      >
        <div className="flex min-w-0 items-center gap-2">
          <Link
            href="/"
            prefetch={false}
            onClick={handleHomeClick}
            onMouseEnter={handleHomeMouseEnter}
            onMouseLeave={handleHomeMouseLeave}
            className="group/home shrink-0 py-3 focus:outline-none"
            aria-label={caseStudyTitle ? 'Back to work' : 'Home'}
          >
            {/* The ring hugs the logo, not the taller hit area. */}
            <span className="relative flex items-center rounded-md group-focus-visible/home:outline group-focus-visible/home:outline-2 group-focus-visible/home:outline-offset-2 group-focus-visible/home:outline-focus-outline">
              <span className="relative block h-9 w-9 shrink-0" aria-hidden>
                <motion.span
                  className="relative block h-full w-full origin-[35%_78%]"
                  animate={peckControls}
                  initial={{ x: 0, y: 0, rotate: 0 }}
                >
                  <Image
                    src="/logo.svg"
                    alt=""
                    fill
                    className="object-contain"
                    priority
                    aria-hidden
                  />
                </motion.span>
              </span>
              <NavName folded={Boolean(caseStudyTitle)} />
              <CaseStudyWorkCrumb show={Boolean(caseStudyTitle)} />
            </span>
          </Link>
          <CaseStudyCrumbs title={caseStudyTitle} />
        </div>

        <ThemeToggle className="-mr-3" />
      </motion.div>
    </div>
  );
};
