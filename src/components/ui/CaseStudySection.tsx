import React from 'react';
import { CaseStudyHeading } from '@/src/components/ui/CaseStudyHeading';
import { CaseStudyText } from '@/src/components/ui/CaseStudyText';
import { sectionIdFromLabel } from '@/src/utils/section-id';

/** Tighter than the gap between case study blocks, so a section's visuals read as one set. */
export const MEDIA_GAP_CLASS = 'gap-2 md:gap-4';

/** Header with its paragraph directly underneath, starting at the left edge like the overview. */
export function SectionHeader({
  title,
  as: Tag = 'h2',
  children,
}: {
  title: string;
  as?: 'h2' | 'h3';
  children: React.ReactNode;
}) {
  return (
    <header className="flex flex-col gap-2xs">
      {Tag === 'h3' ? (
        // Sub-headings are in the text face: mono is kept for section headers.
        <h3 id={sectionIdFromLabel(title)} className="type-subheading m-0 scroll-mt-20 text-text">
          {title}
        </h3>
      ) : (
        <CaseStudyHeading title={title} />
      )}
      <CaseStudyText>{children}</CaseStudyText>
    </header>
  );
}

/** Opens a new section of a case study: lots of room above, then the header, with its visuals close below. */
export function ProjectHeading({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="pb-2xs pt-2xl md:pt-4xl">
      <SectionHeader title={title}>
        <p>{children}</p>
      </SectionHeader>
    </div>
  );
}
