'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getPopdownRevealProps } from '@/src/components/ui/PopdownReveal';
import { useReducedMotion } from 'motion/react';
import { cn } from '@/src/utils/cn';
import { ClaudeBuilderClubPreview } from '@/src/components/layout/ClaudeBuilderClubPreview';
import { GeneralLearningPreview } from '@/src/components/layout/GeneralLearningPreview';
import { McssPreview } from '@/src/components/layout/McssPreview';
import { PrettifyMinervaPreview } from '@/src/components/layout/PrettifyMinervaPreview';

type HighlightedProject = {
  title: string;
  description: string;
  href: string;
  /** CSS colour of the surface that grows behind the card on hover. */
  tint: string;
  /** Still card art (16:9). */
  image: string;
  /** Shows a "WIP" tag on the cover. */
  wip?: boolean;
  /** Plays over the cover while the card is hovered or keyboard-focused. */
  Preview?: React.FC<{ active: boolean }>;
};

export const HIGHLIGHTED_PROJECTS: HighlightedProject[] = [
  {
    title: 'General Learning (YC F24)',
    description: 'Crafting edtech experiences for 1,500,000+ learners',
    href: '/generallearning',
    tint: 'var(--color-highlight-general-learning)',
    image: '/images/optimized/home/highlight-general-learning-v3.webp',
    Preview: GeneralLearningPreview,
  },
  {
    title: 'Prettify Minerva',
    description: 'Shipping a browser extension improving McGill’s central information portal・200+ WAU',
    href: '/prettify-minerva',
    tint: 'var(--color-highlight-prettify-minerva)',
    image: '/images/optimized/home/highlight-prettify-minerva-v2.webp',
    Preview: PrettifyMinervaPreview,
  },
  {
    title: 'Claude Builder Club',
    description: 'Designing McGill University’s premier AI hackathon',
    href: '/claudebuilderclub',
    tint: 'var(--color-highlight-cbc)',
    image: '/images/optimized/home/highlight-cbc-hacks-v2.webp',
    wip: true,
    Preview: ClaudeBuilderClubPreview,
  },
  {
    title: 'McGill Chinese Students’ Society',
    description: 'Website and graphics during a very chinese time of my life',
    href: '/mcss',
    tint: 'var(--color-highlight-mcss)',
    image: '/images/optimized/home/highlight-mcss-v3.webp',
    Preview: McssPreview,
  },
];

export const ProjectCard: React.FC<{ project: HighlightedProject; priority: boolean }> = ({
  project,
  priority,
}) => {
  const { title, description, href, tint, image, wip, Preview } = project;
  const external = href.startsWith('http');

  const [previewing, setPreviewing] = React.useState(false);
  const previewHandlers = Preview
    ? {
        // Touch taps should follow the link straight away, not start a preview.
        onPointerEnter: (event: React.PointerEvent) => {
          if (event.pointerType !== 'touch') setPreviewing(true);
        },
        onPointerLeave: () => setPreviewing(false),
        onFocus: (event: React.FocusEvent) => {
          if (event.target.matches(':focus-visible')) setPreviewing(true);
        },
        onBlur: () => setPreviewing(false),
      }
    : {};

  const content = (
    <>
      {/* Tinted surface that grows out around the whole card on hover. */}
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-3 -z-10 scale-95 rounded-2xl opacity-0 transition duration-hover ease-soft group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100 motion-reduce:scale-100 motion-reduce:transition-none"
        style={{ backgroundColor: tint }}
      />
      <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-surface-2">
        <Image
          src={image}
          alt=""
          fill
          priority={priority}
          sizes="(max-width: 559px) 100vw, (max-width: 1279px) 50vw, 632px"
          className="pointer-events-none select-none object-cover"
        />
        {/* Sits under the preview, so the video covers it while it plays. */}
        {wip && (
          <span className="pointer-events-none absolute right-2 top-2 rounded-[6px] bg-[#FFC000]/50 backdrop-blur-md px-2 py-1 text-xs font-medium leading-none text-[#18181b] md:right-3 md:top-3">
            <abbr title="Work in progress" className="no-underline">
              WIP
            </abbr>
          </span>
        )}
        {Preview && <Preview active={previewing} />}
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="type-paragraph text-[color:color-mix(in_srgb,var(--color-text)_90%,transparent)]">{title}</h3>
        <p className="text-sm font-medium text-[color:color-mix(in_srgb,var(--color-text)_60%,transparent)]">{description}</p>
      </div>
    </>
  );

  // The ring sits on the edge of the tinted surface.
  const className =
    'group relative isolate flex h-full w-full flex-col gap-3 rounded-lg focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[10px] focus-visible:outline-focus-outline';

  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...previewHandlers}>
      {content}
    </a>
  ) : (
    <Link href={href} className={className} {...previewHandlers}>
      {content}
    </Link>
  );
};

export const HighlightedProjectsSection: React.FC<{ visible?: boolean }> = ({ visible = false }) => {
  const prefersReducedMotion = useReducedMotion();
  const revealProps = getPopdownRevealProps(visible, 0, prefersReducedMotion);

  return (
    <section className="w-full pt-2 pb-12 md:pt-4 md:pb-20" aria-labelledby="selected-work-heading">
      <h2 id="selected-work-heading" className="sr-only">Selected work</h2>
      <ul
        className={cn('grid grid-cols-1 gap-x-6 gap-y-8 min-[560px]:grid-cols-2', revealProps.className)}
        style={revealProps.style}
      >
        {HIGHLIGHTED_PROJECTS.map((project, index) => (
          <li key={project.title}>
            <ProjectCard project={project} priority={index < 2} />
          </li>
        ))}
      </ul>
    </section>
  );
};
