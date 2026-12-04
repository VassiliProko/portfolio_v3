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
import { PopdownReveal, POPDOWN_REVEAL_STAGGER_MS, useMountPopdownReveal } from '@/src/components/ui/PopdownReveal';
import { PageIntro, PAGE_INTRO_TEXT_CLASS } from '@/src/components/ui/PageIntro';
import { playgroundArtworks } from '@/src/constants/playground';

const tileClass = 'aspect-square overflow-hidden rounded-lg bg-surface-1';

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
      <section aria-label="Artwork" className="grid grid-cols-2 gap-4 pb-12 pt-2 md:grid-cols-3 md:pb-20 md:pt-4 lg:grid-cols-4">
        {playgroundArtworks.map((artwork, index) => (
          <PopdownReveal key={artwork.src} reveal={revealed} delayMs={(index + 1) * POPDOWN_REVEAL_STAGGER_MS}>
            <HoverSurface hoverTitle={artwork.name} className={tileClass}>
              <button
                type="button"
                className="flex size-full cursor-zoom-in items-center justify-center p-[10%] focus-visible:outline-offset-[-3px] focus-visible:outline-focus-outline"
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
                    className="aspect-square w-full rounded-[calc(var(--radius)/2)] object-contain"
                  />
                ) : (
                  <Image src={artwork.src} alt={artwork.name} width={artwork.width} height={artwork.height}
                  className="h-auto max-h-full w-auto max-w-full rounded-[calc(var(--radius)/2)] object-contain"
                  sizes="(min-width: 1024px) 20vw, (min-width: 768px) 27vw, 40vw" />
                )}
              </button>
            </HoverSurface>
          </PopdownReveal>
        ))}
        <ImagePreview stableGalleryFrame items={playgroundArtworks} activeIndex={activeIndex} onActiveIndexChange={setActiveIndex}
          open={open} onClose={() => setOpen(false)} originRect={originRect} />
      </section>
    </>
  );
}
