'use client';

import React, { useSyncExternalStore } from 'react';
import { Moon, Sun } from '@phosphor-icons/react';
import { cn } from '@/src/utils/cn';
import {
  getServerThemeSnapshot,
  getThemeSnapshot,
  setStoredTheme,
  subscribeTheme,
  type Theme,
} from '@/src/utils/theme';

type ThemeToggleProps = {
  className?: string;
};

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className }) => {
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);

  const toggleTheme = () => {
    const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark';
    setStoredTheme(nextTheme);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      className={cn(
        'theme-toggle flex items-center justify-center size-11 rounded-xl text-[var(--color-text-subtle)] transition-colors duration-medium ease-move hover:text-[var(--color-text)] motion-reduce:transition-none focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-focus-outline',
        className,
      )}
    >
      {theme === 'dark' ? (
        <Sun size={20} weight="fill" aria-hidden />
      ) : (
        <Moon size={20} weight="fill" aria-hidden />
      )}
    </button>
  );
};
