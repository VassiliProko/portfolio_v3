'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { useReducedMotion } from 'motion/react';
import {
  Alignment,
  EventType,
  Fit,
  Layout,
  StateMachineInputType,
  useRive,
  type Event,
  type LoopEvent,
  type Rive,
} from '@rive-app/react-canvas';
import {
  getServerThemeSnapshot,
  getThemeSnapshot,
  subscribeTheme,
} from '@/src/utils/theme';

const ONEPREP_BACKGROUND_SCALE = 1.12;

type RivePlaybackTarget =
  | { kind: 'stateMachine'; name: string }
  | { kind: 'animation'; name: string };

type ResolvedRivePlayback = {
  target: RivePlaybackTarget;
  artboard?: string;
  /** After the primary animation stops, play this once, then return to entry. */
  followUpAnimation?: string;
  /** Treat a looping follow-up as one-shot (one cycle), then restart entry. */
  followUpOneShot?: boolean;
};

/**
 * `entry-loop` — Entry+Loop / state machines (continuous).
 * `entry-then-loop-once` — Entry → Loop (one cycle) → Entry… repeating.
 */
export type ShowcaseRivePlaybackMode = 'entry-loop' | 'entry-then-loop-once';

type ShowcaseRivePreviewProps = {
  riveSrc: string;
  backgroundSrc?: string;
  backgroundScale?: number;
  ariaLabel: string;
  riveAlignment?: Alignment;
  riveOffsetY?: number;
  playbackMode?: ShowcaseRivePlaybackMode;
  /** Freezes the animation where it is. */
  paused?: boolean;
  /** Rests this long after each time through. Plays the file's first timeline by itself, not its state machine. */
  restMs?: number;
  className?: string;
};

const pickArtboardWithContent = (rive: Rive) => {
  if (rive.animationNames.length > 0 || rive.stateMachineNames.length > 0) {
    return rive.activeArtboard;
  }

  const artboard = rive.contents?.artboards?.find(
    (board) => board.animations.length > 0 || board.stateMachines.length > 0,
  );

  return artboard?.name;
};

const resolveEntryLoopTarget = (rive: Rive): RivePlaybackTarget | null => {
  const stateMachineNames = rive.stateMachineNames;
  const animationNames = rive.animationNames;

  const entryLoopAnimation = animationNames.find(
    (name) => /entry/i.test(name) && /loop/i.test(name),
  );
  if (entryLoopAnimation) {
    return { kind: 'animation', name: entryLoopAnimation };
  }

  const stateMachine2 = stateMachineNames.find((name) => /state machine 2/i.test(name));
  if (stateMachine2) {
    return { kind: 'stateMachine', name: stateMachine2 };
  }

  const entryLoopStateMachine = stateMachineNames.find(
    (name) => /entry/i.test(name) && /loop/i.test(name),
  );
  if (entryLoopStateMachine) {
    return { kind: 'stateMachine', name: entryLoopStateMachine };
  }

  if (stateMachineNames[0]) {
    return { kind: 'stateMachine', name: stateMachineNames[0] };
  }

  if (animationNames[0]) {
    return { kind: 'animation', name: animationNames[0] };
  }

  return null;
};

const resolveEntryThenLoopOnce = (rive: Rive): ResolvedRivePlayback | null => {
  const animationNames = rive.animationNames;
  const artboard = pickArtboardWithContent(rive);

  const entryAnimation = animationNames.find(
    (name) => /entry/i.test(name) && !/loop/i.test(name),
  );
  const loopAnimation = animationNames.find(
    (name) => /loop/i.test(name) && !/entry/i.test(name),
  );

  if (entryAnimation && loopAnimation) {
    return {
      target: { kind: 'animation', name: entryAnimation },
      artboard,
      followUpAnimation: loopAnimation,
      followUpOneShot: true,
    };
  }

  if (entryAnimation) {
    return {
      target: { kind: 'animation', name: entryAnimation },
      artboard,
    };
  }

  const fallback = resolveEntryLoopTarget(rive);
  if (!fallback) return null;

  return { target: fallback, artboard };
};

const resolvePlayback = (
  rive: Rive,
  mode: ShowcaseRivePlaybackMode | 'timeline',
): ResolvedRivePlayback | null => {
  // Only a timeline tells us when it loops, which is when a rest starts.
  if (mode === 'timeline' && rive.animationNames[0]) {
    return { target: { kind: 'animation', name: rive.animationNames[0] }, artboard: pickArtboardWithContent(rive) };
  }

  if (mode === 'entry-then-loop-once') {
    return resolveEntryThenLoopOnce(rive);
  }

  const target = resolveEntryLoopTarget(rive);
  if (!target) return null;

  return {
    target,
    artboard: pickArtboardWithContent(rive),
  };
};

