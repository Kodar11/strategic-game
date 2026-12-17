import type { ArenaGameId } from '../arena/core.ts';
import type { LessonId } from '../content/lessons.ts';
import type { GameId } from '../games/core.ts';

/**
 * Insights: the learning loop's spine (docs/LEARNING_LOOP_PLAN.md). An insight is one game-specific idea in one
 * sentence ("Bluff: a bold bluff invites a call"). Matches show whether it was missed or used, puzzles test it, and its
 * state (spotted, proven, mastered, rusty) is derived from a log of events, never stored. Pure TypeScript: no React,
 * no storage.
 */

export type InsightGame = GameId | ArenaGameId;

/** A one-question check of an insight: a situation, one right answer and a tempting wrong one or two. */
export interface InsightCheck {
  prompt: string;
  options: readonly string[];
  answer: number;
  /** One or two sentences, shown after answering. */
  why: string;
  /** 1 easy · 2 medium · 3 hard. Sets the puzzle's rating. */
  level: 1 | 2 | 3;
}

/**
 * How a match shows an insight. Rule ids are the game's post-game reflection rules (src/reflections), whose
 * `when` already finds the moment in a finished match.
 * - `missed`: a rule whose moment is the mistake this insight is about.
 * - `used`: a rule whose moment is this insight applied well.
 * - `onlyIfLost` / `onlyIfWon`: the moment counts only when the match was lost (a habit that cost you) or won.
 */
export interface InsightSignals {
  missed?: readonly string[];
  used?: readonly string[];
  missedOnlyIfLost?: boolean;
  usedOnlyIfWon?: boolean;
}

export interface Insight {
  /** `<short game code>.<slug>`, stable: it keys the player's log. */
  id: string;
  game: InsightGame;
  /** Three to six words. */
  title: string;
  /** The idea in one sentence. */
  line: string;
  /** Why it works, in one or two sentences ("Why it works" on the card). */
  why: string;
  signals: InsightSignals;
  check: InsightCheck;
  /** A lesson that teaches this exact idea, when one does. Optional reading, never required. */
  lesson?: LessonId;
}

/** One thing that happened to an insight. `source`: a match ('match'), a puzzle ('puzzle'). */
export interface InsightEvent {
  insight: string;
  kind: 'missed' | 'used';
  at: number;
  source: 'match' | 'puzzle';
}

export type InsightStatus = 'new' | 'spotted' | 'proven' | 'mastered';

export interface InsightState {
  status: InsightStatus;
  /** Proven or mastered, but not used for longer than its review interval. */
  rusty: boolean;
  /** Distinct days it was used since the last miss (3 = mastered). */
  provenDays: number;
  /** When it is next due for review (ms), or null when it has never been seen. */
  due: number | null;
  lastEvent: InsightEvent | null;
}
