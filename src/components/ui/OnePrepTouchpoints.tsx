'use client';

import React from 'react';
import Image from 'next/image';
import { CaretLeft, CaretRight } from '@phosphor-icons/react/dist/ssr';
import { AnimatePresence, motion, useInView, useReducedMotion, type PanInfo } from 'motion/react';
import { CaseStudyText } from '@/src/components/ui/CaseStudyText';
import { FixedOnboardingFooter, SLIDES } from '@/src/components/ui/OnePrepOnboardingPreview';
import phoneStyles from '@/src/components/ui/OnePrepOnboardingPreview.module.css';
import { cn } from '@/src/utils/cn';
import { sectionIdFromLabel } from '@/src/utils/section-id';
import styles from './OnePrepTouchpoints.module.css';

const ASSETS = '/images/optimized/generallearning';

const SLIDE_MS = 2600;

/** How long a notification stays before it leaves and pops in again, and how long it stays away. */
const NOTIFICATION_MS = 4800;
const NOTIFICATION_GAP_MS = 900;
const STILL = { duration: 0 };
const FADE = { duration: 0.6, ease: 'easeInOut' as const };
/** A drag turns the slide once it travels this far, or is flicked this fast. */
const SWIPE_PX = 30;
const SWIPE_VELOCITY = 300;

const wrap = (slot: number) => ((slot % SLIDES.length) + SLIDES.length) % SLIDES.length;

/** Slides stacked on the phone's screen, fading from one to the next. */
function SlideStack({ active, still, className }: { active: number; still: boolean; className: string }) {
  return SLIDES.map((item, index) => (
    <motion.div
      key={item.key}
      className={className}
      initial={false}
      animate={{ opacity: index === active ? 1 : 0 }}
      transition={still ? STILL : FADE}
    >
      <Image src={item.src} alt="" fill sizes="320px" draggable={false} />
    </motion.div>
  ));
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
        <p className={styles.notificationBody}>Time for today’s practice! 5 quick questions keep your streak alive</p>
      </motion.div>
    </motion.div>
  );
}

/**
 * The older notifications in the reminder screen art, as [top] in art pixels. They're cut from the art itself,
 * so they match it exactly.
 */
const OLDER_NOTIFICATIONS = [530, 710];

/** Already on screen: they sit a place higher, and slide down to make room when a new one arrives. */
function OlderNotifications({ pushed, still }: { pushed: boolean; still: boolean }) {
  return OLDER_NOTIFICATIONS.map((top, index) => (
    <motion.div
      key={top}
      className={styles.olderNotification}
      style={{
        top: `${(top / 1704) * 100}%`,
        backgroundImage: `url('${ASSETS}/oneprep-reminders-blank.webp')`,
        backgroundPosition: `50% ${(top / (1704 - 156)) * 100}%`,
      }}
      initial={false}
      // One place is 180 of the art's pixels, against a card 156 tall.
      animate={{ y: pushed ? '0%' : '-115.4%' }}
      transition={still ? STILL : { type: 'spring', stiffness: 260, damping: 26, delay: index * 0.06 }}
    />
  ));
}

/** A glass button beside the phone, so it's clear the slides can be turned. */
function SlideArrow({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        styles.glass,
        'flex size-12 flex-none -translate-y-8 cursor-pointer items-center justify-center rounded-full p-0 text-white hover:scale-[1.18] focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-white',
      )}
    >
      {children}
    </button>
  );
}

