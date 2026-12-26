'use client';

import React from 'react';
import { PopdownReveal } from '@/src/components/ui/PopdownReveal';
import { cn } from '@/src/utils/cn';

/** Shared intro box for Home, Playground and About — keep their top text aligned. */
export const PAGE_INTRO_CLASS = 'relative flex w-full max-w-[516px] flex-col items-start gap-6 py-6';
export const PAGE_INTRO_LABEL_CLASS = 'type-label text-text-subtle';
export const PAGE_INTRO_TEXT_CLASS = 'type-paragraph relative max-w-full cursor-text text-left text-text';

type PageIntroProps = {
  label?: string;
  reveal?: boolean;
  className?: string;
  children: React.ReactNode;
};

/** Optional label on top, text underneath (same 12px gap as the home intro). */
export const PageIntro: React.FC<PageIntroProps> = ({ label, reveal = true, className, children }) => (
  <PopdownReveal as="header" reveal={reveal} className={cn(PAGE_INTRO_CLASS, className)}>
    <div className="flex w-full flex-col gap-3">
      {label ? <p className={PAGE_INTRO_LABEL_CLASS}>{label}</p> : null}
      {children}
    </div>
  </PopdownReveal>
);
