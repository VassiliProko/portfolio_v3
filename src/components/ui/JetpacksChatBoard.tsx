import React from 'react';
import localFont from 'next/font/local';
import {
  ArrowUp,
  CaretDown,
  Globe,
  Microphone,
  OpenAiLogo,
  Paperclip,
  ShieldCheck,
} from '@phosphor-icons/react/dist/ssr';
import { cn } from '@/src/utils/cn';

/** The typefaces of the Jetpacks product UI. Below the fold, so they aren't preloaded. */
const manrope = localFont({
  src: '../../../public/fonts/Manrope-Variable.woff2',
  display: 'swap',
  weight: '200 800',
  preload: false,
  fallback: ['system-ui', 'sans-serif'],
});

const geist = localFont({
  src: '../../../public/fonts/Geist-Variable.woff2',
  display: 'swap',
  weight: '100 900',
  preload: false,
  fallback: ['system-ui', 'sans-serif'],
});

/**
 * The Jetpacks new chat screen, rebuilt in code at its real size.
 * Dark mode uses the product's own colors; light mode is the same screen on the site's light surfaces.
 */
export function JetpacksChatBoard() {
  return (
    <section
      role="img"
      aria-label="Jetpacks new chat screen: chicks around a campfire, the question “What do you want to understand today?” and a message box"
      className="w-full select-none overflow-hidden rounded-[8px] bg-surface-1 px-sm dark:bg-[#1d1d1d] py-xl md:px-xl md:py-3xl"
    >
      <div aria-hidden className="mx-auto flex w-full max-w-[768px] flex-col items-center">
        {/* eslint-disable-next-line @next/next/no-img-element -- SVG brand assets; keep crisp vectors */}
        <img
          src="/images/optimized/jetpacks/assets/jetpacks-home.svg"
          alt=""
          width={1012}
          height={421}
          className="pointer-events-none block h-auto w-full max-w-[506px]"
          loading="lazy"
          decoding="async"
        />
        <div
          className={cn(
            manrope.className,
            'mt-4 text-balance text-center text-[24px] font-bold leading-tight tracking-tight text-text dark:text-[#ededed] sm:text-[32px] md:mt-5',
          )}
        >
          What do you want to understand today?
        </div>
        <div
          className={cn(
            geist.className,
            'mt-6 w-full rounded-[16px] border border-[#e4e4e7] bg-white text-[14px] leading-5 text-[#71717a] dark:border-[#383838] dark:bg-transparent dark:text-[#9c9c9c] md:mt-8',
          )}
        >
          <div className="px-[14px] pt-4 text-[#8e8e96] dark:text-[#767676]">Learn anything, or @ a file or tool</div>
          <div className="flex items-center pb-2 text-[13px] pl-[17px] pr-2 pt-[14px]">
            <Paperclip size={16} weight="bold" className="-rotate-45" />
            <Globe size={16} weight="bold" className="ml-3 sm:ml-[18px]" />
            <span className="ml-[6px] hidden sm:inline">Search</span>
            <OpenAiLogo size={16} className="ml-3 text-text dark:text-[#ededed] sm:ml-5" />
            <span className="ml-[6px] whitespace-nowrap font-medium text-text dark:text-[#ededed]">GPT-5.6 Luna</span>
            <CaretDown size={12} weight="bold" className="ml-1.5 sm:ml-2" />
            <ShieldCheck size={16} weight="fill" className="ml-3 text-[#22a855] dark:text-[#4bcf7b] sm:ml-[18px]" />
            <Microphone size={16} weight="bold" className="ml-auto" />
            <span className="ml-3 flex size-8 flex-none items-center justify-center rounded-[8px] bg-[#a1a1aa] text-white dark:bg-[#7f7f7f] dark:text-[#1d1d1d]">
              <ArrowUp size={16} weight="bold" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
