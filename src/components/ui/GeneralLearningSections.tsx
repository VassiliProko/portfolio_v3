import React from 'react';
import Image from 'next/image';
import { ArrowDown } from '@phosphor-icons/react/dist/ssr';
import {
  DojoBadgeRankTile,
  DojoIconBanner,
  DojoIconSwapTile,
  DojoRiveTile,
} from '@/src/components/ui/DojoShowcase';
import { JetpacksBrandFamilyBoard } from '@/src/components/ui/JetpacksBrandFamilyBoard';
import { JetpacksCastBoard, JetpacksHomeBoard } from '@/src/components/ui/JetpacksMascotSections';
import { JetpacksPlanBoard } from '@/src/components/ui/JetpacksPlanBoard';
import { JetpacksShowcaseLockup } from '@/src/components/ui/JetpacksShowcaseLockup';
import { JetpacksSilhouetteBoard } from '@/src/components/ui/JetpacksSilhouetteBoard';
import { CASE_STUDY_OVERVIEW_COLUMNS_CLASS } from '@/src/constants/caseStudy';
import { cn } from '@/src/utils/cn';
import styles from './GeneralLearningSections.module.css';

const ASSETS = '/images/optimized/generallearning';

/** Tighter than the gap between case study blocks, so a project's visuals read as one set. */
const MEDIA_GAP_CLASS = 'gap-2 md:gap-4';

/** Name on the left, words on the right, on the same two columns as the overview. */
function SplitHeading({
  title,
  as: Tag = 'h2',
  label,
  children,
}: {
  title: string;
  as?: 'h2' | 'h3';
  label?: string;
  children: React.ReactNode;
}) {
  return (
    <header className="grid grid-cols-1 gap-x-16 gap-y-xs md:grid-cols-2">
      <div className="flex flex-col gap-2xs">
        {label ? <span className="type-label text-text-subtle">{label}</span> : null}
        <Tag className={cn('m-0 text-balance text-text', Tag === 'h2' ? 'type-title leading-tight' : 'type-subtitle')}>
          {title}
        </Tag>
      </div>
      <div className={cn('type-paragraph text-text [&_p]:m-0', label && 'md:pt-[1.75rem]')}>{children}</div>
    </header>
  );
}

export function ProjectHeading({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="pb-2xs pt-2xl md:pt-4xl">
      <SplitHeading title={title}>
        <p>{children}</p>
      </SplitHeading>
    </div>
  );
}

const PROJECTS = [
  {
    href: '#oneprep',
    name: 'OnePrep',
    title: 'Bringing students back',
    body: 'Onboarding, reminders and a weekly email.',
    mark: `${ASSETS}/oneprep-app-icon.webp`,
    markClassName: '',
  },
  {
    href: '#jetpacks',
    name: 'Jetpacks',
    title: 'A mascot with jetpacks',
    body: 'Logo, characters and motion for a new brand.',
    mark: '/images/optimized/jetpacks/jetpacks-logomark.svg',
    markClassName: 'bg-jetpacks-media p-1.5',
  },
  {
    href: '#revisiondojo',
    name: 'RevisionDojo',
    title: 'Icons with one style',
    body: 'Feature icons, badges and Rive animations.',
    mark: '/images/optimized/dojo-icons/icons/flashcards-light-tinted.svg',
    markClassName: '',
  },
];

