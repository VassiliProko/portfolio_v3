'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GameController, Smiley, Star } from '@phosphor-icons/react';
import { cn } from '@/src/utils/cn';
import styles from './Segments.module.css';

const TABS = [
  { label: 'work', href: '/', Icon: Star },
  { label: 'play', href: '/play', Icon: GameController },
  { label: 'about', href: '/about', Icon: Smiley },
] as const;

/** Pages that share the bio and tabs at the top. */
export function isTabPage(pathname: string) {
  return TABS.some((tab) => tab.href === pathname);
}

/** A bar of equal gray segments. The current page's segment is a stronger gray. */
export function PillNav() {
  const pathname = usePathname();

  return (
    // Not a <nav>: globals.css styles that element as the full-width header bar.
    <div role="navigation" aria-label="Pages" className="w-full">
      <ul className="m-0 grid list-none grid-cols-3 gap-0.5 p-0">
        {TABS.map((tab) => (
          <li key={tab.href} className="group/tab">
            <Link
              href={tab.href}
              // The bio stays put, so the page shouldn't jump under it.
              scroll={false}
              aria-current={tab.href === pathname ? 'page' : undefined}
              className={cn(
                styles.segment,
                'type-label flex h-11 items-center gap-2 px-3 sm:gap-2.5 sm:px-4',
                'group-first/tab:rounded-l-[8px] group-last/tab:rounded-r-[8px]',
                // Inside the segment, so it doesn't run over the ones next to it.
                'focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-outline',
              )}
            >
              <tab.Icon size={18} weight="fill" aria-hidden className={cn(styles.icon, 'shrink-0')} />
              {tab.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
