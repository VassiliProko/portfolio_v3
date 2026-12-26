'use client';

import React from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { PauseButton } from '@/src/components/ui/PauseButton';
import { cn } from '@/src/utils/cn';

const ADVANCE_MS = 4000;

export type FadeSlide = { label: string; content: React.ReactNode };

/** Slides that fade into each other in place, on their own while on screen. Dots and a pause button to take over. */
export function FadeCarousel({ label, pauseLabel, slides, className, dotClassName = 'bg-white', children }: {
  label: string;
  /** What the pause button pauses, such as "icon slides". */
  pauseLabel: string;
  slides: FadeSlide[];
  className?: string;
  dotClassName?: string;
  /** A background that stays put behind the slides. */
  children?: React.ReactNode;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [paused, setPaused] = React.useState(false);
  const [current, setCurrent] = React.useState(0);
  const running = inView && !paused && !prefersReducedMotion;

  React.useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setCurrent((value) => (value + 1) % slides.length), ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [running, current, slides.length]);

  return (
    <div
      ref={ref}
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      className={cn(
        'group relative w-full select-none overflow-hidden rounded-[8px] [container-type:inline-size]',
        className,
      )}
    >
      {children}
      {slides.map((slide, index) => (
        <div
          key={slide.label}
          role="img"
          aria-label={slide.label}
          aria-hidden={index !== current}
          className={cn(
            'pointer-events-none absolute inset-0 flex items-center justify-center',
            'transition-opacity duration-700 ease-in-out motion-reduce:transition-none',
            index !== current && 'opacity-0',
          )}
        >
          {slide.content}
        </div>
      ))}
      <div className="absolute inset-x-0 bottom-1 z-10 flex justify-center md:bottom-2">
        {slides.map((slide, index) => (
          <button
            key={slide.label}
            type="button"
            aria-label={`Show slide ${index + 1} of ${slides.length}`}
            aria-current={index === current}
            onClick={() => setCurrent(index)}
            className="flex h-8 items-center rounded-[8px] px-1 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus-outline"
          >
            <span
              className={cn(
                'h-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none',
                dotClassName,
                index === current ? 'w-5' : 'w-1.5 opacity-60',
              )}
            />
          </button>
        ))}
      </div>
      <PauseButton paused={paused} onToggle={() => setPaused((value) => !value)} label={pauseLabel} />
    </div>
  );
}
