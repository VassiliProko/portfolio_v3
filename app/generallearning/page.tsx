import type { Metadata } from 'next';
import { CaseStudyLayout } from '@/src/components/layout/CaseStudyLayout';
import { GeneralLearningReel } from '@/src/components/ui/GeneralLearningReel';
import {
  BrandContext,
  BrandMotionShowcase,
  DojoShowcase,
  JetpacksShowcase,
  ProjectHeading,
  Reflection,
  SideQuest,
  WeeklyEmail,
} from '@/src/components/ui/GeneralLearningSections';
import { MoreProjects } from '@/src/components/layout/MoreProjects';
import { OnePrepTouchpoints } from '@/src/components/ui/OnePrepTouchpoints';
import { RetentionLeak } from '@/src/components/ui/RetentionLeak';

export const metadata: Metadata = {
  title: 'General Learning',
  description: 'Design internship work at General Learning (YC F24).',
  alternates: {
    canonical: '/generallearning',
  },
};

const OVERVIEW = (
  <p>
    At General Learning (YC F24), I worked closely with the CTO and software engineers to design product UI, animations
    and mascot-led graphics across OnePrep, RevisionDojo and MathsGenie, used by 1,500,000+ students. I explored ways to
    improve app retention from launch screens to email reminders, while crafting visuals for product and brand.
  </p>
);

export default function GeneralLearningCaseStudyPage() {
  return (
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
        Retention was one of the biggest problems I explored at OnePrep. Students only improve if they keep practicing, so I
        explored what makes someone stay or come back. Three of those explorations stood out.
      </ProjectHeading>
      <RetentionLeak />
      <OnePrepTouchpoints />
      <WeeklyEmail title="Weekly email" />

      <ProjectHeading title="Designing a new brand">
        I led the mascot design for Jetpacks, an AI study workspace. The chicken had to read at icon size, still be expressive,
        and hold up across the logo, the product and the plans page.
      </ProjectHeading>
      <JetpacksShowcase title="Jetpacks mascot" />

      <ProjectHeading title="Icons, badges and animation">
        I helped craft 50+ RevisionDojo icons and badges in one illustration style, with light and dark versions, and animated some
        of them in Rive.
      </ProjectHeading>
      <DojoShowcase title="RevisionDojo icons" />
      <BrandMotionShowcase title="Pro as a gift" />

      <SideQuest title="Side quest" />

      <Reflection title="Reflection" />

      <MoreProjects title="See more" hrefs={['/claudebuilderclub', '/prettify-minerva']} />
    </CaseStudyLayout>
  );
}
