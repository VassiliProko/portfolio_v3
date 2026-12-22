import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HomepageDevClient } from './HomepageDevClient';

export const metadata: Metadata = {
  title: 'Homepage dev',
  robots: { index: false, follow: false },
};

/** Local tool for tuning the homepage hover previews; not available in production. */
export default function HomepageDevPage() {
  if (process.env.NODE_ENV === 'production') notFound();
  return <HomepageDevClient />;
}
