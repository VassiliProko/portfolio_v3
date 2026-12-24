'use client';

import React, { useEffect, useState } from 'react';
import { cn } from '@/src/utils/cn';

export type CaseStudyOverviewItem = { id: string; label: string };

/** How far down the viewport a section's top has to pass before it counts as the current one. */
const ACTIVE_LINE = 0.35;
/** The list stays tucked away until the page has scrolled this far. */
const REVEAL_AFTER_PX = 240;

/**
 * A case study's sections as a stack of short bars in the left margin, one per section, with the one
 * being read darkened. It starts level with the content it sits beside and then stays with the reader.
 * Hover or keyboard focus opens a panel of names leftwards, so it never covers the content.
 * The panel is 11rem wide, narrower when the margin is, and gone once the margin can't hold it.
 * Desktop only; put it in a positioned box whose left edge is the content's left edge.
 */
export function CaseStudyOverviewNav({ items }: { items: CaseStudyOverviewItem[] }) {
  const [activeId, setActiveId] = useState<string | undefined>(items[0]?.id);

  const [shown, setShown] = useState(false);

  useEffect(() => {
    const update = () => {
      setShown(window.scrollY > REVEAL_AFTER_PX);
      const line = window.innerHeight * ACTIVE_LINE;
      // The last sections may be too short to ever reach the line, so the page's end selects the final one.
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const passed = items.filter(({ id }) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        return top !== undefined && top <= line;
      });
      setActiveId((atEnd ? items.at(-1) : passed.at(-1) ?? items[0])?.id);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [items]);

  return (
    // The box fills the page margin beside the content; `--gutter` is that margin's width.
    <div className="pointer-events-none absolute inset-y-0 right-full hidden w-[var(--gutter)] pt-lg [--gutter:calc(max(0px,(100vw-var(--page-max-width))/2)+var(--page-margin))] min-[1200px]:block">
      <nav
        aria-label="Case study sections"
        className={cn(
          'group pointer-events-auto sticky top-16 z-20 ml-auto mr-3 w-fit',
          // globals.css styles every <nav> as the full-width top bar; undo that here.
          'bg-transparent px-0',
          // Visibility flips with the fade, so the tucked-away links can't be tabbed to or clicked.
          'transition-[opacity,transform,visibility] duration-300 ease-snap motion-reduce:transition-none',
          shown ? 'visible translate-x-0 opacity-100' : 'invisible -translate-x-2 opacity-0',
        )}
      >
        <div aria-hidden className="flex flex-col items-end gap-3 py-2 pl-2">
          {items.map(({ id }) => (
            <span
              key={id}
              className={cn(
                'h-0.5 w-3 rounded-full transition-colors duration-200',
                id === activeId ? 'bg-zinc-700 dark:bg-zinc-200' : 'bg-zinc-300 dark:bg-zinc-600',
              )}
            />
          ))}
        </div>
        {/* Anchored by its right edge over the bars, so it can only grow to the left. */}
        <ul
          className={cn(
            'pointer-events-none absolute right-0 top-0 m-0 flex w-[min(11rem,calc(var(--gutter)-1rem))] origin-right translate-x-1 scale-95 list-none flex-col rounded-[8px] bg-surface-1 px-1.5 py-1.5 text-left opacity-0 min-[1440px]:px-3 min-[1440px]:py-2',
            'transition-[opacity,transform] duration-200 ease-snap motion-reduce:transition-none',
            'group-hover:pointer-events-auto group-hover:translate-x-0 group-hover:scale-100 group-hover:opacity-100',
            'group-has-[:focus-visible]:pointer-events-auto group-has-[:focus-visible]:translate-x-0 group-has-[:focus-visible]:scale-100 group-has-[:focus-visible]:opacity-100',
          )}
        >
          {items.map(({ id, label }) => {
            const active = id === activeId;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active ? 'location' : undefined}
                  className={cn(
                    'block break-words py-0.5 text-[12px] font-medium leading-4 transition-colors duration-200 min-[1440px]:text-[14px] min-[1440px]:leading-5',
                    active
                      ? 'text-zinc-800 dark:text-zinc-100'
                      : 'text-zinc-400 hover:text-zinc-600 dark:text-zinc-500 dark:hover:text-zinc-300',
                  )}
                >
                  {label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