const eventMentionsAnimation = (data: Event['data'], animationName: string) => {
  return (
    data == null ||
    data === animationName ||
    (Array.isArray(data) && data.includes(animationName))
  );
};

type ShowcaseRiveCanvasProps = {
  riveSrc: string;
  playback: ResolvedRivePlayback;
  autoplay: boolean;
  riveAlignment: Alignment;
  isDarkMode: boolean;
  paused: boolean;
  restMs: number;
};

const applyDarkModeInput = (rive: Rive, isDarkMode: boolean) => {
  for (const stateMachineName of rive.stateMachineNames) {
    const darkModeInput = rive
      .stateMachineInputs(stateMachineName)
      ?.find(
        (input) =>
          input.name === 'isDarkMode' && input.type === StateMachineInputType.Boolean,
      );

    if (darkModeInput) darkModeInput.value = isDarkMode;
  }
};

const ShowcaseRiveCanvas: React.FC<ShowcaseRiveCanvasProps> = ({
  riveSrc,
  playback,
  autoplay,
  riveAlignment,
  isDarkMode,
  paused,
  restMs,
}) => {
  const playbackConfig =
    playback.target.kind === 'stateMachine'
      ? { stateMachines: playback.target.name }
      : { animations: playback.target.name };

  const { RiveComponent, rive } = useRive(
    {
      src: riveSrc,
      artboard: playback.artboard,
      ...playbackConfig,
      autoplay,
      onRiveReady: (readyRive) => applyDarkModeInput(readyRive, isDarkMode),
      layout: new Layout({
        fit: Fit.Contain,
        alignment: riveAlignment,
      }),
    },
    { shouldResizeCanvasToContainer: true },
  );

  useEffect(() => {
    if (!rive) return;
    applyDarkModeInput(rive, isDarkMode);
  }, [rive, isDarkMode]);

  const wasPaused = useRef(false);
  useEffect(() => {
    if (!rive || paused === wasPaused.current) return;
    wasPaused.current = paused;
    // Without names, both act on everything loaded, so a half-played entry carries on from there.
    if (paused) rive.pause();
    else rive.play();
  }, [rive, paused]);

  // Pausing by hand clears the rest, and playing again carries straight on.
  useEffect(() => {
    if (!rive || !autoplay || paused || !restMs) return;
    let timer: number | undefined;
    let frame = 0;
    let active = true;
    const rest = () => {
      rive.pause();
      // Back to the exact first frame, as a late frame lands a little past it. Waits for the current draw to end.
      queueMicrotask(() => {
        if (active) rive.scrub(rive.animationNames[0], 0);
      });
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        // On a fresh frame, as Rive reads the page's animation clock, which can be stale after a rest.
        frame = requestAnimationFrame(() => rive.play());
      }, restMs);
    };
    rive.on(EventType.Loop, rest);
    return () => {
      active = false;
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      rive.off(EventType.Loop, rest);
    };
  }, [rive, autoplay, paused, restMs]);

  useEffect(() => {
    const followUp = playback.followUpAnimation;
    if (
      !rive ||
      !autoplay ||
      !followUp ||
      playback.target.kind !== 'animation'
    ) {
      return;
    }

    const entryName = playback.target.name;
    const followUpOneShot = Boolean(playback.followUpOneShot);
    let active = true;
    let phase: 'entry' | 'followUp' = 'entry';

    const runSafe = (action: () => void) => {
      queueMicrotask(() => {
        if (!active) return;
        try {
          action();
        } catch {
          // Artboard may already be deleted during viewport/layout remounts.
        }
      });
    };

    const restartEntry = () => {
      if (phase !== 'followUp') return;
      phase = 'entry';
      runSafe(() => {
        rive.stop(followUp);
        rive.play(entryName);
      });
    };

    const handleStop = (event: Event) => {
      if (!active) return;

      if (phase === 'entry' && eventMentionsAnimation(event.data, entryName)) {
        phase = 'followUp';
        runSafe(() => {
          rive.play(followUp);
        });
        return;
      }

      if (phase === 'followUp' && eventMentionsAnimation(event.data, followUp)) {
        // Follow-up was already oneshot in the file — cycle back to entry.
        restartEntry();
      }
    };

    const handleLoop = (event: Event) => {
      if (!active || !followUpOneShot) return;

      const loopEvent = event.data as LoopEvent | undefined;
      if (!loopEvent || typeof loopEvent !== 'object' || !('animation' in loopEvent)) {
        return;
      }

      if (loopEvent.animation !== followUp) return;

      // One full Loop cycle finished — return to Entry and repeat.
      restartEntry();
    };

    rive.on(EventType.Stop, handleStop);
    if (followUpOneShot) {
      rive.on(EventType.Loop, handleLoop);
    }

    return () => {
      active = false;
      rive.off(EventType.Stop, handleStop);
      if (followUpOneShot) {
        rive.off(EventType.Loop, handleLoop);
      }
    };
  }, [rive, autoplay, playback]);

  return <RiveComponent className="h-full w-full" />;
};

