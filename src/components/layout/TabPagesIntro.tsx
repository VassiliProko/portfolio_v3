'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { HomeIntroSection } from '@/src/components/ui/HomeIntroSection';
import { isTabPage } from '@/src/components/ui/PillNav';

/** Bio and tabs. Lives in the root layout so it stays mounted, and still, between its pages. */
export function TabPagesIntro() {
  return isTabPage(usePathname()) ? <HomeIntroSection /> : null;
}
