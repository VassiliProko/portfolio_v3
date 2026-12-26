import type { ImagePreviewItem } from '@/src/components/ui/ImagePreview';

export const YINLIN_IMAGE_PREVIEW: ImagePreviewItem = {
  src: '/images/optimized/playground/yinlin-preview.jpg',
  name: 'Yinlin Illustration',
  description: 'Fanart of a Wuthering Waves character',
  width: 1186,
  height: 661,
  captionTone: 'on-dark',
};

export const DISCORD_SNOWSGIVING_IMAGE_PREVIEW: ImagePreviewItem = {
  src: '/images/optimized/playground/discord-snowsgiving-preview.webp',
  name: 'Discord Snowsgiving',
  description:
    'I won the Best Digital Art Prize (1 of 5 category winners) at Discord Snowsgiving for the "Draw a Wumpus" theme.',
  width: 1200,
  height: 675,
};

export const playgroundArtworks: ImagePreviewItem[] = [
  {
    src: '/images/optimized/home/oasis-preview.webp',
    name: 'macOS visual workspace',
    description: 'A visual workspace that renders markdown files for displaying design and art inspiration',
    width: 1920,
    height: 1080,
  },
  YINLIN_IMAGE_PREVIEW,
  DISCORD_SNOWSGIVING_IMAGE_PREVIEW,
  {
    src: '/images/optimized/playground/hkustdb-tee-gradient.webp',
    name: 'HKUST Dragon Boat Tee',
    description: 'The HKUSTDB design on a washed tee',
    width: 2240,
    height: 2800,
  },
  {
    src: '/images/optimized/playground/bear.webp',
    name: 'Bear',
    description: 'Digital illustration',
    width: 2160,
    height: 1215,
  },
  {
    src: '/images/optimized/playground/wet-reef.webp',
    name: 'Wet Reef',
    description: 'Digital illustration',
    width: 2160,
    height: 1215,
  },
  {
    src: '/images/optimized/playground/heart.webp',
    name: 'Heart',
    description: 'our hearts beat on',
    width: 2160,
    height: 2160,
    video: {
      sources: [
        { src: '/other/heart.webm', type: 'video/webm' },
        { src: '/other/heart.mp4', type: 'video/mp4' },
      ],
    },
  },
  {
    src: '/images/optimized/playground/mus-website.webp',
    name: 'MUS Website',
    description: 'A landing page concept for MUS',
    width: 1440,
    height: 1042,
  },
  {
    src: '/images/optimized/playground/north-pole.webp',
    name: 'North Pole',
    description: 'Digital illustration',
    width: 2160,
    height: 1215,
  },
];
