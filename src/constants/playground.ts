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
  src: '/images/optimized/playground/discord-snowsgiving-preview.jpg',
  name: 'Discord Snowsgiving',
  description:
    'I won the Best Digital Art Prize (1 of 5 category winners) at Discord Snowsgiving for the "Draw a Wumpus" theme.',
  width: 1200,
  height: 675,
};

export const playgroundArtworks: ImagePreviewItem[] = [
  YINLIN_IMAGE_PREVIEW,
  DISCORD_SNOWSGIVING_IMAGE_PREVIEW,
  {
    src: '/images/optimized/playground/hkustdb-merch.webp',
    name: 'HKUST Dragon Boat',
    description: 'A dragon framed by waves beneath brush lettering for the 2026–2027 “One Boat One Heart” design.',
    width: 1728,
    height: 2160,
  },
  {
    src: '/images/optimized/playground/bear.webp',
    name: 'Bear',
    description: 'A bear walks beside a stream beneath a pink flowering tree.',
    width: 2160,
    height: 1215,
  },
  {
    src: '/images/optimized/playground/mcss-membership-card.webp',
    name: 'MCSS Membership Card',
    description: 'Membership card artwork for MCSS.',
    width: 2160,
    height: 1620,
  },
  {
    src: '/images/optimized/playground/north-pole.webp',
    name: 'North Pole',
    description: 'Digital illustration.',
    width: 2160,
    height: 1215,
  },
  {
    src: '/images/optimized/playground/wet-reef.webp',
    name: 'Wet Reef',
    description: 'Digital illustration.',
    width: 2160,
    height: 1215,
  },
  {
    src: '/images/optimized/playground/heart.webp',
    name: 'Heart',
    description: 'An animated digital painting exploring the submission of our lives on a heartbeat.',
    width: 2160,
    height: 2160,
    video: {
      sources: [
        { src: '/other/heart.webm', type: 'video/webm' },
        { src: '/other/heart.mp4', type: 'video/mp4' },
      ],
    },
  },
];
