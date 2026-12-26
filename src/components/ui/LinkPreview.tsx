'use client';

import React from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { cn } from '@/src/utils/cn';
import { HOME_INTRO_SUBTITLE_LINK_FOCUS_CLASS } from '@/src/components/ui/homeIntroMotion';

const CARD_WIDTH_PX = 300;
/** Roughly; only used to tell whether the card fits below its link. */
const CARD_HEIGHT_PX = 320;
const VIEWPORT_GUTTER_PX = 20;
/** Long enough that passing over a link on the way to the tabs doesn't open its card. */
const OPEN_DELAY_MS = 400;
/** Long enough to move the pointer from the link onto the card. */
const CLOSE_DELAY_MS = 100;

type LinkPreviewProps = {
  href: string;
  name: string;
  logoSrc: string;
  imageSrc: string;
  /** Shown in the card, under the name. */
  site: string;
  text: string;
};

/** Keeps the card's image downloaded and decoded, so it is there on the card's first frame. */
function usePreloadedImage(src: string) {
  const image = React.useRef<HTMLImageElement | null>(null);

  const preload = React.useCallback(() => {
    if (image.current) return;
    const img = new window.Image();
    img.fetchPriority = 'low';
    img.src = src;
    img.decode().catch(() => {
      // Let the next hover try again.
      image.current = null;
    });
    image.current = img;
  }, [src]);

  React.useEffect(() => {
    // Cards never open on touch, so phones skip the download.
    if (!window.matchMedia('(any-hover: hover)').matches) return;
    // Once the page itself has loaded, so it never competes with what is on screen.
    let timer: number | undefined;
    const start = () => {
      timer = window.setTimeout(preload, 200);
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('load', start);
    };
  }, [preload]);

  return preload;
}

/** A link inside a sentence: logo and name on a tight background. Hover or keyboard focus opens a small card about it. */
export const LinkPreview: React.FC<LinkPreviewProps> = ({ href, name, logoSrc, imageSrc, site, text }) => {
  const textId = React.useId();
  const wrapperRef = React.useRef<HTMLSpanElement>(null);
  const timer = React.useRef<number | undefined>(undefined);
  const [open, setOpen] = React.useState(false);
  const [offsetX, setOffsetX] = React.useState(0);
  const [above, setAbove] = React.useState(false);
  const prefersReducedMotion = useReducedMotion();
  const preloadImage = usePreloadedImage(imageSrc);

  React.useEffect(() => () => window.clearTimeout(timer.current), []);

  React.useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  const show = () => {
    // Centred under the link, nudged back in when that would cross a screen edge.
    const { left = 0, width = 0, top = 0, bottom = 0 } = wrapperRef.current?.getBoundingClientRect() ?? {};
    const maxLeft = document.documentElement.clientWidth - VIEWPORT_GUTTER_PX - CARD_WIDTH_PX;
    const centred = left + (width - CARD_WIDTH_PX) / 2;
    setOffsetX(Math.max(VIEWPORT_GUTTER_PX, Math.min(centred, maxLeft)) - left);
    setAbove(bottom + CARD_HEIGHT_PX > window.innerHeight && top > CARD_HEIGHT_PX);
    setOpen(true);
  };

  const schedule = (action: () => void, delayMs: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(action, delayMs);
  };

  return (
    <span
      ref={wrapperRef}
      className="relative inline-flex h-7 items-center align-top"
      // Mouse only: on touch, a tap just follows the link.
      onPointerEnter={(event) => {
        if (event.pointerType !== 'mouse') return;
        preloadImage();
        schedule(show, OPEN_DELAY_MS);
      }}
      onPointerLeave={() => schedule(() => setOpen(false), CLOSE_DELAY_MS)}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${name}. Opens in a new tab.`}
        aria-describedby={open ? textId : undefined}
        onFocus={(event) => {
          if (event.currentTarget.matches(':focus-visible')) show();
        }}
        onBlur={() => setOpen(false)}
        className={cn(
          'inline-flex h-6 items-center gap-1.5 whitespace-nowrap rounded-[6px] px-1.5 text-text',
          'bg-[#f0f0f2] transition-colors duration-medium ease-move hover:bg-surface-2 dark:bg-surface-1 dark:hover:bg-surface-2',
          HOME_INTRO_SUBTITLE_LINK_FOCUS_CLASS,
        )}
      >
        <Image src={logoSrc} alt="" width={16} height={16} className="size-4 shrink-0 rounded-[4px]" />
        {name}
      </a>
      <AnimatePresence>
        {open ? (
          // The padding bridges the gap to the link, so the pointer can cross it. Spans, as this sits in a paragraph.
          <motion.span
            className={cn(
              'absolute z-10 block cursor-default',
              above ? 'bottom-full origin-bottom pb-1' : 'top-full origin-top pt-1',
            )}
            style={{ left: offsetX, width: CARD_WIDTH_PX }}
            initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.98 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="flex flex-col rounded-xl bg-surface-2 p-1">
              <span className="relative block aspect-[5/3] overflow-hidden rounded-t-lg bg-surface-3">
                <Image src={imageSrc} alt="" fill loading="eager" decoding="sync" className="object-cover" sizes="300px" />
              </span>
              <span className="flex flex-col gap-3 rounded-b-lg bg-background p-4">
                <span className="flex items-center gap-3">
                  <Image src={logoSrc} alt="" width={36} height={36} className="size-9 shrink-0 rounded-lg" />
                  <span className="flex min-w-0 flex-col text-sm leading-5">
                    <span className="text-text">{name}</span>
                    <span className="text-text-muted">{site}</span>
                  </span>
                </span>
                <span id={textId} className="text-sm leading-5 text-text-subtle">
                  {text}
                </span>
              </span>
            </span>
          </motion.span>
        ) : null}
      </AnimatePresence>
    </span>
  );
};
