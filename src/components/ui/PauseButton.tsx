'use client';

import { Pause, Play } from '@phosphor-icons/react';
import { useReducedMotion } from 'motion/react';
import { cn } from '@/src/utils/cn';

/** The button's look, without its position or when it shows. White in both themes: the button is dark in both. */
export const PAUSE_BUTTON_CLASS = cn(
  'flex size-8 items-center justify-center rounded-[8px] bg-surface-dark-1 text-white',
  'transition-opacity duration-300 ease-out motion-reduce:transition-none',
  'focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-outline',
);
export const PAUSE_ICON_SIZE = 16;

type PauseButtonProps = {
  paused: boolean;
  onToggle: () => void;
  /** What it pauses, such as "showcase". */
  label: string;
};

/**
 * Pause and play in the bottom left corner of an animation. Shows while its `group` parent is hovered, or on
 * keyboard focus. Not there for reduced motion, as nothing is playing.
 */
export function PauseButton({ paused, onToggle, label }: PauseButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return null;

  const Icon = paused ? Play : Pause;
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`${paused ? 'Play' : 'Pause'} ${label}`}
      className={cn(
        PAUSE_BUTTON_CLASS,
        'absolute bottom-3 left-3 z-20 opacity-0 md:bottom-4 md:left-4',
        // Half strength over the animation, full on the button itself.
        'group-hover:opacity-50 hover:!opacity-100 focus-visible:!opacity-100',
      )}
    >
      <Icon size={PAUSE_ICON_SIZE} weight="fill" aria-hidden />
    </button>
  );
}
