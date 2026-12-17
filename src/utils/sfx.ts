import { createAudioPlayer } from 'expo-audio';

import { useProgress } from '@/src/store/progress';

/**
 * Short game sounds, reusing the effects composed for the Stories (no new audio files). Played only when the
 * "Game sounds" setting is on, quietly: each cue is a one-shot player released after it finishes. A device that
 * can't play simply stays silent.
 */
const CUES = {
  /** A match won. */
  win: { source: require('@/assets/audio/stories/meridian/sfx/accord.mp3'), ms: 1600, volume: 0.55 },
  /** A rival beaten in their duel, or a stage cleared. */
  defeated: { source: require('@/assets/audio/stories/meridian/sfx/crown.mp3'), ms: 2200, volume: 0.55 },
  /** A match lost. */
  loss: { source: require('@/assets/audio/stories/meridian/sfx/slip.mp3'), ms: 500, volume: 0.55 },
  /** Something unlocked (the onboarding envelope). */
  unlock: { source: require('@/assets/audio/stories/meridian/sfx/share.mp3'), ms: 1200, volume: 0.55 },
  /** A beat of a countdown or a shake. */
  tick: { source: require('@/assets/audio/stories/meridian/sfx/tick.mp3'), ms: 400, volume: 0.35 },
  /** Cards or hands turning over. */
  reveal: { source: require('@/assets/audio/stories/meridian/sfx/commit.mp3'), ms: 700, volume: 0.4 },
  /** A round gone your way. */
  gain: { source: require('@/assets/audio/stories/meridian/sfx/take.mp3'), ms: 700, volume: 0.4 },
  /** A round gone their way. */
  lose: { source: require('@/assets/audio/stories/meridian/sfx/slip.mp3'), ms: 500, volume: 0.35 },
  /** A challenge: "Liar!", a clash of choices. */
  clash: { source: require('@/assets/audio/stories/meridian/sfx/clash.mp3'), ms: 900, volume: 0.45 },
} as const;

export type Cue = keyof typeof CUES;

export function playCue(cue: Cue): void {
  if (!useProgress.getState().settings.sounds) return;
  try {
    const { source, ms, volume } = CUES[cue];
    const player = createAudioPlayer(source);
    player.volume = volume;
    player.play();
    setTimeout(() => {
      try {
        player.remove();
      } catch {
        // Already released.
      }
    }, ms + 500);
  } catch {
    // No audio on this device or platform: the moment still shows, silently.
  }
}