/** A phone showing either the onboarding tour or the reminder prompt. */
function Phone({ reminding, still }: { reminding: boolean; still: boolean }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [slide, setSlide] = React.useState(0);
  const [arrived, setArrived] = React.useState(false);
  const [held, setHeld] = React.useState(false);
  const [dragging, setDragging] = React.useState(false);
  const running = inView && !held && !dragging && !still;

  React.useEffect(() => {
    if (!running || reminding) return;
    const timer = window.setTimeout(() => setSlide((value) => value + 1), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [running, reminding, slide]);

  React.useEffect(() => {
    // Only while on screen, so the first arrival is seen. Hovering keeps the current one up.
    if (!reminding || still || !inView || (arrived && held)) return;
    const timer = window.setTimeout(() => setArrived(!arrived), arrived ? NOTIFICATION_MS : NOTIFICATION_GAP_MS);
    return () => window.clearTimeout(timer);
  }, [reminding, still, inView, held, arrived]);

  const shown = arrived || still;

  const release = (_: PointerEvent, { offset, velocity }: PanInfo) => {
    setDragging(false);
    if (offset.x <= -SWIPE_PX || velocity.x <= -SWIPE_VELOCITY) setSlide((value) => value + 1);
    else if (offset.x >= SWIPE_PX || velocity.x >= SWIPE_VELOCITY) setSlide((value) => value - 1);
  };

  return (
    <div
      ref={ref}
      className="flex h-full w-full items-center justify-center gap-2xs md:gap-md"
      onPointerEnter={(event) => event.pointerType !== 'touch' && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
    >
      {!reminding && (
        <SlideArrow label="Previous screen" onClick={() => setSlide((value) => value - 1)}>
          <CaretLeft size={24} weight="bold" aria-hidden />
        </SlideArrow>
      )}
      <motion.div
        role="img"
        aria-label={
          reminding
            ? 'OnePrep reminder prompt with a preview notification, a button to turn on reminders and a skip option'
            : 'OnePrep onboarding carousel: practice questions, study planner, walkthroughs, analytics and AI tutor, with sign up always visible'
        }
        className={cn(
          'relative aspect-[879/1832] h-[88%] select-none',
          !reminding && (dragging ? 'cursor-grabbing' : 'cursor-grab'),
        )}
        // Sideways drags change the slide; up and down still scrolls the page.
        style={{ touchAction: 'pan-y' }}
        onPanStart={reminding ? undefined : () => setDragging(true)}
        onPanEnd={reminding ? undefined : release}
      >
        <div className={phoneStyles.screen}>
          {reminding ? (
            <>
              <Image src={`${ASSETS}/oneprep-reminders-blank.webp`} alt="" fill sizes="320px" className="object-fill" draggable={false} />
              {/* Inside the screen, so the notification is clipped like anything else on the phone. */}
              <div className={styles.notificationLayer}>
                {/* Hides the art's own older notifications, which are redrawn below so they can move. */}
                <div className={styles.olderCover} />
                <OlderNotifications pushed={shown} still={still} />
                {/* Last, so it sits above the older ones as they move. */}
                <AnimatePresence>{shown ? <Notification still={still} /> : null}</AnimatePresence>
              </div>
            </>
          ) : (
            <>
              <div className={phoneStyles.slideViewport}>
                <div className={phoneStyles.dynamicIslandSafeArea} />
                <SlideStack active={wrap(slide)} still={still} className={phoneStyles.figmaSlide} />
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
            </>
          )}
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
      {!reminding && (
        <SlideArrow label="Next screen" onClick={() => setSlide((value) => value + 1)}>
          <CaretRight size={24} weight="bold" aria-hidden />
        </SlideArrow>
      )}
    </div>
  );
}

const MOMENTS = [
  {
    title: 'Launch screen',
    body: 'A new student opens the app knowing nothing about it, and a sign-up wall asks for commitment before it gives any reason to make it. I rebuilt the first launch to show the product working: one feature per screen, each in a real walkthrough, with sign up one tap away on all five. Students see what they’d get before they’re asked to join.',
  },
  {
    title: 'Reminders',
    body: 'Once a student signs up, the next risk is that they forget to come back. A cold “Allow notifications?” gives them no reason to say yes, and it’s easy to dismiss. I added a step before the system prompt that previews a real reminder and explains why it helps, so students know what they’re agreeing to.',
  },
];

/** The first two moments that bring a student back. */
export function OnePrepTouchpoints() {
  const still = Boolean(useReducedMotion());

  return (
    <div className="flex flex-col gap-2xl md:gap-3xl">
      {MOMENTS.map((moment, index) => (
        <section key={moment.title} aria-label={moment.title} className="flex flex-col gap-md">
          <div className="flex flex-col gap-2xs">
            <h3 id={sectionIdFromLabel(moment.title)} className="type-subheading m-0 scroll-mt-20 text-text">
              {moment.title}
            </h3>
            <CaseStudyText>
              <p>{moment.body}</p>
            </CaseStudyText>
          </div>
          {/* As wide as the art from tablet up, so both islands frame the phone. */}
          <div
            className={cn(styles.islands, 'h-[52svh] rounded-[8px] md:aspect-video md:h-auto')}
            style={{ backgroundColor: 'var(--color-highlight-general-learning)' }}
          >
            <Phone reminding={index === 1} still={still} />
          </div>
        </section>
      ))}
    </div>
  );
}
