import type { Metadata } from 'next';
import { CaseStudyLayout } from '@/src/components/layout/CaseStudyLayout';

export const metadata: Metadata = {
  title: 'General Learning',
  description: 'Design internship work at General Learning (YC F24).',
  alternates: {
    canonical: '/generallearning',
  },
};

const OVERVIEW = (
  <p>
    I interned as a designer at General Learning (YC F24), crafting edtech experiences for 1,500,000+ learners. The
    full case study is on its way.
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
      meta={{ role: 'Design Intern' }}
      websiteUrl="https://www.generallearning.com/"
    />
  );
}
