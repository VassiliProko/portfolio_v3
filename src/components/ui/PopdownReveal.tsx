'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { cn } from '@/src/utils/cn';

/** Matches WorkShowcaseSection card entrance motion */
export const POPDOWN_REVEAL_DURATION_MS = 600;
export const POPDOWN_REVEAL_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';
export const POPDOWN_REVEAL_STAGGER_MS = 100;

const DEFAULT_SCROLL_REVEAL_OPTIONS: IntersectionObserverInit = {
  threshold: 0.12,
  // Reaches far above the screen, so whatever is already behind you shows (after a refresh partway down, or a jump
  // to a section). Only what you scroll down to fades in.
  rootMargin: '100000px 0px -5% 0px',
};

/** On for a group that was already above the screen: its children show at once, without fading in. */
const InstantRevealContext = React.createContext(false);

type PopdownRevealProps = {
  children: React.ReactNode;
  reveal?: boolean;
  delayMs?: number;
  className?: string;
  as?: React.ElementType;
};

export function getPopdownRevealProps(
  reveal: boolean,
  delayMs: number,
  prefersReducedMotion: boolean | null,
) {
  const revealClass = reveal
    ? 'opacity-100 translate-y-0 blur-0'
    : 'opacity-0 -translate-y-3 blur-[2px]';

  return {
    className: cn(
      revealClass,
      'motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:blur-0 motion-reduce:transition-none',
    ),
    style: {
      transitionProperty: 'opacity, transform, filter',
      transitionDuration: prefersReducedMotion ? '0ms' : `${POPDOWN_REVEAL_DURATION_MS}ms`,
      transitionTimingFunction: POPDOWN_REVEAL_EASING,
      transitionDelay: prefersReducedMotion || !reveal ? '0ms' : `${delayMs}ms`,
      willChange: 'transform, opacity, filter',
    } satisfies React.CSSProperties,
  };
}

/** Reveals when the element scrolls up into the viewport (showcase-style pop-in), or is already above it. */
export function useScrollPopdownReveal(options: IntersectionObserverInit = DEFAULT_SCROLL_REVEAL_OPTIONS) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [revealed, setRevealed] = useState(Boolean(prefersReducedMotion));
  const [instant, setInstant] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setRevealed(true);
      return;
    }

    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setInstant(entry.boundingClientRect.bottom <= 0);
        setRevealed(true);
        observer.disconnect();
      }
    }, options);

    observer.observe(element);

    return () => observer.disconnect();
  }, [prefersReducedMotion, options.root, options.rootMargin, options.threshold]);

  return { ref, revealed, instant };
}

export function useMountPopdownReveal() {
  const prefersReducedMotion = useReducedMotion();
  const [revealed, setRevealed] = useState(prefersReducedMotion ?? false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setRevealed(true);
      return;
    }

    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setRevealed(true));
    });

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [prefersReducedMotion]);

  return revealed;
}

export const PopdownReveal: React.FC<PopdownRevealProps> = ({
  children,
  reveal = true,
  delayMs = 0,
  className,
  as: Component = 'div',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const instant = React.useContext(InstantRevealContext);
  const revealProps = getPopdownRevealProps(reveal, delayMs, prefersReducedMotion || instant);

  return (
    <Component
      className={cn(revealProps.className, className)}
      style={revealProps.style}
    >
      {children}
    </Component>
  );
};

type ScrollPopdownRevealProps = Omit<PopdownRevealProps, 'reveal'>;

/** Self-contained scroll-triggered showcase pop-in. */
export const ScrollPopdownReveal: React.FC<ScrollPopdownRevealProps> = ({
  children,
  delayMs = 0,
  className,
}) => {
  const { ref, revealed, instant } = useScrollPopdownReveal();
  const prefersReducedMotion = useReducedMotion();
  const revealProps = getPopdownRevealProps(revealed, delayMs, prefersReducedMotion || instant);

  return (
    <div
      ref={ref}
      className={cn(revealProps.className, className)}
      style={revealProps.style}
    >
      {children}
    </div>
  );
};

type ScrollRevealGroupProps = {
  children: (revealed: boolean) => React.ReactNode;
  className?: string;
};

/** Observes scroll once; children stagger via PopdownReveal + delayMs. */
export const ScrollRevealGroup: React.FC<ScrollRevealGroupProps> = ({ children, className }) => {
  const { ref, revealed, instant } = useScrollPopdownReveal();

  return (
    <div ref={ref} className={className}>
      <InstantRevealContext.Provider value={instant}>{children(revealed)}</InstantRevealContext.Provider>
    </div>
  );
};
