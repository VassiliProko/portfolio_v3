import type { Metadata } from 'next';
import HomePageClient from '@/app/HomePageClient';
import { PAGES } from '@/src/constants/pages';
import { pageMetadata } from '@/src/utils/page-metadata';

export const metadata: Metadata = pageMetadata(PAGES.home);

export default function HomePage() {
  return <HomePageClient />;
}
