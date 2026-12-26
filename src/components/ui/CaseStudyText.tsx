import React from 'react';
import { CASE_STUDY_OVERVIEW_COLUMNS_CLASS } from '@/src/constants/caseStudy';
import { cn } from '@/src/utils/cn';

/** Around four lines in one column. Anything shorter would leave two stubby columns. */
const TWO_COLUMN_MIN_CHARS = 190;

/** As wide as one of the two columns. */
const ONE_COLUMN_CLASS = 'md:w-[calc(50%-2rem)]';

function textLength(node: React.ReactNode): number {
  if (typeof node === 'string' || typeof node === 'number') return String(node).length;
  if (Array.isArray(node)) return node.reduce<number>((sum, child) => sum + textLength(child), 0);
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) return textLength(node.props.children);
  return 0;
}

/**
 * Body text in a case study. On wide screens longer text flows into two columns like the overview, and
 * short text keeps to the left one. Pass a single `<p>` so it can flow.
 */
export function CaseStudyText({ children, className }: { children: React.ReactNode; className?: string }) {
  const flows = textLength(children) >= TWO_COLUMN_MIN_CHARS;

  return (
    <div
      className={cn(
        'type-paragraph text-text [&_p]:m-0',
        flows ? CASE_STUDY_OVERVIEW_COLUMNS_CLASS : ONE_COLUMN_CLASS,
        className,
      )}
    >
      {children}
    </div>
  );
}
