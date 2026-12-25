'use client';

import React from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useAnimate, useInView, useReducedMotion } from 'motion/react';
import { FixedOnboardingFooter, SLIDES } from '@/src/components/ui/OnePrepOnboardingPreview';
import phoneStyles from '@/src/components/ui/OnePrepOnboardingPreview.module.css';
import { cn } from '@/src/utils/cn';
import styles from './OnePrepTouchpoints.module.css';

const ASSETS = '/images/optimized/generallearning';

const SLIDE_MS = 2600;
/** How long a notification stays before it leaves and pops in again. */
const NOTIFICATION_MS = 4800;
/** Centre-to-centre distance between slides, in slide widths. */
const SLIDE_SPACING_PCT = 114;
const SWEEP = { duration: 0.85, ease: [0.45, 0, 0.25, 1] as [number, number, number, number] };
const STILL = { duration: 0 };

const STEPS = [
  {
    title: 'Launch screen',
    body: 'The first launch is where a new student decides whether to stay. I put the product’s value up front, one feature per screen, and kept sign up one tap away on all five, to cut drop-off before it could start.',
  },
  {
    title: 'Reminders',
    body: 'The prompt showed what a reminder would look like and gave a reason for it, so students knew what they were saying yes to.',
  },
];

const wrap = (slot: number) => ((slot % SLIDES.length) + SLIDES.length) % SLIDES.length;

/** Slides travelling left across the phone's screen. */
function SlideTrack({ step, still, className }: { step: number; still: boolean; className: string }) {
  return [-2, -1, 0, 1, 2].map((offset) => {
    const slot = step + offset;
    return (
      <motion.div
        key={slot}
        className={className}
        initial={false}
        animate={{ x: `${offset * SLIDE_SPACING_PCT}%` }}
        transition={still ? STILL : SWEEP}
      >
        <Image src={SLIDES[wrap(slot)].src} alt="" fill sizes="320px" draggable={false} />
      </motion.div>
    );
  });
}

