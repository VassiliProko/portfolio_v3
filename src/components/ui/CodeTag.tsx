import React from 'react';
import { cn } from '@/src/utils/cn';

/** A file or variable name inside a sentence or under a picture: small mono text on a tight background. */
export const CodeTag: React.FC<{ children: string; className?: string }> = ({ children, className }) => (
  <code
    className={cn(
      'whitespace-nowrap rounded-[4px] bg-surface-2 px-[0.4em] py-[0.15em] font-mono text-[0.8em] font-normal text-text-subtle',
      className,
    )}
  >
    {children}
  </code>
);
