'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Check, Copy } from '@phosphor-icons/react';
import { trackEvent } from '@/src/utils/analytics';
import { cn } from '@/src/utils/cn';

const EMAIL = 'vassiligb12@gmail.com';
const COPY_FEEDBACK_MS = 1400;

const contactLinkClass = cn(
  'font-mono text-base inline-flex items-center justify-center h-12 px-4',
  'bg-footer-contact-bg text-footer-console-text',
  'hover:bg-footer-contact-bg-hover transition-colors duration-micro ease-snap',
  'focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-outline'
);

type CopyStatus = 'idle' | 'copied' | 'failed';

function CopyEmailButton() {
  const [status, setStatus] = useState<CopyStatus>('idle');
  // Bumped on every copy so a repeat click replays the pill.
  const [copyCount, setCopyCount] = useState(0);
  const resetTimer = useRef<number | undefined>(undefined);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  const copyEmail = async () => {
    trackEvent('email_clicked');
    window.clearTimeout(resetTimer.current);
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus('copied');
      setCopyCount((count) => count + 1);
      resetTimer.current = window.setTimeout(() => setStatus('idle'), COPY_FEEDBACK_MS);
    } catch {
      // Clipboard blocked: leave the address on the button so it can still be read.
      setStatus('failed');
    }
  };

  return (
    <div className="relative z-20">
      <button type="button" onClick={copyEmail} className={cn(contactLinkClass, 'gap-2 rounded-[48px]')}>
        {status === 'failed' ? EMAIL : 'Email Me'}
        {status === 'copied' ? (
          <Check className="shrink-0" size={20} aria-hidden />
        ) : (
          <Copy className="shrink-0" size={20} aria-hidden />
        )}
      </button>
      <span className="pointer-events-none absolute inset-x-0 bottom-full mb-2 flex justify-center" aria-hidden>
        <AnimatePresence mode="popLayout">
          {status === 'copied' && (
            <motion.span
              key={copyCount}
              className="rounded-full bg-primary-base px-3 py-1 font-mono text-sm text-black"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              Copied
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      <span role="status" className="sr-only">
        {status === 'copied' && 'Email address copied'}
        {status === 'failed' && `Could not copy. Email address: ${EMAIL}`}
      </span>
    </div>
  );
}

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [-8, 8]);

  return (
    <footer
      ref={footerRef}
      className="relative left-1/2 mt-8 w-screen -translate-x-1/2 bg-surface-dark-1 md:mt-10"
    >
      <div className="relative z-10 flex h-2 w-full shrink-0" aria-hidden>
        <div className="flex-[3] bg-surface-dark-1" />
        <div className="flex-[2] bg-surface-dark-2" />
        <div className="flex-[2] bg-primary-base" />
        <div className="flex-[1.5] bg-primary-darker" />
        <div className="flex-[0.75] bg-accent-base" />
        <div className="flex-[1] bg-footer-console-text" />
      </div>
      <div className="relative">
        {/* Clip the drifting photo here, not on the footer, so the "Copied" pill can rise above it. */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          <motion.div
            className="pointer-events-none absolute -inset-y-4 inset-x-0 bg-[url('/images/optimized/home/footer-image.webp')] bg-cover bg-[center_35%] opacity-25 grayscale will-change-transform"
            style={{ y: prefersReducedMotion ? 0 : imageY }}
            aria-hidden
          />
          <div className="pointer-events-none absolute inset-0 bg-black/60" aria-hidden />
        </div>
        <div className="relative z-10 mx-auto flex w-full max-w-[var(--page-max-width)] items-center justify-start gap-4 px-[var(--page-margin)] pb-6 pt-3 md:pb-8">
          <p className="shrink-0 font-mono text-base text-footer-console-text">say hi</p>
          <div className="flex h-12 items-center gap-2">
            <a
              href="https://www.linkedin.com/in/vassili-prokopenko"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(contactLinkClass, 'relative z-10 rounded-sm')}
              onClick={() => trackEvent('linkedin_clicked')}
            >
              LinkedIn
            </a>
            <CopyEmailButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
