'use client';

import React from 'react';
import { BackgroundSafeVideo } from '@/src/components/ui/BackgroundSafeVideo';
import { PauseButton } from '@/src/components/ui/PauseButton';

type PausableVideoProps = Omit<React.ComponentProps<typeof BackgroundSafeVideo>, 'enabled'> & { pauseLabel: string };

/** A looping video with the pause button in its corner. */
export function PausableVideo({ pauseLabel, ...props }: PausableVideoProps) {
  const [paused, setPaused] = React.useState(false);
  return (
    <div className="group relative w-full overflow-hidden rounded-[8px]">
      <BackgroundSafeVideo {...props} enabled={!paused} />
      <PauseButton paused={paused} onToggle={() => setPaused((value) => !value)} label={pauseLabel} />
    </div>
  );
}
