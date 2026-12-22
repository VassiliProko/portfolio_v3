'use client';

import React from 'react';
import Image from 'next/image';
import { DialTimeline, useDialTimeline } from 'dialkit';
import 'dialkit/styles.css';
import { useMotionValue } from 'motion/react';
import { GeneralLearningStage } from '@/src/components/layout/GeneralLearningPreview';
import { HIGHLIGHTED_PROJECTS } from '@/src/components/layout/HighlightedProjectsSection';
import {
  GENERAL_LEARNING_TIMING as DEFAULTS,
  timingEnd,
  type Ease,
  type FadeClip,
  type GeneralLearningTiming,
  type PopClip,
} from '@/src/components/layout/previewTiming';
import { cn } from '@/src/utils/cn';

type Project = (typeof HIGHLIGHTED_PROJECTS)[number];
/** `at` is when the screen starts arriving; `rest` is a moment where it is fully shown. */
type Screen = { name: string; at: number; rest: number };

const fadeConfig = ({ at, duration, ease }: FadeClip) => ({
  at,
  duration,
  from: { progress: 0 },
  to: { progress: 1 },
  transition: { type: 'easing' as const, duration, ease },
});

const popConfig = ({ at, duration, bounce }: PopClip) => ({
  at,
  duration,
  from: { scale: 0 },
  to: { scale: 1 },
  transition: { type: 'spring' as const, visualDuration: duration / 2, bounce },
});

/** Reads an edited clip back, keeping the default curve if the editor switched curve type. */
const readFade = (clip: { at: number; duration: number; transition?: object }, fallback: FadeClip): FadeClip => ({
  at: clip.at,
  duration: clip.duration,
  ease: (clip.transition && 'ease' in clip.transition ? clip.transition.ease : fallback.ease) as Ease,
});

const readPop = (clip: { at: number; duration: number; transition?: object }, fallback: PopClip): PopClip => ({
  at: clip.at,
  duration: clip.duration,
  bounce: (clip.transition && 'bounce' in clip.transition ? clip.transition.bounce : fallback.bounce) as number,
});

const Stage: React.FC<{ image: string; children?: React.ReactNode }> = ({ image, children }) => (
  <div className="relative aspect-video w-full max-w-[480px] overflow-hidden rounded-lg bg-surface-2">
    <Image src={image} alt="" fill sizes="(max-width: 900px) 100vw, 900px" className="object-cover" priority />
    {children}
  </div>
);

const ScreenList: React.FC<{ screens: Screen[]; time: number; onSelect: (at: number) => void }> = ({
  screens,
  time,
  onSelect,
}) => {
  const current = screens.reduce((found, screen, index) => (time >= screen.at ? index : found), 0);

  return (
    <ol className="flex flex-wrap gap-2">
      {screens.map((screen, index) => (
        <li key={screen.name}>
          <button
            type="button"
            onClick={() => onSelect(screen.rest)}
            aria-current={index === current}
            className={cn(
              'rounded-md border px-3 py-2 text-left text-sm font-medium',
              index === current ? 'border-current' : 'border-transparent bg-surface-2',
            )}
          >
            {index + 1}. {screen.name}
            <span className="ml-2 tabular-nums opacity-60">{screen.at.toFixed(2)}s</span>
          </button>
        </li>
      ))}
    </ol>
  );
};

