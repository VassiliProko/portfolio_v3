'use client';

import React from 'react';
import { motion, useInView, useReducedMotion, type TargetAndTransition } from 'motion/react';
import { SmoothAnchor } from '@/src/components/ui/SmoothAnchor';

const DOTS = 24;

type DotState = 'empty' | 'here' | 'drops' | 'fades' | 'shrinks';

/** Each problem loses its students its own way, and leaves its own mark behind. */
const DOT: Record<DotState, TargetAndTransition> = {
  empty: { opacity: 0, scale: 0.4, y: 0 },
  here: { opacity: 1, scale: 1, y: 0 },
  // Gone at once: only the empty seat is left.
  drops: { opacity: 0, scale: 1, y: 22 },
  // Slips from memory: a faint trace stays in the seat.
  fades: { opacity: 0.25, scale: 1, y: 0 },
  // Practices less each time: every comeback is smaller than the last.
  shrinks: { opacity: 1, scale: [1, 0.55, 0.8, 0.4, 0.6, 0.35], y: 0 },
};

const LEAVE_S = { drops: 0.48, fades: 0.88, shrinks: 1.28 };
/** The gap between one student leaving and the next. */
const STAGGER_S = 0.056;

/** Where students slip away, and the part of the work that answers it. */
const LEAKS: {
  problem: string;
  answer: string;
  href: `#${string}`;
  exit: keyof typeof LEAVE_S;
  leavers: number[];
}[] = [
  { problem: 'Leaves at the sign-up wall', answer: 'Launch screen', href: '#launch-screen', exit: 'drops', leavers: [17, 3, 22, 9, 12, 0] },
  { problem: 'Forgets to come back', answer: 'Reminders', href: '#reminders', exit: 'fades', leavers: [20, 6, 14, 23, 1, 11] },
  { problem: 'Loses the habit', answer: 'Weekly email', href: '#weekly-email', exit: 'shrinks', leavers: [8, 19, 4, 15, 21] },
];

/** Step 0 is everyone. Each step after it, one column loses students, and the columns after it lose them too. */
const LAST_STEP = LEAKS.length;
const FULL_MS = 1120;
const LEAVE_MS = 1680;
const HOLD_MS = 4000;

function stepDuration(step: number) {
  if (step === 0) return FULL_MS;
  return step === LAST_STEP ? HOLD_MS : LEAVE_MS;
}

/** The retention problem as a group of students that thins out. A sketch of the idea, not data. */
export function RetentionLeak() {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const still = Boolean(useReducedMotion());
  const [step, setStep] = React.useState(0);
  const now = still ? LAST_STEP : step;

  React.useEffect(() => {
    if (still || !inView) return;
    const timer = window.setTimeout(
      () => setStep((value) => (value >= LAST_STEP ? 0 : value + 1)),
      stepDuration(step),
    );
    return () => window.clearTimeout(timer);
  }, [still, inView, step]);

  return (
    <div ref={ref} className="grid grid-cols-1 gap-lg rounded-[8px] bg-surface-1 p-md md:grid-cols-3 md:p-xl">
      {LEAKS.map((leak, column) => {
        return (
          <div key={leak.answer} className="flex flex-col items-center gap-md text-center">
            <div aria-hidden className="grid grid-cols-6 gap-2.5">
              {Array.from({ length: DOTS }, (_, dot) => {
                // The column that loses this student, if any. Later columns just show the seat empty.
                const lostAt = LEAKS.findIndex(({ leavers }) => leavers.includes(dot));
                const gone = lostAt >= 0 && lostAt <= column && now > lostAt;
                const leavesHere = gone && lostAt === column;
                const order = gone ? LEAKS[lostAt].leavers.indexOf(dot) : 0;
                const state: DotState = !gone ? 'here' : leavesHere ? leak.exit : 'empty';
                return (
                  // The ring is the seat a student leaves empty.
                  <span key={dot} className="relative size-4 rounded-full border border-border-base">
                    <motion.span
                      className="absolute -inset-px rounded-full bg-[#2fcfd6]"
                      initial={false}
                      animate={DOT[state]}
                      transition={
                        still
                          ? { duration: 0 }
                          : leavesHere
                            ? {
                                duration: LEAVE_S[leak.exit],
                                delay: order * STAGGER_S,
                                ease: leak.exit === 'drops' ? 'easeIn' : 'easeInOut',
                              }
                            : { duration: 0.28, delay: order * STAGGER_S, ease: 'easeOut' }
                      }
                    />
                  </span>
                );
              })}
            </div>
            <div className="flex flex-col items-center gap-sm">
              <p className="type-paragraph m-0 text-text">{leak.problem}</p>
              <SmoothAnchor
                href={leak.href}
                className="rounded-[6px] bg-surface-2 px-2 py-0.5 text-sm font-medium leading-tight text-text-muted transition-colors duration-medium hover:text-text focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus-outline"
              >
                {leak.answer}
              </SmoothAnchor>
            </div>
          </div>
        );
      })}
    </div>
  );
}
