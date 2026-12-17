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

const tileClass = 'overflow-hidden rounded-lg bg-surface-1';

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
      <section aria-label="Artwork" className="flex flex-col gap-4 min-[560px]:grid min-[560px]:grid-cols-2 min-[560px]:items-start pb-12 pt-2 md:pb-20 md:pt-4">
        {[0, 1].map((column) => (
          <div key={column} className="contents min-[560px]:flex min-[560px]:flex-col min-[560px]:gap-4">
            {playgroundArtworks.map((artwork, index) => {
              if (index % 2 !== column) return null;
              return (
                <div key={artwork.src} style={{ order: index }}>
                <PopdownReveal reveal={revealed} delayMs={(index + 1) * POPDOWN_REVEAL_STAGGER_MS}>
                  <HoverSurface hoverTitle={artwork.name} className={tileClass}>
                    <button
                      type="button"
                      className="block w-full cursor-zoom-in focus-visible:outline-offset-[-3px] focus-visible:outline-focus-outline"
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
                          className="block aspect-square w-full object-cover"
                        />
                      ) : (
                        <Image src={artwork.src} alt={artwork.name} width={artwork.width} height={artwork.height}
                          className="block h-auto w-full"
                          sizes="(min-width: 1280px) 600px, (min-width: 560px) 50vw, 100vw" />
                      )}
                    </button>
                  </HoverSurface>
                </PopdownReveal>
                </div>
              );
            })}
          </div>
        ))}
        <ImagePreview stableGalleryFrame items={playgroundArtworks} activeIndex={activeIndex} onActiveIndexChange={setActiveIndex}
          open={open} onClose={() => setOpen(false)} originRect={originRect} />
      </section>
    </>
  );
}
