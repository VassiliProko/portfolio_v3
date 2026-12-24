import React from 'react';
import Image from 'next/image';
import { ArrowDown, Link } from '@phosphor-icons/react/dist/ssr';
import {
  DojoBadgeRankTile,
  DojoIconBanner,
  DojoIconSwapTile,
  DojoRiveTile,
} from '@/src/components/ui/DojoShowcase';
import { JetpacksCastBoard, JetpacksHomeBoard } from '@/src/components/ui/JetpacksMascotSections';
import { JetpacksPlanBoard } from '@/src/components/ui/JetpacksPlanBoard';
import { JetpacksShowcaseLockup } from '@/src/components/ui/JetpacksShowcaseLockup';
import { JetpacksSilhouetteBoard } from '@/src/components/ui/JetpacksSilhouetteBoard';
import { CaseStudyHeading } from '@/src/components/ui/CaseStudyHeading';
import { CaseStudyText } from '@/src/components/ui/CaseStudyText';
import { cn } from '@/src/utils/cn';
import styles from './GeneralLearningSections.module.css';

const ASSETS = '/images/optimized/generallearning';

/** Tighter than the gap between case study blocks, so a project's visuals read as one set. */
const MEDIA_GAP_CLASS = 'gap-2 md:gap-4';

/** Header with its paragraph directly underneath, starting at the left edge like the overview. */
function SectionHeader({
  title,
  as: Tag = 'h2',
  children,
}: {
  title: string;
  as?: 'h2' | 'h3';
  children: React.ReactNode;
}) {
  return (
    <header className="flex flex-col gap-2xs">
      <CaseStudyHeading title={title} as={Tag} />
      <CaseStudyText>{children}</CaseStudyText>
    </header>
  );
}

export function ProjectHeading({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="pb-2xs pt-2xl md:pt-4xl">
      <SectionHeader title={title}>
        <p>{children}</p>
      </SectionHeader>
    </div>
  );
}

const PROJECTS = [
  {
    href: '#oneprep',
    name: 'OnePrep',
    body: 'Onboarding, reminders and a weekly email to bring students back.',
    mark: `${ASSETS}/oneprep-app-icon.webp`,
    markClassName: '',
  },
  {
    href: '#jetpacks',
    name: 'Jetpacks',
    body: 'A mascot, from logo to characters and motion.',
    mark: '/images/optimized/jetpacks/jetpacks-logomark.svg',
    markClassName: 'bg-jetpacks-media p-1.5',
  },
  {
    href: '#revisiondojo',
    name: 'RevisionDojo',
    body: 'Icons, badges and Rive animations in one style.',
    mark: '/images/optimized/dojo-icons/icons/flashcards-light-tinted.svg',
    markClassName: '',
  },
];

const BRANDS = [
  {
    name: 'RevisionDojo',
    href: 'https://www.revisiondojo.com',
    focus: 'International Baccalaureate (IB)',
    mascot: `${ASSETS}/brands/revisiondojo-card.svg`,
    tileClassName: styles.revisionDojo,
  },
  {
    name: 'OnePrep',
    href: 'https://oneprep.xyz',
    focus: 'SAT, ACT and AP',
    mascot: `${ASSETS}/brands/oneprep-card.svg`,
    tileClassName: styles.onePrep,
  },
  {
    name: 'MathsGenie',
    href: 'https://mathsgenie.co.uk',
    focus: 'GCSE and A‑level maths',
    mascot: `${ASSETS}/brands/mathsgenie-card.svg`,
    tileClassName: styles.mathsGenie,
  },
  {
    name: 'Jetpacks',
    href: 'https://jetpacks.com',
    focus: 'AI study workspace',
    mascot: `${ASSETS}/brands/jetpacks-card.svg`,
    tileClassName: styles.jetpacks,
  },
];