const GeneralLearningTimeline: React.FC<{ project: Project }> = ({ project }) => {
  const timeline = useDialTimeline(
    project.title,
    {
      duration: timingEnd(DEFAULTS),
      onboardingScreen: fadeConfig(DEFAULTS.onboardingScreen),
      phoneEnter: fadeConfig(DEFAULTS.phoneEnter),
      phoneExit: fadeConfig(DEFAULTS.phoneExit),
      masterclassScreen: fadeConfig(DEFAULTS.masterclassScreen),
      cardMorph: fadeConfig(DEFAULTS.cardMorph),
      titleEnter: fadeConfig(DEFAULTS.titleEnter),
      lessonsEnter: fadeConfig(DEFAULTS.lessonsEnter),
      cursorMove: fadeConfig(DEFAULTS.cursorMove),
      comment: fadeConfig(DEFAULTS.comment),
      giftScreen: fadeConfig(DEFAULTS.giftScreen),
      sweep: fadeConfig(DEFAULTS.sweep),
      giftZoom: fadeConfig(DEFAULTS.giftZoom),
      iconScreen: fadeConfig(DEFAULTS.iconScreen),
      icons: {
        icon1: popConfig(DEFAULTS.icons[0]),
        icon2: popConfig(DEFAULTS.icons[1]),
        icon3: popConfig(DEFAULTS.icons[2]),
        icon4: popConfig(DEFAULTS.icons[3]),
      },
      jetpacksScreen: fadeConfig(DEFAULTS.jetpacksScreen),
      outro: fadeConfig(DEFAULTS.outro),
      coverRest: DEFAULTS.coverRest,
    },
    { loop: true },
  );

  const { icon1, icon2, icon3, icon4 } = timeline.icons;
  const timing: GeneralLearningTiming = {
    iconScreen: readFade(timeline.iconScreen, DEFAULTS.iconScreen),
    icons: [icon1, icon2, icon3, icon4].map((clip, index) => readPop(clip, DEFAULTS.icons[index])),
    onboardingScreen: readFade(timeline.onboardingScreen, DEFAULTS.onboardingScreen),
    phoneEnter: readFade(timeline.phoneEnter, DEFAULTS.phoneEnter),
    phoneExit: readFade(timeline.phoneExit, DEFAULTS.phoneExit),
    masterclassScreen: readFade(timeline.masterclassScreen, DEFAULTS.masterclassScreen),
    cardMorph: readFade(timeline.cardMorph, DEFAULTS.cardMorph),
    titleEnter: readFade(timeline.titleEnter, DEFAULTS.titleEnter),
    lessonsEnter: readFade(timeline.lessonsEnter, DEFAULTS.lessonsEnter),
    cursorMove: readFade(timeline.cursorMove, DEFAULTS.cursorMove),
    comment: readFade(timeline.comment, DEFAULTS.comment),
    giftScreen: readFade(timeline.giftScreen, DEFAULTS.giftScreen),
    sweep: readFade(timeline.sweep, DEFAULTS.sweep),
    giftZoom: readFade(timeline.giftZoom, DEFAULTS.giftZoom),
    jetpacksScreen: readFade(timeline.jetpacksScreen, DEFAULTS.jetpacksScreen),
    outro: readFade(timeline.outro, DEFAULTS.outro),
    coverRest: { at: timeline.coverRest.at, duration: timeline.coverRest.duration },
  };

  const time = useMotionValue(0);
  React.useLayoutEffect(() => time.set(timeline.time), [time, timeline.time]);

  return (
    <>
      <Stage image={project.image}>
        <GeneralLearningStage time={time} timing={timing} />
      </Stage>
      <ScreenList
        time={timeline.time}
        onSelect={(rest) => {
          timeline.pause();
          timeline.seek(rest);
        }}
        screens={[
          { name: 'Cover', at: 0, rest: 0 },
          { name: 'OnePrep', at: timing.onboardingScreen.at, rest: timing.phoneExit.at },
          { name: 'Masterclass', at: timing.masterclassScreen.at, rest: timing.giftScreen.at - 0.05 },
          { name: 'Gift cards', at: timing.giftScreen.at, rest: timing.giftZoom.at - 0.05 },
          { name: 'Icons', at: timing.iconScreen.at, rest: timing.jetpacksScreen.at - 0.05 },
          { name: 'Jetpacks', at: timing.jetpacksScreen.at, rest: timing.outro.at - 0.1 },
        ]}
      />
    </>
  );
};

const CoverOnlyTimeline: React.FC<{ project: Project }> = ({ project }) => {
  const timeline = useDialTimeline(project.title, { duration: 3, cover: { at: 0, duration: 3 } }, { loop: true });

  return (
    <>
      <Stage image={project.image} />
      <ScreenList time={timeline.time} onSelect={timeline.seek} screens={[{ name: 'Cover', at: 0, rest: 0 }]} />
      <p className="text-sm opacity-60">No hover animation yet.</p>
    </>
  );
};

const SCREEN_COUNTS: Record<string, number> = { 'General Learning (YC F24)': 6 };

export const HomepageDevClient: React.FC = () => {
  const [selected, setSelected] = React.useState(0);
  const project = HIGHLIGHTED_PROJECTS[selected];
  const Timeline = project.Preview ? GeneralLearningTimeline : CoverOnlyTimeline;

  return (
    <div className="mx-auto flex w-full max-w-[900px] flex-col gap-4 px-4 pb-[360px] pt-4">
      <h1 className="type-paragraph">Homepage hover previews</h1>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Project">
        {HIGHLIGHTED_PROJECTS.map((item, index) => {
          const count = SCREEN_COUNTS[item.title] ?? 1;
          return (
            <button
              key={item.title}
              type="button"
              onClick={() => setSelected(index)}
              aria-pressed={index === selected}
              className={cn(
                'rounded-md border px-3 py-2 text-sm font-medium',
                index === selected ? 'border-current' : 'border-transparent bg-surface-2',
              )}
            >
              {item.title}
              <span className="ml-2 opacity-60">{count === 1 ? '1 screen' : `${count} screens`}</span>
            </button>
          );
        })}
      </div>
      <Timeline key={project.title} project={project} />
      <DialTimeline defaultOpen />
    </div>
  );
};
