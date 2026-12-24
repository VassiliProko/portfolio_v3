'use client';

import React from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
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
    label: '1. First open',
    title: 'Show the product before asking for a sign up',
    body: 'Each of the five screens showed one feature in use. Sign up stayed in the same place on all of them, so nobody had to swipe to the end.',
  },
  {
    label: '2. Asking for reminders',
    title: 'Preview the notification, then ask',
    body: 'The prompt showed what a reminder would look like and gave a reason for it, so students knew what they were saying yes to.',
  },
];

const wrap = (slot: number) => ((slot % SLIDES.length) + SLIDES.length) % SLIDES.length;

/** Slides travelling left. Drawn twice in step: once inside the phone's screen, once faded behind the phone. */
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

function Notification({ still }: { still: boolean }) {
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

  const transition = still ? STILL : SWEEP;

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
        <motion.div
          className={styles.overflowScreen}
          initial={false}
          animate={{ opacity: reminding ? 0 : 0.5, x: reminding ? '-60%' : '0%' }}
          transition={transition}
        >
          <SlideTrack step={slide} still={still} className={styles.peekSlide} />
        </motion.div>

        {/* The phone buzzes as each notification lands. */}
        <motion.div
          key={reminding ? `ping-${ping}` : 'tour'}
          className="absolute inset-0"
          initial={false}
          animate={reminding && !still ? { x: [0, -3, 3, -2, 2, 0], rotate: [0, -0.7, 0.7, -0.4, 0.4, 0] } : { x: 0, rotate: 0 }}
          transition={{ duration: 0.4, delay: reminding ? 0.75 : 0 }}
        >
          <div className={phoneStyles.screen}>
            <motion.div
              className="absolute inset-0"
              initial={false}
              animate={{ x: reminding ? '-100%' : '0%' }}
              transition={transition}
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
              animate={{ x: reminding ? '0%' : '100%' }}
              transition={transition}
            >
              <Image src={`${ASSETS}/oneprep-reminders-blank.webp`} alt="" fill sizes="320px" className="object-fill" />
            </motion.div>
          </div>
          <Image
            src="/images/optimized/Other/iphone_case.webp"
            alt=""
            fill
            sizes="330px"
            className={phoneStyles.phoneFrame}
            draggable={false}
          />
        </motion.div>

        <div className={cn(styles.overflowScreen, 'z-10')}>
          <AnimatePresence mode="wait">
            {reminding ? <DelayedNotification key={ping} still={still} delayed={ping === 0} /> : null}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/** The first notification waits for the reminder screen to finish sliding in. */
function DelayedNotification({ still, delayed }: { still: boolean; delayed: boolean }) {
  const [shown, setShown] = React.useState(!delayed || still);
  React.useEffect(() => {
    if (shown) return;
    const timer = window.setTimeout(() => setShown(true), 650);
    return () => window.clearTimeout(timer);
  }, [shown]);

  return shown ? <Notification still={still} /> : null;
}

/**
 * The first two touchpoints told by one phone. It stays put while the text scrolls past, and switches from
 * the onboarding tour to the reminder prompt when the second text reaches the reading line.
 */
export function OnePrepTouchpoints() {
  const secondRef = React.useRef<HTMLDivElement>(null);
  const [moment, setMoment] = React.useState(0);
  const still = Boolean(useReducedMotion());

  React.useEffect(() => {
    const update = () => {
      const top = secondRef.current?.getBoundingClientRect().top;
      if (top === undefined) return;
      // On narrow screens the phone fills the upper part, so the text is read lower down.
      const line = window.innerWidth < 768 ? 0.85 : 0.6;
      setMoment(top < window.innerHeight * line ? 1 : 0);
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
    <section aria-label="First open and reminders" className="md:grid md:grid-cols-[5fr_7fr] md:gap-x-16">
      <div className="sticky top-14 z-10 bg-background pb-sm pt-2 md:top-20 md:z-0 md:col-start-2 md:row-start-1 md:self-start md:p-0">
        <div
          className="h-[56svh] overflow-hidden rounded-[8px] md:h-[min(calc(100svh-7rem),720px)]"
          style={{ backgroundColor: 'var(--color-highlight-general-learning)' }}
        >
          <Phone moment={moment} still={still} />
        </div>
      </div>
      <div className="md:col-start-1 md:row-start-1">
        {STEPS.map((step, index) => (
          <div
            key={step.label}
            ref={index === 1 ? secondRef : undefined}
            className="flex min-h-[44svh] flex-col gap-2xs pt-md md:h-[min(calc(100svh-7rem),720px)] md:min-h-0 md:justify-center md:pt-0"
          >
            <div
              className={cn(
                'flex flex-col gap-2xs transition-opacity duration-large motion-reduce:transition-none',
                moment !== index && 'md:opacity-30',
              )}
            >
              <span className="type-label text-text-subtle">{step.label}</span>
              <h3 className="type-subtitle m-0 text-balance text-text">{step.title}</h3>
              <p className="type-paragraph m-0 text-text">{step.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
