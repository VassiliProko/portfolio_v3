import { sectionIdFromLabel } from '@/src/utils/section-id';
import { cn } from '@/src/utils/cn';

/**
 * A section header in a case study. Every `h2` with an id is listed in the side overview under its own
 * text, so use `as="h3"` for a sub-section that shouldn't be listed.
 */
export function CaseStudyHeading({
  title,
  as: Tag = 'h2',
  className,
}: {
  title: string;
  as?: 'h2' | 'h3';
  className?: string;
}) {
  return (
    <Tag id={sectionIdFromLabel(title)} className={cn('type-label m-0 scroll-mt-20 text-text-subtle', className)}>
      {title}
    </Tag>
  );
}
