import React from 'react';
import Image from 'next/image';
import { Folder, Link } from '@phosphor-icons/react/dist/ssr';
import {
  DojoBadgeFanTile,
  DojoIconBanner,
  DojoIconSwapTile,
  DojoRiveTile,
} from '@/src/components/ui/DojoShowcase';
import { MathsGenieGiftCardTile, OnePrepTrialTile } from '@/src/components/ui/BrandMotionTiles';
import { JetpacksChatBoard } from '@/src/components/ui/JetpacksChatBoard';
import { JetpacksPlanBoard } from '@/src/components/ui/JetpacksPlanBoard';
import { JetpacksShowcaseLockup } from '@/src/components/ui/JetpacksShowcaseLockup';
import { JetpacksEvolutionBoard } from '@/src/components/ui/JetpacksEvolutionBoard';
import { CaseStudyHeading } from '@/src/components/ui/CaseStudyHeading';
import { CaseStudyText } from '@/src/components/ui/CaseStudyText';
import { sectionIdFromLabel } from '@/src/utils/section-id';
import { HOME_INTRO_SUBTITLE_LINK_FOCUS_CLASS } from '@/src/components/ui/homeIntroMotion';
import { SmoothAnchor } from '@/src/components/ui/SmoothAnchor';
import onePrepStyles from '@/src/components/ui/OnePrepTouchpoints.module.css';
import { cn } from '@/src/utils/cn';
import { AnalyticsPile } from '@/src/components/ui/AnalyticsPile';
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
      {Tag === 'h3' ? (
        // Sub-headings are in the text face: mono is kept for section headers.
        <h3 id={sectionIdFromLabel(title)} className="type-subheading m-0 scroll-mt-20 text-text">
          {title}
        </h3>
      ) : (
        <CaseStudyHeading title={title} />
      )}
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

