import { VideoHoverPreview } from '@/src/components/layout/VideoHoverPreview';

/** Exported from the Figma Motion frame `prettify-minerva-animation-smaller` (560×315, at 3×). */
export const PrettifyMinervaPreview: React.FC<{ active: boolean }> = ({ active }) => (
  <VideoHoverPreview src="/other/prettify-minerva-hover.mp4" active={active} />
);
