'use client';

import React from 'react';

/** An in-page link that glides to its section. The rest of the site keeps the browser's instant jumps. */
export function SmoothAnchor({ href, onClick, ...props }: React.ComponentProps<'a'> & { href: `#${string}` }) {
  return (
    <a
      {...props}
      href={href}
      onClick={(event) => {
        onClick?.(event);
        const target = document.getElementById(href.slice(1));
        // Leave new-tab and other modified clicks to the browser.
        if (!target || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

        event.preventDefault();
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
        window.history.pushState(null, '', href);
      }}
    />
  );
}
