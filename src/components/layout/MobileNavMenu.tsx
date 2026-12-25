'use client';

import React from 'react';
import Link from 'next/link';
import { List, X } from '@phosphor-icons/react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ThemeToggle } from '@/src/components/ui/ThemeToggle';
import { cn } from '@/src/utils/cn';
import {
  HOME_NAV_MOBILE_MENU_ENTER_S,
  HOME_NAV_RIGHT_ENTER_EASE,
} from '@/src/components/ui/homeNavbarMotion';

type MobileNavMenuToggleProps = {
  isOpen: boolean;
  onToggle: () => void;
  buttonRef?: React.Ref<HTMLButtonElement>;
  className?: string;
};

export const MobileNavMenuToggle: React.FC<MobileNavMenuToggleProps> = ({
  isOpen,
  onToggle,
  buttonRef,
  className,
}) => {
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-controls="mobile-nav-menu"
      aria-label={isOpen ? 'Close menu' : 'Open menu'}
      className={cn(
        'flex size-9 shrink-0 items-center justify-center text-text',
        'transition-colors duration-micro ease-snap',
        'focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-outline',
        className,
      )}
    >
      {isOpen ? (
        <X size={20} aria-hidden />
      ) : (
        <List size={20} aria-hidden />
      )}
    </button>
  );
};

/** Full-width menu row. Height is capped so the three rows never fill a short screen. */
const MENU_ROW_CLASS = cn(
  'type-navigation flex h-[min(4rem,20svh)] w-full items-center justify-start py-0 !text-[1.375rem] leading-none',
  'transition-colors duration-medium ease-move motion-reduce:transition-none',
  'focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-outline',
);
/** Everything but the current page is muted. */
const MENU_ROW_IDLE_CLASS = 'text-text-muted hover:text-text-subtle';

type MobileNavMenuPanelProps = {
  isOpen: boolean;
  onClose: () => void;
  isPlayPage: boolean;
  isAboutPage: boolean;
  panelRef?: React.Ref<HTMLDivElement>;
};

export const MobileNavMenuPanel: React.FC<MobileNavMenuPanelProps> = ({
  isOpen,
  onClose,
  isPlayPage,
  isAboutPage,
  panelRef,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const transition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: HOME_NAV_MOBILE_MENU_ENTER_S, ease: HOME_NAV_RIGHT_ENTER_EASE };

  return (
    <AnimatePresence initial={false}>
      {isOpen ? (
        <motion.div
          ref={panelRef}
          id="mobile-nav-menu"
          key="mobile-nav-menu"
          initial={{ y: '-100%' }}
          animate={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={transition}
          className={cn(
            'pointer-events-auto absolute top-full z-0 min-[787px]:hidden',
            'left-[calc(-1*var(--page-margin))] w-[calc(100%+2*var(--page-margin))]',
            'border-b border-border-divider bg-background',
            'px-[var(--page-margin)] pb-[var(--page-margin)] pt-2xs',
          )}
        >
          <div className="flex w-full flex-col">
            <Link
              href="/play"
              aria-current={isPlayPage ? 'page' : undefined}
              onClick={onClose}
              className={cn(MENU_ROW_CLASS, isPlayPage ? 'text-text' : MENU_ROW_IDLE_CLASS)}
            >
              Play
            </Link>
            <Link
              href="/about"
              prefetch={false}
              aria-current={isAboutPage ? 'page' : undefined}
              onClick={onClose}
              className={cn(MENU_ROW_CLASS, isAboutPage ? 'text-text' : MENU_ROW_IDLE_CLASS)}
            >
              About
            </Link>
            <ThemeToggle iconSize={26} className={cn(MENU_ROW_CLASS, MENU_ROW_IDLE_CLASS, 'hover:opacity-100')} />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
