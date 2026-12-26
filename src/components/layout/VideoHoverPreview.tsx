'use client';

import React from 'react';
import { useReducedMotion } from 'motion/react';
import { cn } from '@/src/utils/cn';
import { playVideoSafely } from '@/src/utils/playVideoSafely';

/** A beat on the cover before playing, the same as General Learning. */
const START_DELAY_MS = 500;

type VideoHoverPreviewProps = {
  src: string;
  active: boolean;
  /** Fades in over the cover, for a video that doesn't open on the same picture. */
  fadeIn?: boolean;
  /** Playback rate, where 1 is the video's own speed. */
  speed?: number;
};

/** Hover preview for a project card: plays from the start shortly after `active`, over the still cover. */
export const VideoHoverPreview: React.FC<VideoHoverPreviewProps> = ({ src, active, fadeIn = false, speed = 1 }) => {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [playing, setPlaying] = React.useState(false);
  const play = active && !prefersReducedMotion;

  React.useEffect(() => {
    const video = videoRef.current;
    if (!video || !play) return;
    video.currentTime = 0;
    video.playbackRate = speed;
    // `preload="none"`, so start fetching now and use the pause to buffer.
    video.preload = 'auto';
    const timer = window.setTimeout(() => void playVideoSafely(video), START_DELAY_MS);
    return () => {
      window.clearTimeout(timer);
      video.pause();
      setPlaying(false);
    };
  }, [play, speed]);

  return (
    <video
      ref={videoRef}
      aria-hidden
      className={cn(
        // 1px past the frame, so the cover's edges can't peek out from under it.
        'pointer-events-none absolute -inset-px h-[calc(100%+2px)] w-[calc(100%+2px)] max-w-none object-cover',
        // Stays clear until frames are running, so a slow load never flashes an empty box.
        playing ? 'opacity-100' : 'opacity-0',
        (fadeIn || !playing) && 'transition-opacity duration-300 ease-out motion-reduce:transition-none',
      )}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      onPlaying={() => setPlaying(true)}
    />
  );
};
