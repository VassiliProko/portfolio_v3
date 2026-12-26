import { cn } from '@/src/utils/cn';

/** A band of slanted stripes, like the tape around something still being built. */
function Stripes() {
  return (
    <div
      aria-hidden
      className="h-4 w-full flex-none md:h-6"
      style={{
        background: 'repeating-linear-gradient(-45deg, var(--color-surface-2) 0 10px, transparent 10px 20px)',
      }}
    />
  );
}

/** One per corner, each turned a little differently, as if tightened by hand. */
const BOLTS = [
  'left-3 top-3 rotate-[25deg] md:left-5 md:top-5',
  'right-3 top-3 -rotate-[50deg] md:right-5 md:top-5',
  'bottom-3 left-3 -rotate-[20deg] md:bottom-5 md:left-5',
  'bottom-3 right-3 rotate-[70deg] md:bottom-5 md:right-5',
];

/** Stands in for the part of a case study that isn't written yet. */
export function WipTile() {
  return (
    <div className="flex aspect-[2/1] w-full flex-col overflow-hidden rounded-[8px] bg-surface-1 sm:aspect-[3/1]">
      <Stripes />
      <div className="relative flex flex-1 items-center justify-center">
        {BOLTS.map((position) => (
          <svg key={position} aria-hidden viewBox="0 0 20 20" className={cn('absolute size-3.5 md:size-5', position)}>
            <circle cx="10" cy="10" r="10" className="fill-[var(--color-surface-3)]" />
            <path d="M4.5 10h11" strokeWidth="2.5" strokeLinecap="round" className="stroke-[var(--color-surface-1)]" />
          </svg>
        ))}
        <p className="m-0 font-sans text-[clamp(2rem,6vw,4rem)] font-medium leading-none !text-[color:color-mix(in_srgb,var(--color-text-muted)_50%,var(--color-surface-1))]">
          <abbr title="Work in progress" className="no-underline">
            WIP
          </abbr>
        </p>
      </div>
      <Stripes />
    </div>
  );
}
