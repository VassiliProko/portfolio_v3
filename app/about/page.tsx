import type { Metadata } from 'next';
import AboutPageClient from '@/app/about/AboutPageClient';
import { JsonLd } from '@/src/components/JsonLd';
import { PAGES } from '@/src/constants/pages';
import { PERSON_ID, absoluteUrl, pageMetadata } from '@/src/utils/page-metadata';

const aboutJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: absoluteUrl(PAGES.about.path),
  name: PAGES.about.title,
  description: PAGES.about.description,
  mainEntity: { '@id': PERSON_ID },
};

export const metadata: Metadata = pageMetadata(PAGES.about);

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutJsonLd} />
      <AboutPageClient />
    </>
  );
}
