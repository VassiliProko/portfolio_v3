import { VideoHoverPreview } from '@/src/components/layout/VideoHoverPreview';

/** A card-sized copy of the website video on the case study. */
export const McssPreview: React.FC<{ active: boolean }> = ({ active }) => (
  <VideoHoverPreview src="/other/mcss-website-hover.mp4" active={active} fadeIn />
);
