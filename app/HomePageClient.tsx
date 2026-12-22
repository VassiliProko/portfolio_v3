'use client';

import React from 'react';
import { HomeIntroSection } from '@/src/components/ui/HomeIntroSection';
import { useHomeEnterAnimation } from '@/src/contexts/HomeEnterAnimationContext';
import { useMountPopdownReveal } from '@/src/components/ui/PopdownReveal';
import { HighlightedProjectsSection } from '@/src/components/layout/HighlightedProjectsSection';

export default function HomePageClient() {
  const { introBlurReady, isReturnHomeVisit } = useHomeEnterAnimation();
  const returnReveal = useMountPopdownReveal();

  const showcaseVisible = isReturnHomeVisit ? returnReveal : introBlurReady;

  return (
    <>
      <HomeIntroSection returnReveal={returnReveal} />
      <HighlightedProjectsSection visible={showcaseVisible} />
    </>
  );
}
