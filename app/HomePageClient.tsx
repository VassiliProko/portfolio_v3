'use client';

import React from 'react';
import { useHomeEnterAnimation } from '@/src/contexts/HomeEnterAnimationContext';
import { useMountPopdownReveal } from '@/src/components/ui/PopdownReveal';
import { HighlightedProjectsSection } from '@/src/components/layout/HighlightedProjectsSection';

export default function HomePageClient() {
  const { introBlurReady, isReturnHomeVisit } = useHomeEnterAnimation();
  const returnReveal = useMountPopdownReveal();

  const showcaseVisible = isReturnHomeVisit ? returnReveal : introBlurReady;

  return (
    <HighlightedProjectsSection visible={showcaseVisible} />
  );
}