/** Where the work happened: the company's brands, then the three projects below. */
export function BrandContext({ title }: { title: string }) {
  return (
    <section aria-label={title} className={cn('flex flex-col', MEDIA_GAP_CLASS)}>
      <div className="py-md md:py-lg">
        <SectionHeader title={title}>
          <p>
            I was the sole full-time designer during the majority of my internship, so I had to juggle designing between
            all of these brands at once. Each brand had its own mascot and target audience which I had to be mindful of, I
            also helped design the mascot for Jetpacks, a new AI-powered study space.
          </p>
        </SectionHeader>
      </div>
      <ul className={cn('m-0 grid list-none grid-cols-2 p-0 md:flex md:[container-type:inline-size]', MEDIA_GAP_CLASS)}>
        {BRANDS.map((brand) => {
          // A card with a website is one big link to it.
          const Card = brand.href ? 'a' : 'div';
          return (
            // In a row the hovered card widens a little and the others give way. The grid stays still.
            <li
              key={brand.name}
              className="min-w-0 transition-[flex-grow] duration-medium motion-reduce:transition-none md:flex-1 md:hover:flex-[1.12] md:has-[:focus-visible]:flex-[1.12]"
            >
              <Card
                {...(brand.href && { href: brand.href, target: '_blank', rel: 'noreferrer' })}
                className={cn(
                  'group relative flex h-full flex-col overflow-hidden rounded-[8px] bg-surface-1',
                  brand.href &&
                    'focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-outline',
                )}
              >
                <div className={cn('h-24 md:h-28', styles.brandTile, brand.tileClassName)} />
                {/* The mascot steps out of the banner, ringed in the card's own color like a profile picture. */}
                <span className="relative -mt-12 ml-sm block size-20 md:-mt-14 md:ml-md md:size-24">
                  <span
                    aria-hidden
                    className={cn('absolute -inset-[8.333%] bg-surface-1', styles.ring)}
                    style={{ maskImage: `url(${brand.mascot.replace('-card.svg', '-ring.png')})` }}
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element -- local SVG artwork stays crisp at every size */}
                  <img src={brand.mascot} alt="" width={96} height={96} className="relative block size-full object-contain" />
                </span>
                {/* In a row the text keeps the narrowest card's width, so it never rewraps and the height holds. */}
                <div className="flex flex-col gap-3xs px-sm pb-lg pt-2xs md:w-[calc((100cqw-3rem)/4.12)] md:px-md">
                  <h3 className="type-subtitle m-0 text-text">{brand.name}</h3>
                  <p className="type-paragraph m-0 text-text">{brand.focus}</p>
                </div>
                {brand.href && (
                  <>
                    {/* The card's own slate, like the ring round the mascot. Shows on hover or keyboard focus. */}
                    <span className="absolute right-4 top-4 flex text-surface-1 opacity-0 transition duration-medium group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Link size={20} aria-hidden />
                    </span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </>
                )}
              </Card>
            </li>
          );
        })}
      </ul>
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
              <span className="flex flex-col gap-2xs">
                <span className="type-label text-text-subtle">{project.name}</span>
                <span className="type-paragraph text-text">{project.body}</span>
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
      <SectionHeader as="h3" title="Analytics">
        <p>
          OnePrep already tracked a lot: accuracy, streaks, timing and weak topics. Sending all of it would have been
          another page to study.
        </p>
      </SectionHeader>
      <AnalyticsPile />
      <div className="pt-md">
        <SectionHeader as="h3" title={title}>
          <p>
            I cut it down to three stats, one chart and four study days. The top half looked back at last week, and the bottom half
            turned it into a plan for the next one.
          </p>
        </SectionHeader>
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
    <section aria-label={title} className="flex flex-col gap-md pt-2xl md:pt-4xl">
      <CaseStudyHeading title={title} />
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
          <CaseStudyText>
            <p>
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
          </CaseStudyText>
        </figcaption>
      </figure>
    </section>
  );
}

export function Reflection({ title }: { title: string }) {
  return (
    <section aria-label={title} className="pt-2xl md:pt-4xl">
      <SectionHeader title={title}>
        <p>
          I learned that [TODO: your main lesson about designing for retention]. Moving between product screens and
          illustration taught me [TODO: what it taught you]. If I did the weekly email again, I would [TODO: what you
          would change]. Next, I want to [TODO: what you want to get better at].
        </p>
      </SectionHeader>
    </section>
  );
}
