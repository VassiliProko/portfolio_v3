import type { Metadata } from 'next';
import { CaseStudyLayout } from '@/src/components/layout/CaseStudyLayout';
import {
  CASE_STUDY_OVERVIEW_COLUMNS_CLASS,
  caseStudyCaptionFigureGapClass,
} from '@/src/constants/caseStudy';
import { BackgroundSafeVideo } from '@/src/components/ui/BackgroundSafeVideo';
import { CaseStudyCaption } from '@/src/components/ui/CaseStudyCaption';
import { CaseStudyImage } from '@/src/components/ui/CaseStudyImage';
import { CompareImage } from '@/src/components/ui/CompareImage';
import { PrettifyMinervaLogoLockup } from '@/src/components/ui/PrettifyMinervaLogoLockup';
import { PrettifyMinervaQuickLinksLogo } from '@/src/components/ui/PrettifyMinervaQuickLinksLogo';
import { PrettifyMinervaRedditComment } from '@/src/components/ui/PrettifyMinervaRedditComment';
import { JsonLd } from '@/src/components/JsonLd';

const prettifyMinervaJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Prettify Minerva',
  applicationCategory: 'BrowserApplication',
  operatingSystem: 'Google Chrome',
  url: 'https://www.vassiliprokopenko.com/prettify-minerva',
  description:
    'JavaScript browser extension that redesigns and modernizes McGill University’s Minerva student portal.',
  author: { '@id': 'https://www.vassiliprokopenko.com/#person' },
  mainEntityOfPage: 'https://www.vassiliprokopenko.com/prettify-minerva',
};

export const metadata: Metadata = {
  title: 'Prettify Minerva',
  description:
    "Improving the appearance of Minerva, McGill's central university portal.",
  alternates: {
    canonical: '/prettify-minerva',
  },
};

const CHROME_WEB_STORE_URL =
  'https://chromewebstore.google.com/detail/gligldkmadhkgfbomifkomimankgljji?utm_source=item-share-cb';

const PRETTIFY_MINERVA_OVERVIEW = (
  <p>
    Minerva is McGill University’s central information system, known for its outdated interface. To fix this, I redesigned the UI in Figma and turned the concept into a JavaScript browser extension that applies custom styling to the live site. What started as a Reddit post now lives on the Chrome Web Store with over 200 active users.
  </p>
);

export default function PrettifyMinervaCaseStudyPage() {
  return (
    <>
      <JsonLd data={prettifyMinervaJsonLd} />
      <CaseStudyLayout
        title="Prettify Minerva"
        heroImageSrc="/images/optimized/prettify-minerva/prettify-minerva-head.jpg"
        heroImageAlt="Prettify Minerva preview"
        overview={PRETTIFY_MINERVA_OVERVIEW}
        meta={{
          role: 'Designer / Developer',
          tools: 'Figma, JavaScript, ChatGPT',
          skills: 'UI design, Browser Extension development',
        }}
        websiteUrl={CHROME_WEB_STORE_URL}
        websiteLabel="Chrome Web Store"
        githubUrl="https://github.com/VassiliProko/prettify_minerva"
        githubLabel="Github"
      >
      <span data-overview="Before and after" />
      <CompareImage
        beforeSrc="/images/optimized/prettify-minerva/prettify-minerva-before.jpg"
        afterSrc="/images/optimized/prettify-minerva/prettify-minerva-after.jpg"
        beforeAlt="Minerva before Prettify extension"
        afterAlt="Minerva after Prettify extension"
        imageWidth={2184}
        imageHeight={1210}
      />
      <PrettifyMinervaLogoLockup />
      <span data-overview="Problem" />
      <CaseStudyImage
        src="/images/optimized/prettify-minerva/minerva-wayback-machine.png"
        alt="Archived Minerva login page via the Wayback Machine"
        width={2880}
        height={1314}
        mediaBar
        captionLabel="The Problem"
        captionClassName={CASE_STUDY_OVERVIEW_COLUMNS_CLASS}
        caption={
          <>
            <p>
              According to the Wayback Machine, Minerva has remained largely unchanged since
              the 2010s. Through my own experience using the platform and conversations with
              classmates, I saw an opportunity to reimagine Minerva. The goal was to redesign Minerva to enhance its clarity, usability, and visual
              appeal. The original interface displays dense information with limited spacing,
              small typography, and a cluttered layout, creating cognitive overload and
              hindering navigation, particularly for new users.
            </p>
          </>
        }
      />
      <span data-overview="Community response" />
      <CaseStudyImage
        src="/images/optimized/prettify-minerva/prettify-minerva-initial.webp"
        alt="Initial Minerva redesign concept with sidebar navigation"
        width={2320}
        height={1274}
        captionLabel="Community Response"
        captionClassName={CASE_STUDY_OVERVIEW_COLUMNS_CLASS}
        caption={
          <p>
            I shared this concept of Minerva on the McGill subreddit which garnered over 70k
            impressions with positive engagement. This dashboard style design was inspired from
            other McGill sites like MyCourses, McGill’s learning management system.
          </p>
        }
      />
      <PrettifyMinervaRedditComment
        quote="“Could this be developed into a Chrome extension? This is a million times better than the current interface.”"
        subtitle="A highly upvoted comment suggesting a potential browser extension solution sparked further exploration and curiosity..."
      />
      <span data-overview="Solution" />
      <CaseStudyImage
        src="/images/optimized/prettify-minerva/prettify-minerva-vscode.jpg"
        alt="VSCode Extension"
        width={2184}
        height={1207}
        mediaInset
        mediaBackground="var(--gradient-prettify-minerva-vscode)"
        captionLabel="Browser Extension Solution"
        captionClassName={CASE_STUDY_OVERVIEW_COLUMNS_CLASS}
        caption={
          <p>
            I used JavaScript to directly manipulate page content and HTML structure of the Minerva site. I also
            injected custom CSS to restyle Minerva’s interface, making the site cleaner and more
            visually appealing.
          </p>
        }
      />
      <PrettifyMinervaQuickLinksLogo />
      <CaseStudyImage
        src="/images/optimized/prettify-minerva/minerva-login-highlight.jpg"
        alt="Redesigned Minerva login with McGill header, student and guest login, and campus building"
        width={1620}
        height={1140}
      />
      <span data-overview="Results" />
      <figure
        className={`flex w-full flex-col ${caseStudyCaptionFigureGapClass('section')}`}
      >
        <div className="w-full overflow-hidden rounded-[8px] bg-surface-2">
          <BackgroundSafeVideo
            className="pointer-events-none block h-auto w-full"
            sources={[
              { src: '/other/prettify-minerva-preview.webm', type: 'video/webm' },
              { src: '/other/prettify-minerva-preview.mp4', type: 'video/mp4' },
            ]}
            poster="/images/optimized/prettify-minerva/prettify-minerva-preview-poster.jpg"
            loop
            aria-label="Prettify Minerva browser extension transformation preview"
          />
        </div>
        <CaseStudyCaption
          captionLabel="Results"
          captionClassName={CASE_STUDY_OVERVIEW_COLUMNS_CLASS}
          caption={
            <p>
              After facing a range of challenges like DOM quirks to styling messy table elements, I
              published the extension on the chrome web store. The extension has gotten over 650+
              installs and 200+ active users. It was incredibly rewarding to take an idea from an
              initial design through development and ultimately launch a real, usable product. Along
              the way, I deepened my understanding of front-end development using JavaScript, HTML,
              and CSS.
            </p>
          }
        />
      </figure>
      </CaseStudyLayout>
    </>
  );
}
