'use client';

import React from 'react';
import Image from 'next/image';
import { Pause, Play } from '@phosphor-icons/react';
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useTransform } from 'motion/react';
import { cn } from '@/src/utils/cn';
import type { ImagePreviewItem } from '@/src/components/ui/ImagePreview';
import { PAUSE_BUTTON_CLASS, PAUSE_ICON_SIZE } from '@/src/components/ui/PauseButton';
import styles from './PhotoTimeline.module.css';

export type TimelinePhoto = ImagePreviewItem & {
  /** Which part of the photo the wide frame keeps, as an `object-position`. */
  position?: string;
  /** The same for its thin slice in the timeline. */
  clipPosition?: string;
};

type PhotoTimelineProps = {
  photos: TimelinePhoto[];
  /** Holds playback, for example while the preview is open. */
  paused?: boolean;
  onOpen: (index: number, image: HTMLImageElement, frame: HTMLElement) => void;
};

/** How long each photo plays. */
const SHOT_MS = 4000;
/** The line fades out at the end of the last photo and back in at the start of the first. */
const FADE_MS = 250;
/** Longest jump between two frames, so coming back to the tab doesn't skip ahead. */
const MAX_STEP_MS = 100;

/** Photos that play like a video, with a section of the timeline for each. Click or drag along it to go anywhere. */
export const PhotoTimeline: React.FC<PhotoTimelineProps> = ({ photos, paused = false, onOpen }) => {
  const frameRef = React.useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [active, setActive] = React.useState(0);
  /** Null until the button is used: then it plays, unless the visitor prefers less motion. */
  const [choice, setChoice] = React.useState<boolean | null>(null);
  const [dragging, setDragging] = React.useState(false);
  const playing = choice ?? !prefersReducedMotion;
  const running = playing && !dragging && !paused;

  /** Where playback is, in photos: 2.5 is halfway through the third. */
  const position = React.useRef(0);
  const sinceLoop = React.useRef(FADE_MS);
  const lastFrame = React.useRef<number | null>(null);
  const line = useMotionValue(0);
  const lineX = useTransform(line, (value) => `${(value / photos.length) * 100}%`);
  const lineOpacity = useMotionValue(1);

  // Keeps its own clock, as Motion caps its frame delta.
  useAnimationFrame(() => {
    const now = performance.now();
    const elapsed = Math.min(MAX_STEP_MS, now - (lastFrame.current ?? now));
    lastFrame.current = now;
    sinceLoop.current += elapsed;

    if (running) {
      position.current += elapsed / SHOT_MS;
      if (position.current >= photos.length) {
        position.current = 0;
        sinceLoop.current = 0;
      }
      setActive(Math.floor(position.current));
    }

    line.set(position.current);
    const untilLoop = (photos.length - position.current) * SHOT_MS;
    lineOpacity.set(running ? Math.min(1, sinceLoop.current / FADE_MS, untilLoop / FADE_MS) : 1);
  });

  /** Goes straight to a point in the timeline. */
  const seek = (to: number) => {
    const next = Math.min(Math.max(to, 0), photos.length - 0.001);
    position.current = next;
    line.set(next);
    setActive(Math.floor(next));
  };

  const pointAt = (event: React.PointerEvent<HTMLElement>) => {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    return ((event.clientX - left) / width) * photos.length;
  };

  const PlaybackIcon = playing ? Pause : Play;

  return (
    <div
      className={styles.root}
      role="group"
      aria-label="Photos"
      data-stopped={!playing || undefined}
    >
      <div
        ref={frameRef}
        className={cn(
          styles.frame,
          'overflow-hidden rounded-lg bg-surface-2',
          // The frame clips its button, so it carries the focus ring for it.
          'has-[>button:focus-visible]:outline has-[>button:focus-visible]:outline-2 has-[>button:focus-visible]:outline-offset-2 has-[>button:focus-visible]:outline-focus-outline',
        )}
      >
        <button
          type="button"
          aria-label={`Open ${photos[active].name} image preview`}
          className="absolute inset-0 block isolate size-full cursor-pointer border-0 bg-transparent p-0 focus:outline-none"
          onClick={(event) => {
            const image = event.currentTarget.querySelectorAll('img')[active];
            if (image && frameRef.current) onOpen(active, image, frameRef.current);
          }}
        >
          {photos.map((photo, index) => (
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt ?? photo.description}
              fill
              loading="eager"
              draggable={false}
              data-active={index === active || undefined}
              className={cn(styles.photo, 'select-none object-cover')}
              style={{ objectPosition: photo.position }}
              sizes="(min-width: 1280px) 1200px, (min-width: 640px) 100vw, 178vw"
            />
          ))}
        </button>
        <div className={cn(styles.timeline, '[--color-focus-outline:#fafafa]')}>
          <button
            type="button"
            aria-label={playing ? 'Pause photos' : 'Play photos'}
            className={cn(
              styles.playback,
              PAUSE_BUTTON_CLASS,
              'relative shrink-0 cursor-pointer border-0 p-0 opacity-50 hover:opacity-100 focus-visible:opacity-100',
            )}
            onClick={() => setChoice(!playing)}
          >
            <PlaybackIcon size={PAUSE_ICON_SIZE} weight="fill" aria-hidden />
          </button>
          <div
            className={styles.track}
            data-dragging={dragging || undefined}
            onPointerDown={(event) => {
              if (event.button !== 0 || !event.isPrimary) return;
              event.currentTarget.setPointerCapture(event.pointerId);
              setDragging(true);
              seek(pointAt(event));
            }}
            onPointerMove={(event) => {
              if (event.currentTarget.hasPointerCapture(event.pointerId)) seek(pointAt(event));
            }}
            onLostPointerCapture={() => setDragging(false)}
          >
            {photos.map((photo, index) => (
              <button
                key={photo.src}
                type="button"
                aria-label={`Show ${photo.name}`}
                aria-current={index === active || undefined}
                className={cn(styles.clip, 'min-w-0 flex-1 cursor-pointer border-0 bg-transparent focus:outline-none')}
                onClick={(event) => {
                  // From the keyboard. The track handles the pointer.
                  if (event.detail === 0) seek(index);
                }}
              >
                <span className={styles.bar}>
                  <Image
                    src={photo.src}
                    alt=""
                    fill
                    loading="eager"
                    draggable={false}
                    className="select-none object-cover"
                    style={{ objectPosition: photo.clipPosition }}
                    sizes="180px"
                  />
                </span>
              </button>
            ))}
            <motion.div className={styles.playhead} style={{ x: lineX, opacity: lineOpacity }} />
          </div>
        </div>
      </div>
    </div>
  );
};
