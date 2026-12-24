import type { Metadata } from 'next';
import { CaseStudyLayout } from '@/src/components/layout/CaseStudyLayout';
import {
  BrandContext,
  DojoShowcase,
  JetpacksShowcase,
  ProjectHeading,
  Reflection,
  SideQuest,
  WeeklyEmail,
} from '@/src/components/ui/GeneralLearningSections';
import { OnePrepTouchpoints } from '@/src/components/ui/OnePrepTouchpoints';

export const metadata: Metadata = {
  title: 'General Learning',
  description: 'Design internship work at General Learning (YC F24).',
  alternates: {
    canonical: '/generallearning',
  },
};

const OVERVIEW = (
  <p>
    I interned at General Learning (YC F24) from June 1 to August 30, 2026, designing for 1,500,000+ learners across
    OnePrep, RevisionDojo and Genie. My work ranged from product screens to
    mascots, icons and motion.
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
      meta={{ role: 'Design & Creative' }}
      websiteUrl="https://www.generallearning.com/"
    >
      <span data-overview="Context" />
      <BrandContext title="Context" />

      <span data-overview="OnePrep" />
      <ProjectHeading title="OnePrep">
        To improve retention, I worked on three moments that bring a student back: the first open, the reminder ask and
        the weekly email.
      </ProjectHeading>
      <OnePrepTouchpoints />
      <WeeklyEmail title="There was a lot to show" />

      <span data-overview="Jetpacks" />
      <ProjectHeading title="Jetpacks">
        I led the mascot design for an AI study workspace. The chicken had to read at icon size, still be expressive,
        and hold up across the logo, the product and the plans page.
      </ProjectHeading>
      <JetpacksShowcase title="Jetpacks mascot" />

      <span data-overview="RevisionDojo" />
      <ProjectHeading title="RevisionDojo">
        I helped craft 50+ icons and badges in one illustration style, with light and dark versions, and animated some
        of them in Rive.
      </ProjectHeading>
      <DojoShowcase title="RevisionDojo icons" />

      <span data-overview="Side quests" />
      <SideQuest title="Side quests" />

      <span data-overview="Reflection" />
      <Reflection title="Reflection" />
    </CaseStudyLayout>
  );
}
