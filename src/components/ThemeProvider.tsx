'use client';

import React, { useLayoutEffect } from 'react';
import {
  applyTheme,
  resolveTheme,
  THEME_STORAGE_KEY,
} from '@/src/utils/theme';

/**
 * Re-applies the resolved theme after hydration so React cannot leave a stale
 * light/dark class, and keeps the choice in sync across tabs.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  useLayoutEffect(() => {
    applyTheme(resolveTheme(), { animate: false });

    const onStorage = (event: StorageEvent) => {
      if (event.key === THEME_STORAGE_KEY) {
        applyTheme(resolveTheme(), { animate: false });
      }
    };
    window.addEventListener('storage', onStorage);

    return () => {
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  return children;
}
