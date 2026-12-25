'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ShowcaseLoopingVideo } from '@/src/components/ui/ShowcaseLoopingVideo';
import { HoverSurface } from '@/src/components/ui/HoverMetaPill';
import {
  ImagePreview,
  getImagePreviewOriginRect,
  type ImagePreviewOriginRect,
} from '@/src/components/ui/ImagePreview';
import { PopdownReveal, useMountPopdownReveal } from '@/src/components/ui/PopdownReveal';
import { PageIntro, PAGE_INTRO_TEXT_CLASS } from '@/src/components/ui/PageIntro';
import { playgroundArtworks } from '@/src/constants/playground';
import { cn } from '@/src/utils/cn';

const tileClass = 'overflow-hidden rounded-lg bg-surface-1';

/* Six columns from sm up, one below. A row is sized so that 3 columns by 4 rows comes out 16:9. */
const bentoClass =
  'flex flex-col gap-4 sm:grid sm:grid-cols-6 sm:[--bento-gap:1rem] sm:auto-rows-[calc((((100cqw-5*var(--bento-gap))/2+2*var(--bento-gap))*0.5625-3*var(--bento-gap))/4)] lg:gap-6 lg:[--bento-gap:1.5rem]';

/** Shorter than POPDOWN_REVEAL_STAGGER_MS, so the last tile isn't waiting a second to appear. */
const TILE_STAGGER_MS = 35;

/** Tile-only crops; the preview still opens the full image. MUS is its hero with an even white edge all round. */
const TILE_IMAGES: Record<string, { src: string; width: number; height: number }> = {
  'MUS Website': { src: '/images/optimized/playground/mus-website-tile.webp', width: 1440, height: 810 },
};

/** Where each piece sits in the bento, by name. A new piece without an entry gets a half-width tile. */
const BENTO_SPANS: Record<string, string> = {
  'macOS visual workspace': 'sm:col-span-4 sm:col-start-1 sm:row-span-6 sm:row-start-1',
  'HKUST Dragon Boat Tee': 'sm:col-span-2 sm:col-start-5 sm:row-span-6 sm:row-start-1',
  'MUS Website': 'sm:col-span-3 sm:col-start-1 sm:row-span-4 sm:row-start-7',
  'Discord Snowsgiving': 'sm:col-span-3 sm:col-start-4 sm:row-span-4 sm:row-start-7',
  Heart: 'sm:col-span-2 sm:col-start-1 sm:row-span-4 sm:row-start-11',
  Bear: 'sm:col-span-4 sm:col-start-3 sm:row-span-4 sm:row-start-11',
  'Wet Reef': 'sm:col-span-4 sm:col-start-1 sm:row-span-6 sm:row-start-[15]',
  'Yinlin Illustration': 'sm:col-span-2 sm:col-start-5 sm:row-span-3 sm:row-start-[15]',
  'North Pole': 'sm:col-span-2 sm:col-start-5 sm:row-span-3 sm:row-start-[18]',
};

export default function ArtworkGrid() {
  const revealed = useMountPopdownReveal();
  const [activeIndex, setActiveIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [originRect, setOriginRect] = useState<ImagePreviewOriginRect | null>(null);

  return (
    <>
      <PageIntro label="PLAYGROUND" reveal={revealed}>
        <h1 className={PAGE_INTRO_TEXT_CLASS}>Creating with curiosity</h1>
      </PageIntro>
      <section aria-label="Artwork" className="pb-12 pt-2 [container-type:inline-size] md:pb-20 md:pt-4">
        <div className={bentoClass}>
          {playgroundArtworks.map((artwork, index) => (
            <PopdownReveal key={artwork.src} reveal={revealed} delayMs={index * TILE_STAGGER_MS}
              className={BENTO_SPANS[artwork.name] ?? 'sm:col-span-3 sm:row-span-4'}>
              <HoverSurface hoverTitle={artwork.name} className={cn(tileClass, 'sm:h-full')}>
                <button
                  type="button"
                  className="block w-full cursor-zoom-in focus-visible:outline-offset-[-3px] focus-visible:outline-focus-outline sm:h-full"
                  aria-label={`Preview ${artwork.name}`}
                  onClick={(event) => {
                    setOriginRect(getImagePreviewOriginRect(event.currentTarget.querySelector('img, video')));
                    setActiveIndex(index);
                    setOpen(true);
                  }}
                >
                  {artwork.video ? (
                    <ShowcaseLoopingVideo
                      sources={artwork.video.sources}
                      poster={artwork.src}
                      ariaLabel={artwork.name}
                      shouldPlay={!open}
                      className="block aspect-square w-full object-cover sm:aspect-auto sm:h-full"
                    />
                  ) : (
                    <Image {...(TILE_IMAGES[artwork.name] ?? { src: artwork.src, width: artwork.width, height: artwork.height })} alt={artwork.name}
                      loading="eager" fetchPriority={index < 2 ? 'high' : 'auto'}
                      className="block h-auto w-full object-cover sm:h-full"
                      sizes="(min-width: 1280px) 800px, (min-width: 640px) 66vw, 100vw" />
                  )}
                </button>
              </HoverSurface>
            </PopdownReveal>
          ))}
        </div>
        <ImagePreview stableGalleryFrame items={playgroundArtworks} activeIndex={activeIndex} onActiveIndexChange={setActiveIndex}
          open={open} onClose={() => setOpen(false)} originRect={originRect} />
      </section>
    </>
  );
}