function Notification({ still, onArrive }: { still: boolean; onArrive: () => void }) {
  React.useEffect(() => {
    if (!still) onArrive();
  }, [still, onArrive]);

  return (
    <motion.div
      className={styles.notification}
      style={{ transformOrigin: '50% 0%' }}
      initial={still ? false : { opacity: 0, y: '-130%', scale: 0.5, rotate: -5 }}
      animate={{ opacity: 1, y: '0%', scale: 1, rotate: 0 }}
      exit={still ? undefined : { opacity: 0, y: '-70%', scale: 0.8, transition: { duration: 0.28, ease: [0.4, 0, 1, 1] } }}
      transition={{ type: 'spring', stiffness: 380, damping: 17, mass: 0.9, opacity: { duration: 0.15 } }}
    >
      <motion.div
        className={styles.notificationIcon}
        initial={still ? false : { scale: 0, rotate: -35 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 460, damping: 13, delay: 0.2 }}
      >
        <Image src={`${ASSETS}/oneprep-app-icon.webp`} alt="" fill sizes="64px" />
      </motion.div>
      <motion.div
        className="min-w-0 flex-1"
        initial={still ? false : { opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className={styles.notificationHeader}>
          <strong>OnePrep</strong>
          <span>now</span>
        </div>
        <p className={styles.notificationBody}>
          Time for today’s practice! 5 quick questions keep your streak alive
        </p>
      </motion.div>
    </motion.div>
  );
}

/** One phone for both moments: the onboarding tour, then the reminder prompt. */
function Phone({ moment, still }: { moment: number; still: boolean }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [slide, setSlide] = React.useState(0);
  const [ping, setPing] = React.useState(0);
  const [held, setHeld] = React.useState(false);
  const running = inView && !held && !still;
  const reminding = moment === 1;
  const [phoneRef, animate] = useAnimate<HTMLDivElement>();

  const buzz = React.useCallback(() => {
    if (!phoneRef.current) return;
    animate(phoneRef.current, { x: [0, -4, 4, -4, 4, -3, 3, -1, 0] }, { duration: 0.5, delay: 0.15, ease: 'linear' });
  }, [animate, phoneRef]);

  React.useEffect(() => {
    if (!running || reminding) return;
    const timer = window.setTimeout(() => setSlide((value) => value + 1), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [running, reminding, slide]);

  React.useEffect(() => {
    if (!running || !reminding) return;
    const timer = window.setTimeout(() => setPing((value) => value + 1), NOTIFICATION_MS);
    return () => window.clearTimeout(timer);
  }, [running, reminding, ping]);

  /** The old screen goes first, then the new one comes in. */
  const fade = (entering: boolean) => (still ? STILL : { duration: 0.3, delay: entering ? 0.25 : 0 });

  return (
    <div
      ref={ref}
      role="img"
      aria-label={
        reminding
          ? 'OnePrep reminder prompt with a preview notification, a button to turn on reminders and a skip option'
          : 'OnePrep onboarding carousel: practice questions, study planner, walkthroughs, analytics and AI tutor, with sign up always visible'
      }
      className="flex h-full w-full items-center justify-center"
      onPointerEnter={(event) => event.pointerType !== 'touch' && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
    >
      <div className="relative aspect-[879/1832] h-[88%]">
        {/* The phone buzzes as each notification lands. */}
        <div ref={phoneRef} className="absolute inset-0">
          <div className={phoneStyles.screen}>
            <motion.div
              className="absolute inset-0"
              initial={false}
              animate={{ opacity: reminding ? 0 : 1 }}
              transition={fade(!reminding)}
            >
              <div className={phoneStyles.slideViewport}>
                <div className={phoneStyles.dynamicIslandSafeArea} />
                <SlideTrack step={slide} still={still} className={phoneStyles.figmaSlide} />
              </div>
              <div className={phoneStyles.carouselChrome}>
                <div
                  className={phoneStyles.dotTrack}
                  style={{ '--active-dot-offset': `${wrap(slide) * 5.09}cqw` } as React.CSSProperties}
                >
                  {SLIDES.map((item) => (
                    <span key={item.key} className={phoneStyles.dot} />
                  ))}
                  <span className={phoneStyles.activeDot} />
                </div>
              </div>
              <FixedOnboardingFooter />
            </motion.div>
            <motion.div
              className="absolute inset-0"
              initial={false}
              animate={{ opacity: reminding ? 1 : 0 }}
              transition={fade(reminding)}
            >
              <Image src={`${ASSETS}/oneprep-reminders-blank.webp`} alt="" fill sizes="320px" className="object-fill" />
            </motion.div>
            {/* Inside the screen, so the notification is clipped like anything else on the phone. */}
            <div className={styles.notificationLayer}>
              <AnimatePresence mode="wait">
                {reminding ? (
                  <DelayedNotification key={ping} still={still} delayed={ping === 0} onArrive={buzz} />
                ) : null}
              </AnimatePresence>
            </div>
          </div>
          <Image
            src="/images/optimized/Other/iphone_case.webp"
            alt=""
            fill
            sizes="330px"
            className={phoneStyles.phoneFrame}
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}

/** The first notification waits for the reminder screen to finish sliding in. */
function DelayedNotification({
  still,
  delayed,
  onArrive,
}: {
  still: boolean;
  delayed: boolean;
  onArrive: () => void;
}) {
  const [shown, setShown] = React.useState(!delayed || still);
  React.useEffect(() => {
    if (shown) return;
    const timer = window.setTimeout(() => setShown(true), 650);
    return () => window.clearTimeout(timer);
  }, [shown]);

  return shown ? <Notification still={still} onArrive={onArrive} /> : null;
}

/**
 * The first two touchpoints told by one phone. Text and phone stay put while the page scrolls, and both fade
 * from the onboarding tour to the reminder prompt halfway through the section.
 */
export function OnePrepTouchpoints() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const pinnedRef = React.useRef<HTMLDivElement>(null);
  const [moment, setMoment] = React.useState(0);
  const still = Boolean(useReducedMotion());

  React.useEffect(() => {
    const update = () => {
      const section = sectionRef.current;
      const pinned = pinnedRef.current;
      if (!section || !pinned) return;
      // How far the page has scrolled while the pair has been stuck in place.
      const travelled = parseFloat(getComputedStyle(pinned).top) - section.getBoundingClientRect().top;
      setMoment(travelled > (section.offsetHeight - pinned.offsetHeight) / 2 ? 1 : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <section ref={sectionRef} aria-label="Launch screen and reminders">
      <div ref={pinnedRef} className="sticky top-14 flex flex-col gap-md md:top-20 md:grid md:grid-cols-[5fr_7fr] md:gap-x-16">
        <div
          className="h-[52svh] overflow-hidden rounded-[8px] md:col-start-2 md:row-start-1 md:h-[min(calc(100svh-7rem),720px)]"
          style={{ backgroundColor: 'var(--color-highlight-general-learning)' }}
        >
          <Phone moment={moment} still={still} />
        </div>
        {/* Both texts share one cell, so one replaces the other where it stands. */}
        <div className="grid content-start md:col-start-1 md:row-start-1">
          {STEPS.map((step, index) => (
            <div
              key={step.title}
              className={cn(
                'col-start-1 row-start-1 flex flex-col gap-2xs transition-opacity duration-medium motion-reduce:transition-none',
                moment === index ? 'opacity-100 delay-200' : 'pointer-events-none opacity-0',
              )}
            >
              <h3 className="type-subtitle m-0 text-text">{step.title}</h3>
              <p className="type-paragraph m-0 text-text">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
      {/* Scroll distance over which the pair stays put: the first half shows one step, the second half the other. */}
      <div aria-hidden className="h-[90svh]" />
    </section>
  );
}