/** Where the work happened: the company's brands, then the three projects below. */
export function BrandContext({ title }: { title: string }) {
  return (
    <section aria-label={title} className={cn('flex flex-col', MEDIA_GAP_CLASS)}>
      <JetpacksBrandFamilyBoard
        captionClassName={CASE_STUDY_OVERVIEW_COLUMNS_CLASS}
        caption={
          <p>
            General Learning runs a family of study brands: RevisionDojo for IB, OnePrep for the SAT, ACT and AP, and
            MathsGenie. Jetpacks was the newest one. I moved between them, designing product screens for one and brand
            work for another.
          </p>
        }
      />
      <ul className="m-0 grid list-none grid-cols-1 gap-2 p-0 md:grid-cols-3 md:gap-4">
        {PROJECTS.map((project) => (
          <li key={project.href}>
            <a
              href={project.href}
              className="group flex h-full flex-col gap-md rounded-[8px] bg-surface-1 p-md transition-colors duration-medium hover:bg-surface-2 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-outline md:gap-xl"
            >
              <span className="flex items-start justify-between">
                <span className={cn('relative size-11 overflow-hidden rounded-[8px]', project.markClassName)}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- small local marks */}
                  <img src={project.mark} alt="" width={44} height={44} className="h-full w-full object-contain" />
                </span>
                <ArrowDown
                  size={20}
                  aria-hidden
                  className="text-text-muted transition-transform duration-medium group-hover:translate-y-0.5 motion-reduce:transition-none"
                />
              </span>
              <span className="flex flex-col gap-3xs">
                <span className="type-label text-text-subtle">{project.name}</span>
                <span className="type-subtitle text-text">{project.title}</span>
                <span className="type-paragraph text-text-muted">{project.body}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Cards pulled out of the analytics page. Position and width are shares of the 16:9 board. */
const ANALYTICS_CARDS = [
  { name: 'english-topics', w: 1440, h: 535, left: -7, top: 50, width: 45, rotate: 4 },
  { name: 'totals', w: 1440, h: 186, left: 42, top: 7, width: 50, rotate: 3 },
  { name: 'topic', w: 1440, h: 240, left: 45, top: 80, width: 46, rotate: -3 },
  { name: 'time-share', w: 944, h: 635, left: 75, top: 33, width: 27, rotate: 6 },
  { name: 'activity', w: 1440, h: 609, left: 27, top: 27, width: 47, rotate: -2 },
  { name: 'days-active', w: 1008, h: 557, left: 4, top: 9, width: 22, rotate: -6 },
  { name: 'english-accuracy', w: 1008, h: 420, left: 60, top: 60, width: 24, rotate: -5 },
  { name: 'time-left', w: 768, h: 304, left: 25, top: 74, width: 21, rotate: -4 },
  { name: 'goal-score', w: 358, h: 200, left: 29, top: 11, width: 11, rotate: 6 },
  { name: 'days-until-exam', w: 358, h: 200, left: 86, top: 20, width: 11, rotate: -7 },
];

function AnalyticsPile() {
  return (
    <div
      role="img"
      aria-label="Ten separate analytics cards in a loose pile: activity, accuracy, streaks, timing, goals and weak topics"
      className="relative aspect-square w-full overflow-hidden rounded-[8px] bg-surface-1 md:aspect-video"
    >
      {/* Wider than the frame on narrow screens, so the cards stay readable and run off the sides. */}
      <div className="absolute left-1/2 top-0 aspect-video h-full -translate-x-1/2">
        {ANALYTICS_CARDS.map((card, index) => (
          <div
            key={card.name}
            className={cn('absolute', styles.floating)}
            style={{
              left: `${card.left}%`,
              top: `${card.top}%`,
              width: `${card.width}%`,
              animationDelay: `${index * -1.3}s`,
              animationDuration: `${5 + (index % 4)}s`,
            }}
          >
            <Image
              src={`${ASSETS}/analytics/${card.name}.webp`}
              alt=""
              width={card.w}
              height={card.h}
              sizes="(max-width: 768px) 80vw, 540px"
              className="block h-auto w-full"
              style={{ rotate: `${card.rotate}deg` }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function WeeklyEmail({ title }: { title: string }) {
  return (
    <section aria-label={title} className="flex flex-col gap-lg pt-xl md:pt-3xl">
      <SplitHeading as="h3" label="3. Coming back" title={title}>
        <p>
          OnePrep already tracked a lot: accuracy, streaks, timing and weak topics. Sending all of it would have been
          another page to study.
        </p>
      </SplitHeading>
      <AnalyticsPile />
      <div className="pt-md">
        <SplitHeading as="h3" title="Three stats, one chart, four study days">
          <p>
            I cut it down to what a student could act on. The top half looked back at last week, and the bottom half
            turned it into a plan for the next one.
          </p>
        </SplitHeading>
      </div>
      <figure className="m-0 flex flex-col gap-2xs">
        <div
          className="flex justify-center rounded-[8px] px-md py-lg md:px-xl md:py-2xl"
          style={{ backgroundColor: 'var(--color-highlight-general-learning)' }}
        >
          <div className="grid w-full max-w-[860px] grid-cols-1 gap-md sm:grid-cols-2 md:gap-xl">
            <Image
              src={`${ASSETS}/oneprep-email-report.webp`}
              alt="Top of the weekly email: goal score, days until the exam, streak and a chart of last week"
              width={1200}
              height={1990}
              sizes="(max-width: 640px) 90vw, 420px"
              className="block h-auto w-full rounded-[8px]"
            />
            <Image
              src={`${ASSETS}/oneprep-email-plan.webp`}
              alt="Bottom of the weekly email: four planned study days with lessons and practice for each"
              width={1200}
              height={2040}
              sizes="(max-width: 640px) 90vw, 420px"
              className="block h-auto w-full rounded-[8px] sm:translate-y-6"
            />
          </div>
        </div>
        <figcaption className="type-label text-text-subtle">Shown with sample data</figcaption>
      </figure>
    </section>
  );
}

export function JetpacksShowcase({ title }: { title: string }) {
  return (
    <section aria-label={title} className={cn('flex flex-col', MEDIA_GAP_CLASS)}>
      <div
        className="aspect-video w-full overflow-hidden rounded-[8px]"
        style={{ backgroundColor: 'var(--color-jetpacks-showcase-bg)' }}
      >
        <JetpacksShowcaseLockup className="max-w-[620px]" />
      </div>
      <JetpacksSilhouetteBoard />
      <JetpacksCastBoard />
      <JetpacksHomeBoard />
      <JetpacksPlanBoard />
    </section>
  );
}

export function DojoShowcase({ title }: { title: string }) {
  return (
    <section aria-label={title} className={cn('flex flex-col', MEDIA_GAP_CLASS)}>
      <DojoIconBanner />
      <div className={cn('grid grid-cols-1 sm:grid-cols-2', MEDIA_GAP_CLASS)}>
        <DojoIconSwapTile />
        <DojoBadgeRankTile />
        <DojoRiveTile file="icon-full-report" label="Full report animation" />
        <DojoRiveTile file="coursework-unfinished" label="Incomplete coursework animation" />
      </div>
    </section>
  );
}

export function SideQuest({ title }: { title: string }) {
  return (
    <section aria-label={title} className="flex flex-col gap-lg pt-2xl md:pt-4xl">
      <h2 className="type-title m-0 leading-tight text-text">{title}</h2>
      <figure className="m-0 flex flex-col gap-md">
        {/* 16:9 beside 1:1, so both end up the same height. */}
        <div className={cn('grid grid-cols-1 sm:grid-cols-[16fr_9fr]', MEDIA_GAP_CLASS)}>
          <Image
            src={`${ASSETS}/design-workshop-demo.webp`}
            alt="Two presenters beside a screen showing the RevisionDojo website, in front of a full room"
            width={2000}
            height={1125}
            className="block aspect-video h-full w-full rounded-[8px] object-cover"
            sizes="(max-width: 640px) 100vw, 700px"
          />
          <Image
            src={`${ASSETS}/design-workshop-card.webp`}
            alt="RevisionDojo x Lovable Design Workshop event card, with the RevisionDojo ninja in a space suit"
            width={800}
            height={800}
            className="block aspect-square h-full w-full rounded-[8px] object-cover"
            sizes="(max-width: 640px) 100vw, 400px"
          />
        </div>
        <figcaption>
          <p className="type-paragraph m-0 text-text md:w-[calc(50%-2rem)]">
            I showed a design engineering demo at the{' '}
            <a
              href="https://www.linkedin.com/feed/update/urn:li:activity:7497843694407188499/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm text-inherit underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-outline"
            >
              RevisionDojo x Lovable design workshop
            </a>
            . [TODO: what you demoed, in one sentence] [TODO: how you built it, in one sentence]
          </p>
        </figcaption>
      </figure>
    </section>
  );
}

export function Reflection({ title }: { title: string }) {
  return (
    <section aria-label={title} className="pt-2xl md:pt-4xl">
      <SplitHeading title={title}>
        <p>
          I learned that [TODO: your main lesson about designing for retention]. Moving between product screens and
          illustration taught me [TODO: what it taught you]. If I did the weekly email again, I would [TODO: what you
          would change]. Next, I want to [TODO: what you want to get better at].
        </p>
      </SplitHeading>
    </section>
  );
}
