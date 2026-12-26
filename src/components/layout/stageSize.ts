'use client';

import React from 'react';

/** True when the preview is drawn about twice as large as on a home page card. */
export const LargeStageContext = React.createContext(false);

/** Image `sizes` for a preview: what a card needs, doubled on a large stage. */
export function useStageSizes() {
  const large = React.useContext(LargeStageContext);
  return (px: number, card = `${px}px`) => (large ? `(max-width: 767px) ${px}px, ${px * 2}px` : card);
}
