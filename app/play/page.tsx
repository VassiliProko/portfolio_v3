import type { Metadata } from 'next';
import ArtworkGrid from './ArtworkGrid';

export const metadata: Metadata = {
  alternates: { canonical: '/play' },
};

export default function PlayPage() {
  return <ArtworkGrid />;
}
