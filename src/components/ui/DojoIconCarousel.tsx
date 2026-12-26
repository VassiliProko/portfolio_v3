import React from 'react';
import Image from 'next/image';
import { CodeTag } from '@/src/components/ui/CodeTag';
import { iconSrc } from '@/src/components/ui/dojoIcons';
import { FadeCarousel } from '@/src/components/ui/FadeCarousel';
import { cn } from '@/src/utils/cn';

/** Named like the files. The plain ones are drawn without a background, so they get a plate. */
const VERSIONS = [
  { mode: 'light', tinted: false, plate: 'bg-dojo-icons-plate-light' },
  { mode: 'light', tinted: true, plate: '' },
  { mode: 'dark', tinted: false, plate: 'bg-dojo-icons-plate-dark' },
  { mode: 'dark', tinted: true, plate: '' },
] as const;

/**
 * Shared by both slides, so every icon has the same size and place on each. Sizes are shares of the banner's
 * width (cqw), a little larger on phones.
 */
const ROW_CLASS = 'flex gap-[3cqw] sm:gap-[2.9cqw]';
const TILE_CLASS = 'relative aspect-square w-[19cqw] shrink-0 sm:w-[13.9cqw]';

const SLIDES = [
  {
    label: 'Four RevisionDojo icons: textbook, essay marker, target and flashcards',
    content: (
      <div className={ROW_CLASS}>
        {[1, 2, 3, 4].map((icon) => (
          <div key={icon} className={TILE_CLASS}>
            <Image src={`/images/optimized/home/highlight-dojo-icon-${icon}.webp`} alt="" fill sizes="160px" />
          </div>
        ))}
      </div>
    ),
  },
  {
    label: 'The exercises icon in its four versions: light, light-tinted, dark and dark-tinted',
    content: (
      <div className={ROW_CLASS}>
        {VERSIONS.map(({ mode, tinted, plate }) => (
          <div key={`${mode}-${tinted}`} className={TILE_CLASS}>
            <div className={cn('h-full w-full overflow-hidden rounded-[26%]', plate)}>
              {/* eslint-disable-next-line @next/next/no-img-element -- local SVG artwork stays crisp at every size */}
              <img src={iconSrc({ name: 'exercises', mode, tinted })} alt="" className="block h-full w-full" />
            </div>
            <span className="absolute inset-x-0 top-full flex justify-center pt-[1.5cqw]">
              <CodeTag className="bg-white/80 text-[length:2.6cqw] sm:text-[length:max(10px,1.25cqw)] leading-normal text-[#3f3f46]">
                {tinted ? `${mode}-tinted` : mode}
              </CodeTag>
            </span>
          </div>
        ))}
      </div>
    ),
  },
];

/** RevisionDojo icons fading in place on one background: four icons, then one icon's four versions. */
export function DojoIconCarousel() {
  return (
    <FadeCarousel label="RevisionDojo icons" pauseLabel="icon slides" slides={SLIDES} className="aspect-video">
      <Image
        src="/images/optimized/home/highlight-dojo-bg.webp"
        alt=""
        fill
        sizes="(max-width: 1280px) 100vw, 1100px"
        className="object-cover"
      />
    </FadeCarousel>
  );
}
