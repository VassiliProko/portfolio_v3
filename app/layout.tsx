import type { Metadata } from 'next';
import localFont from 'next/font/local';
import '@/src/styles/globals.css';
import { ConditionalNav } from '@/src/components/layout/ConditionalNav';
import { Footer } from '@/src/components/layout/Footer';
import { MainContentShell } from '@/src/components/layout/MainContentShell';
import { TabPagesIntro } from '@/src/components/layout/TabPagesIntro';
import { ThemeProvider } from '@/src/components/ThemeProvider';
import { ThemeScript } from '@/src/components/ThemeScript';
import { HomeEnterAnimationProvider } from '@/src/contexts/HomeEnterAnimationContext';
import { Analytics } from "@vercel/analytics/next";
import { PostHogInit } from '@/src/components/PostHogInit';
import { JsonLd } from '@/src/components/JsonLd';
import { PAGES } from '@/src/constants/pages';
import { SITE_NAME, SITE_URL } from '@/src/utils/page-metadata';
import { getLastUpdatedIso } from '@/src/utils/get-last-updated-iso';

const LAST_MODIFIED = getLastUpdatedIso();

const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: SITE_NAME,
      url: SITE_URL,
      image: `${SITE_URL}/images/optimized/about/about.jpg`,
      jobTitle: 'Designer',
      description: PAGES.about.description,
      affiliation: {
        '@type': 'CollegeOrUniversity',
        name: 'McGill University',
        sameAs: 'https://www.mcgill.ca/',
      },
      knowsAbout: ['Product design', 'Brand design', 'Graphic design', 'Illustration', 'Animation', 'Web design', 'Web development', 'Figma', 'Rive', 'JavaScript', 'Next.js'],
      award: ['HackTheEast hackathon winner', 'Discord Snowsgiving Best Digital Art Prize'],
      sameAs: ['https://www.linkedin.com/in/vassili-prokopenko', 'https://github.com/VassiliProko'],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: PAGES.home.description,
      publisher: { '@id': `${SITE_URL}/#person` },
      dateModified: LAST_MODIFIED,
    },
  ],
};

const satoshiVariable = localFont({
  src: '../public/fonts/Satoshi-Variable.ttf',
  variable: '--font-satoshi',
  display: 'swap',
  weight: '100 900',
  fallback: ['system-ui', 'sans-serif'],
});

/** Local files avoid next/font/google network fetches that can stall cold compiles. */
const oxygenMono = localFont({
  src: '../public/fonts/OxygenMono-Regular.woff2',
  variable: '--font-oxygen-mono',
  display: 'swap',
  weight: '400',
  fallback: ['ui-monospace', 'monospace'],
});

const satisfy = localFont({
  src: '../public/fonts/Satisfy-Regular.woff2',
  variable: '--font-satisfy',
  display: 'swap',
  weight: '400',
  fallback: ['cursive'],
});

// Only what every page shares. The 404 page inherits this, so nothing here should point at the home page.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // For pages without their own title, such as the 404.
  title: SITE_NAME,
  description: PAGES.home.description,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
        <JsonLd data={siteJsonLd} />
      </head>
      <body
        className={`${satoshiVariable.variable} ${oxygenMono.variable} ${satisfy.variable}`}
        suppressHydrationWarning
      >
        <ThemeProvider>
          <HomeEnterAnimationProvider>
            <ConditionalNav />
            <MainContentShell>
              <TabPagesIntro />
              <div className="flex-1">{children}</div>
              <Footer />
            </MainContentShell>
          </HomeEnterAnimationProvider>
        </ThemeProvider>
        <Analytics />
        <PostHogInit />
      </body>
    </html>
  );
}