type ShowcaseRiveProbeProps = {
  riveSrc: string;
  artboard?: string;
  playbackMode: ShowcaseRivePlaybackMode | 'timeline';
  onArtboardNeeded: (artboard: string) => void;
  onResolved: (playback: ResolvedRivePlayback | null) => void;
};

const ShowcaseRiveProbe: React.FC<ShowcaseRiveProbeProps> = ({
  riveSrc,
  artboard,
  playbackMode,
  onArtboardNeeded,
  onResolved,
}) => {
  const { RiveComponent } = useRive(
    {
      src: riveSrc,
      artboard,
      autoplay: false,
      onRiveReady: (rive) => {
        const contentArtboard = pickArtboardWithContent(rive);

        if (!artboard && contentArtboard) {
          onArtboardNeeded(contentArtboard);
          return;
        }

        const resolved = resolvePlayback(rive, playbackMode);

        if (!resolved) {
          onResolved(null);
          return;
        }

        onResolved({
          ...resolved,
          artboard: artboard ?? resolved.artboard ?? contentArtboard,
        });
      },
    },
    { shouldResizeCanvasToContainer: true },
  );

  return (
    <RiveComponent
      className="pointer-events-none absolute h-px w-px opacity-0"
      aria-hidden
    />
  );
};

const ShowcaseRivePreviewContent: React.FC<ShowcaseRivePreviewProps> = ({
  riveSrc,
  backgroundSrc,
  backgroundScale = ONEPREP_BACKGROUND_SCALE,
  ariaLabel,
  riveAlignment = Alignment.BottomCenter,
  riveOffsetY = 0,
  playbackMode = 'entry-loop',
  paused = false,
  restMs = 0,
  className,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const [probeArtboard, setProbeArtboard] = useState<string | undefined>(undefined);
  const [playback, setPlayback] = useState<ResolvedRivePlayback | null | undefined>(undefined);
  const mode = restMs ? 'timeline' : playbackMode;

  return (
    <div
      className={['relative h-full w-full overflow-hidden', className].filter(Boolean).join(' ')}
      aria-label={ariaLabel}
    >
      {playback === undefined ? (
        <ShowcaseRiveProbe
          key={`${riveSrc}-${probeArtboard ?? 'initial-artboard'}`}
          riveSrc={riveSrc}
          artboard={probeArtboard}
          playbackMode={mode}
          onArtboardNeeded={setProbeArtboard}
          onResolved={setPlayback}
        />
      ) : null}

      {backgroundSrc ? (
        <div className="absolute inset-0 overflow-hidden" aria-hidden>
          <Image
            src={backgroundSrc}
            alt=""
            fill
            className="pointer-events-none select-none object-cover object-center"
            style={{ transform: `scale(${backgroundScale})` }}
            sizes="(max-width: 768px) 100vw, (max-width: 1279px) 50vw, 33vw"
            priority={false}
            aria-hidden
          />
        </div>
      ) : null}

      <div
        className="absolute inset-0 flex items-end justify-center"
        style={riveOffsetY === 0 ? undefined : { transform: `translateY(${riveOffsetY}px)` }}
      >
        {playback ? (
          <ShowcaseRiveCanvas
            key={`${riveSrc}-${playback.artboard ?? 'default'}-${playback.target.kind}-${playback.target.name}`}
            riveSrc={riveSrc}
            playback={playback}
            autoplay={!prefersReducedMotion}
            riveAlignment={riveAlignment}
            isDarkMode={theme === 'dark'}
            paused={paused}
            restMs={restMs}
          />
        ) : null}
      </div>
    </div>
  );
};

/**
 * Rive retains its loaded file internally, so a keyed child ensures that source
 * changes—including Fast Refresh updates—always create a fresh loader instance.
 */
export const ShowcaseRivePreview: React.FC<ShowcaseRivePreviewProps> = (props) => (
  <ShowcaseRivePreviewContent key={`${props.riveSrc}-${props.playbackMode ?? 'entry-loop'}`} {...props} />
);