const PROJECTS: { href: `#${string}`; name: string; brands?: string[]; body: string }[] = [
  {
    href: '#bringing-students-back',
    name: 'Bringing students back',
    brands: ['OnePrep'],
    body: 'Onboarding, reminders and a weekly email to bring students back.',
  },
  {
    href: '#designing-a-new-brand',
    name: 'Designing a new brand',
    brands: ['Jetpacks'],
    body: 'A mascot, from logo to characters and motion.',
  },
  {
    href: '#icons-badges-and-animation',
    name: 'Icons, badges and animation',
    body: 'Creating under a cohesive visual language.',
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
    isNew: true,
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
                  <div className="flex items-center gap-2xs">
                    <h3 className="type-subtitle m-0 text-text">{brand.name}</h3>
                    {brand.isNew && (
                      <span className="flex-none rounded-[6px] bg-[#FFC000]/20 px-2 py-0.5 text-sm font-medium leading-tight text-[#946300] dark:bg-[#FFC000]/15 dark:text-[#FFD452]">
                        New
                      </span>
                    )}
                  </div>
                  <p className="type-paragraph m-0 text-text-muted">{brand.focus}</p>
                </div>
                {brand.href && (
                  <>
                    {/* White in both themes, over the banner. Shows on hover or keyboard focus. */}
                    <span className="absolute right-4 top-4 flex text-white opacity-0 transition duration-medium group-hover:opacity-100 group-focus-visible:opacity-100">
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
      <CaseStudyHeading title="Featured projects" as="h3" className="pt-2xl md:pt-3xl" />
      {/* Pulled out by the rows' own padding, so their text lines up with the header. */}
      <ul className="-mx-sm my-0 flex list-none flex-col p-0">
        {PROJECTS.map((project) => (
          <li key={project.href}>
            <SmoothAnchor
              href={project.href}
              className="flex items-start gap-xs rounded-[8px] px-sm py-xs transition-colors duration-medium hover:bg-surface-1 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus-outline"
            >
              <Folder size={20} aria-hidden className="mt-0.5 flex-none text-text-muted opacity-50" />
              <span className="flex min-w-0 flex-col">
                <span className="flex flex-wrap items-center gap-x-2xs gap-y-3xs">
                  <span className="type-paragraph text-text">{project.name}</span>
                  {project.brands?.map((brand) => (
                    <span key={brand} className="rounded-[6px] bg-surface-2 px-2 py-0.5 text-sm font-medium leading-tight text-text-muted">
                      {brand}
                    </span>
                  ))}
                </span>
                <span className="type-paragraph text-text-muted">{project.body}</span>
              </span>
            </SmoothAnchor>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function WeeklyEmail({ title }: { title: string }) {
  return (
    <section aria-label={title} className="flex flex-col gap-md pt-xl md:pt-3xl">
      <SectionHeader as="h3" title={title}>
        <p>
          The last piece is the weekly email, which is the one reminder that arrives whether or not a student opens the app.
          OnePrep already tracked accuracy, streaks, timing and weak topics, but sending all of it would have been another page
          to study, not a reason to come back. I cut it to three stats, one chart and four study days. The top half looks back at
          last week, and the bottom half turns it into a plan for the next one, so the email ends with something to do.
        </p>
      </SectionHeader>
      {/* Everything there was to send, directly above what was sent. */}
      <figure className="m-0 flex flex-col gap-2xs">
        <AnalyticsPile />
        <figcaption className="type-paragraph text-center text-text-muted">Everything we track</figcaption>
      </figure>
      <figure className="m-0 mt-xl md:mt-2xl">
        <div
          className={cn(onePrepStyles.islands, 'flex justify-center rounded-[8px] px-md py-lg sm:py-0 md:px-xl')}
          style={{ backgroundColor: 'var(--color-highlight-general-learning)' }}
        >
          <div className="grid w-full grid-cols-1 gap-md sm:grid-cols-2 md:w-4/5 md:max-w-[688px] md:gap-8">
            {/* Side by side, the report runs off the bottom of the panel and the plan off the top. */}
            <div className="overflow-hidden rounded-[8px] bg-white sm:mt-xl sm:self-end sm:rounded-b-none md:mt-12">
              <Image
                src={`${ASSETS}/oneprep-email-report.webp`}
                alt="Top of the weekly email: goal score, days until the exam, streak and a chart of last week"
                width={1200}
                height={1990}
                unoptimized
                className="block h-auto w-full"
              />
            </div>
            {/* The art ends just under its button, so the email's white carries on a little. */}
            <div className="overflow-hidden rounded-[8px] bg-white pb-md sm:mb-xl sm:self-start sm:rounded-t-none md:mb-12 md:pb-8">
              <Image
                src={`${ASSETS}/oneprep-email-plan.webp`}
                alt="Bottom of the weekly email: four planned study days with lessons and practice for each"
                width={1200}
                height={2040}
                unoptimized
                className="block h-auto w-full"
              />
            </div>
          </div>
        </div>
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
      <JetpacksEvolutionBoard />
      <JetpacksChatBoard />
      <JetpacksPlanBoard withWavingChick />
    </section>
  );
}

export function DojoShowcase({ title }: { title: string }) {
  return (
    <section aria-label={title} className={cn('flex flex-col', MEDIA_GAP_CLASS)}>
      <DojoIconBanner />
      <div className={cn('grid grid-cols-1 sm:grid-cols-2', MEDIA_GAP_CLASS)}>
        <DojoIconSwapTile />
        <DojoBadgeFanTile />
        <DojoRiveTile file="icon-full-report" label="Full report animation" raised />
        <DojoRiveTile file="coursework-unfinished" label="Incomplete coursework animation" />
      </div>
    </section>
  );
}

export function BrandMotionShowcase({ title }: { title: string }) {
  return (
    <section aria-label={title} className="flex flex-col gap-md pt-xl md:pt-3xl">
      <SectionHeader as="h3" title={title}>
        <p>
          I wanted getting Pro to feel like being given a present, from picking a gift card for someone to watching your own
          gift open.
        </p>
      </SectionHeader>
      <div className={cn('grid grid-cols-1 sm:grid-cols-2', MEDIA_GAP_CLASS)}>
        <MathsGenieGiftCardTile />
        <OnePrepTrialTile />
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
          <div className="aspect-video h-full w-full overflow-hidden rounded-[8px]">
            {/* Zoomed from the left edge, so the left side of the room stays where it is. */}
            <Image
              src={`${ASSETS}/design-workshop-demo.webp`}
              alt="Two presenters beside a screen showing the RevisionDojo website, in front of a full room"
              width={2000}
              height={1125}
              className="block h-full w-full origin-left scale-[1.15] object-cover brightness-[1.06] contrast-[1.06] saturate-[1.12]"
              sizes="(max-width: 640px) 115vw, 800px"
            />
          </div>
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
              I gave a design engineering demo to 60+ people at the{' '}
              <a
                href="https://www.linkedin.com/feed/update/urn:li:activity:7497843694407188499/"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(HOME_INTRO_SUBTITLE_LINK_FOCUS_CLASS, 'text-text-muted underline-offset-2 hover:underline focus-visible:underline')}
              >
                RevisionDojo x Lovable design workshop
              </a>
              , sharing a bit on designing in this AI era.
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
