import type { Metadata } from 'next';
import ArtworkGrid from './ArtworkGrid';

export const metadata: Metadata = {
  title: 'Playground',
  alternates: { canonical: '/play' },
};

export default function PlayPage() {
  return <ArtworkGrid />;
}
