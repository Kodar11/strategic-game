import type { LessonId } from '@/src/content/lessons';
import { curriculumSpec } from './curriculum/specs';

/** A lesson's notes: the final message and the points to remember, exactly as its last screen shows them. */
export interface LessonNotes {
  takeaway: string;
  remember: readonly string[];
}

/**
 * The five original lessons are hand-built screens, not content specs, so their notes live here. Their completion
 * screens read the same objects, so the notes and the lesson can never drift apart.
 */
export const ORIGINAL_NOTES = {
  'cooperation-trap': {
    takeaway: 'When each side has a dominant strategy, individually rational choices can still leave everyone worse off.',
    remember: [
      'Ask: is one choice best no matter what the other side does?',
      'Compare the predicted outcome with what both would prefer.',
      'Lasting cooperation usually needs changed incentives, not just promises.',
    ],
  },
  'coordination-problem': {
    takeaway: 'When many outcomes could work, success depends on shared expectations — not on finding the single best option.',
    remember: [
      'Ask what the other person expects you to expect.',
      'Look for what stands out to both of you: history, convention, prominence.',
      'A clear signal in advance is often worth more than a clever guess later.',
    ],
  },
  'predictability-trap': {
    takeaway: 'If an opponent can learn your pattern, your pattern becomes their advantage.',
    remember: [
      'Repeating and alternating are both patterns.',
      'A mixed strategy can make your result independent of the opponent’s choice.',
      'Short-run results are noisy; judge a strategy by its expected value.',
    ],
  },
  'incentive-shift': {
    takeaway: 'To change what people choose, change what their choices cost and earn — then check what else changes.',
    remember: [
      'Find the gap that makes the unwanted choice attractive, and how big it is.',
      'Penalties and rewards can flip the same choice at very different costs.',
      'Every rule has side effects outside the model. Look for them before you celebrate.',
    ],
  },
  'strategy-detective': {
    takeaway: 'Your best move depends on how deeply others think — not on how deeply you can think.',
    remember: [
      'Model the people you are actually playing with.',
      'Theory tells you where perfect reasoning leads; real players often stop earlier.',
      'Thinking one step beyond the crowd usually beats thinking ten steps beyond it.',
    ],
  },
} as const satisfies Partial<Record<LessonId, LessonNotes>>;

/** The notes for any lesson, or null when its content isn't loaded. */
export function lessonNotes(id: LessonId): LessonNotes | null {
  if (id in ORIGINAL_NOTES) return ORIGINAL_NOTES[id as keyof typeof ORIGINAL_NOTES];
  const spec = curriculumSpec(id);
  return spec ? { takeaway: spec.completion.takeaway, remember: spec.completion.remember } : null;
}
