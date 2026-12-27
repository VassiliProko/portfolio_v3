import type { Metadata } from 'next';
import { JsonLd } from '@/src/components/JsonLd';
import { PAGES } from '@/src/constants/pages';
import { caseStudyJsonLd, pageMetadata } from '@/src/utils/page-metadata';
import { CaseStudyLayout } from '@/src/components/layout/CaseStudyLayout';
import { CodeTag } from '@/src/components/ui/CodeTag';
import { GeneralLearningReel } from '@/src/components/ui/GeneralLearningReel';
import {
  BrandContext,
  BrandMotionShowcase,
  DojoShowcase,
  JetpacksShowcase,
  Reflection,
  SideQuest,
  WeeklyEmail,
} from '@/src/components/ui/GeneralLearningSections';
import { MoreProjects } from '@/src/components/layout/MoreProjects';
import { ProjectHeading } from '@/src/components/ui/CaseStudySection';
import { OnePrepTouchpoints } from '@/src/components/ui/OnePrepTouchpoints';
import { RetentionLeak } from '@/src/components/ui/RetentionLeak';

export const metadata: Metadata = pageMetadata(PAGES.generalLearning);

const generalLearningJsonLd = caseStudyJsonLd(PAGES.generalLearning, {
  name: 'Design at General Learning',
  keywords: ['product design', 'illustration', 'animation', 'mascot design', 'icon design', 'edtech'],
  about: { '@type': 'Organization', name: 'General Learning', url: 'https://www.generallearning.com/' },
});

const OVERVIEW = (
  <p>
    At General Learning (YC F24), I worked closely with the CTO and software engineers to design product UI, animations
    and mascot-led graphics across OnePrep, RevisionDojo and MathsGenie, used by 1,500,000+ students. My work ranged
    from bringing students back to OnePrep to leading the mascot for Jetpacks, a new brand.
  </p>
);

export default function GeneralLearningCaseStudyPage() {
  return (
    <>
      <JsonLd data={generalLearningJsonLd} />
      <CaseStudyLayout
        title="General Learning"
        heroImageSrc="/images/optimized/home/highlight-general-learning-v3.webp"
        heroImageAlt="General Learning"
        heroImageWidth={2880}
        heroImageHeight={1620}
        overview={OVERVIEW}
        meta={{
          role: 'Design Intern',
          skills: 'Product Design, Illustration & Animation',
          time: 'Summer 2026',
          location: 'Hong Kong',
        }}
        websiteUrl="https://www.generallearning.com/"
      >
        <GeneralLearningReel title="Showcase" />

        <BrandContext title="Brands" />

        <ProjectHeading title="Bringing students back">
          Students only improve if they keep practicing, so retention was one of the biggest problems I worked on at OnePrep. I
          focused on three moments where students drop off and designed something for each. All three shipped.
        </ProjectHeading>
        <RetentionLeak />
        <OnePrepTouchpoints />
        <WeeklyEmail title="Weekly email" />

        <ProjectHeading title="Designing a new brand">
          I led the mascot design for Jetpacks, an AI study workspace that needed to stand out among a growing number of AI study
          tools. We needed a mascot that students could recognize instantly: hence a chicken with jetpacks. It’s simple enough to
          read at icon size, and expressive enough to carry the product. I also wanted it to belong with our other mascots and
          still have its own personality. It also grows up, from an egg to a chick to a pilot with a headset, just as students
          grow into college and beyond.
        </ProjectHeading>
        <JetpacksShowcase title="Jetpacks mascot" />

        <ProjectHeading title="Icons, badges and animation">
          I helped craft 50+ RevisionDojo icons and badges. As the library grew, each icon had to be easy to tell apart but still
          look like part of the same family, so they share the same proportions, stroke widths and Tailwind-based colors. Each
          main icon comes in four versions: <CodeTag>light</CodeTag>,{' '}
          <CodeTag>light-tinted</CodeTag>, <CodeTag>dark</CodeTag> and <CodeTag>dark-tinted</CodeTag>. I also animated
          some pieces in Rive.
        </ProjectHeading>
        <DojoShowcase title="RevisionDojo icons" />
        <BrandMotionShowcase title="Pro as a gift" />

        <SideQuest title="Lil side quest" />

        <Reflection title="Reflection" />

        <MoreProjects title="See more" current="/generallearning" />
      </CaseStudyLayout>
    </>
  );
}
