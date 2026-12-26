import { JetpacksWavingTile } from '@/src/components/ui/JetpacksWavingAnimation';
import { cn } from '@/src/utils/cn';

const PLANS = [
  {
    id: 'free',
    src: '/images/optimized/jetpacks/assets/jetpacks-free.svg',
    alt: 'Jetpacks Free plan illustration',
    panelClassName: 'bg-surface-1 dark:bg-jetpacks-media',
  },
  {
    id: 'pro',
    src: '/images/optimized/jetpacks/assets/jetpacks-pro.svg',
    alt: 'Jetpacks Pro plan illustration',
    panelClassName:
      'bg-[linear-gradient(105deg,#eff5f6_0%,#eaf5f8_24%,#f2eff9_50%,#e4f3f7_74%,#cde7f2_100%)] dark:bg-[linear-gradient(105deg,#27272a_0%,#282c30_28%,#2d2a32_53%,#293137_76%,#2c3840_100%)]',
  },
] as const;

/**
 * Jetpacks Free and Pro plan illustrations, side by side. With the waving chick, the two plans share one tile,
 * half each, with the chick beside it. On narrow screens they stack, shorter, so the chick's bubble has room.
 */
export function JetpacksPlanBoard({ withWavingChick = false }: { withWavingChick?: boolean }) {
  return (
    <section className="w-full" aria-label="Jetpacks Free and Pro plan illustrations">
      <div
        className={cn(
          'grid grid-cols-1 gap-2 md:gap-4',
          withWavingChick ? 'sm:grid-cols-2' : 'md:grid-cols-2',
        )}
      >
        <div className={cn(withWavingChick ? 'flex aspect-[2/1] overflow-hidden rounded-[8px] sm:aspect-square sm:flex-col' : 'contents')}>
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={cn(
                'relative flex w-full items-center justify-center overflow-hidden px-sm py-xs sm:px-lg sm:py-md',
                withWavingChick ? 'min-h-0 min-w-0 flex-1' : 'aspect-[3/2] rounded-[8px] md:px-xl md:py-lg',
                plan.panelClassName,
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- SVG brand assets; keep crisp vectors */}
              <img
                src={plan.src}
                alt={plan.alt}
                width={300}
                height={200}
                className={cn(
                  'pointer-events-none select-none object-contain',
                  withWavingChick ? 'h-full w-full max-w-[300px]' : 'h-auto w-full max-w-[300px]',
                )}
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>
        {withWavingChick && <JetpacksWavingTile talks className="aspect-[4/3] py-md sm:aspect-square md:py-lg" />}
      </div>
    </section>
  );
}
