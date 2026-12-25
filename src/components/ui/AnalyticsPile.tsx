'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/src/utils/cn';
import styles from './GeneralLearningSections.module.css';

const ASSETS = '/images/optimized/generallearning/analytics';

const SIZES = {
  activity: [1440, 609],
  'english-accuracy': [1008, 420],
  'english-topics': [1440, 535],
  'days-until-exam': [358, 200],
  'goal-score': [358, 200],
  'time-left': [768, 304],
  'time-split': [944, 540],
  topic: [1440, 486],
  totals: [1440, 186],
  'week-streak': [1002, 548],
} as const;

type Card = { name: keyof typeof SIZES; left: number; top: number; width: number; rotate: number };

/**
 * Three depths: a faded row around the edges, a layer a step back, and the cards up front.
 * Position and width are shares of the 16:9 board.
 */
const FAR: Card[] = [
  { name: 'activity', left: -9, top: -6, width: 30, rotate: -8 },
  { name: 'week-streak', left: 85, top: 57, width: 21, rotate: 9 },
  { name: 'english-accuracy', left: -5, top: 82, width: 23, rotate: 7 },
  { name: 'totals', left: 36, top: 90, width: 36, rotate: -3 },
  { name: 'topic', left: 75, top: 86, width: 30, rotate: -7 },
];
const MIDDLE: Card[] = [
  { name: 'totals', left: 38, top: 8, width: 38, rotate: 1.5 },
  { name: 'time-left', left: 78, top: 5, width: 19, rotate: -5 },
  { name: 'time-split', left: 74, top: 27, width: 24, rotate: 4 },
  { name: 'english-topics', left: -5, top: 43, width: 33, rotate: 4 },
  { name: 'topic', left: 15, top: 68, width: 35, rotate: -3 },
];
const FRONT: Card[] = [
  { name: 'activity', left: 27, top: 30, width: 46, rotate: -1.5 },
  { name: 'week-streak', left: 6, top: 16, width: 21, rotate: -5 },
  { name: 'goal-score', left: 25, top: 10, width: 11, rotate: 6 },
  { name: 'english-accuracy', left: 66, top: 63, width: 26, rotate: 3 },
  { name: 'days-until-exam', left: 52, top: 73, width: 11, rotate: -6 },
];

function CardImage({ card }: { card: Card }) {
  const [width, height] = SIZES[card.name];
  return (
    <Image
      src={`${ASSETS}/${card.name}.webp`}
      alt=""
      width={width}
      height={height}
      sizes="(max-width: 768px) 80vw, 540px"
      draggable={false}
      className="block h-auto w-full select-none"
      style={{ rotate: `${card.rotate}deg` }}
    />
  );
}

const place = (card: Card) => ({ left: `${card.left}%`, top: `${card.top}%`, width: `${card.width}%` });

/** A card that can be shoved or flung, and drifts back home. It keeps its layer while it moves. */
function PushableCard({ card, index, className }: { card: Card; index: number; className: string }) {
  const still = Boolean(useReducedMotion());

  return (
    <motion.div
      className="absolute cursor-grab active:cursor-grabbing"
      // Sideways swipes push a card on touch screens; up and down still scrolls the page.
      style={{ ...place(card), touchAction: 'pan-y' }}
      drag={!still}
      dragSnapToOrigin
      dragElastic={1}
      dragTransition={{ bounceStiffness: 220, bounceDamping: 22 }}
      whileHover={still ? undefined : { scale: 1.03 }}
      whileDrag={{ scale: 1.06 }}
    >
      <div
        className={cn(styles.floating, className)}
        style={{ animationDelay: `${index * -1.3}s`, animationDuration: `${5 + (index % 4)}s` }}
      >
        <CardImage card={card} />
      </div>
    </motion.div>
  );
}

/** A few of the things tracked, stacked in depth. */
export function AnalyticsPile() {
  return (
    <div
      role="img"
      aria-label="Analytics cards at different depths: activity, streaks, accuracy, totals, timing and weak topics"
      className="relative aspect-square w-full overflow-hidden rounded-[8px] bg-surface-1 md:aspect-video"
    >
      {/* Wider than the frame on narrow screens, so the cards stay readable and run off the sides. */}
      <div className="absolute left-1/2 top-0 isolate aspect-video h-full -translate-x-1/2">
        {FAR.map((card) => (
          <div key={card.name} className="absolute opacity-45" style={place(card)}>
            <CardImage card={card} />
          </div>
        ))}
        {MIDDLE.map((card, index) => (
          <PushableCard key={card.name} card={card} index={index + FRONT.length} className={styles.middleCard} />
        ))}
        {FRONT.map((card, index) => (
          <PushableCard key={card.name} card={card} index={index} className={styles.frontCard} />
        ))}
      </div>
    </div>
  );
}
