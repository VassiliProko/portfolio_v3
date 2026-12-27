import type { Metadata } from 'next';
import { PAGES } from '@/src/constants/pages';
import { pageMetadata } from '@/src/utils/page-metadata';
import ArtworkGrid from './ArtworkGrid';

export const metadata: Metadata = pageMetadata(PAGES.play);

export default function PlayPage() {
  return <ArtworkGrid />;
}
