import type { Metadata } from 'next';

export const SITE_URL = 'https://www.vassiliprokopenko.com';
export const SITE_NAME = 'Vassili Prokopenko';
export const PERSON_ID = `${SITE_URL}/#person`;

const OG_SIZE = { width: 1200, height: 630 };

export type PageInfo = {
  /** Starts with a slash; the home page is '/'. */
  path: string;
  /** Browser tab, search results and share cards. Starts with the name. */
  title: string;
  description: string;
  /** 1200x630 share image, in `/public/images/og`. */
  image: string;
  imageAlt: string;
};

export function absoluteUrl(path: string): string {
  return path === '/' ? SITE_URL : `${SITE_URL}${path}`;
}

/** One title, description, canonical link and share card per page, so they can't disagree. */
export function pageMetadata({ path, title, description, image, imageAlt }: PageInfo): Metadata {
  const images = [{ url: image, ...OG_SIZE, alt: imageAlt }];
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    openGraph: { title, description, url: path, siteName: SITE_NAME, type: 'website', locale: 'en_US', images },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}

/** Structured data for a case study: the project, who made it, and where it sits on the site. */
export function caseStudyJsonLd(
  page: PageInfo,
  project: { name: string; keywords: string[]; sameAs?: string[] } & Record<string, unknown>,
) {
  const url = absoluteUrl(page.path);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': `${url}#project`,
        url,
        mainEntityOfPage: url,
        description: page.description,
        image: `${SITE_URL}${page.image}`,
        inLanguage: 'en',
        author: { '@id': PERSON_ID },
        ...project,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Work', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: project.name, item: url },
        ],
      },
    ],
  };
}
