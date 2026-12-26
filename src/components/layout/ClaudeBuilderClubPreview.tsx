import { VideoHoverPreview } from '@/src/components/layout/VideoHoverPreview';

/** A card-sized copy of the website video on the case study, cut to open right as the zoom starts. */
export const ClaudeBuilderClubPreview: React.FC<{ active: boolean }> = ({ active }) => (
  <VideoHoverPreview src="/other/cbc-website-hover.mp4" active={active} fadeIn speed={1.25} />
);
