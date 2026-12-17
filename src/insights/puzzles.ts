import { type RushKind, type RushQuestion, makeRush } from '../daily-mix/rush.ts';
import { type Rng, createRng } from '../game/rng.ts';
import { INSIGHTS, getInsight } from './catalog.ts';
import { dueForReview, seenIds } from './state.ts';
import type { Insight, InsightEvent, InsightGame } from './types.ts';

/**
 * Puzzles, the puzzle rating and the Daily Five (docs/LEARNING_LOOP_PLAN.md). Everything is generated: Read Rush's
 * question kinds (src/daily-mix/rush.ts) and each insight's check question. Nothing is written per day.
 *
 * The puzzle rating is a progress score inside the app, Elo-style against each puzzle's own rating. It never describes
 * intelligence or ability (docs/DECISIONS.md).
 */

export interface Puzzle extends Omit<RushQuestion, 'kind'> {
  kind: RushKind | 'insight';
  /** The puzzle's own difficulty rating. */
  rating: number;
  /** The insight it tests, for insight puzzles. */
  insight?: string;
}

export const START_RATING = 1000;
const MIN_RATING = 100;
const MAX_RATING = 3000;

/** How hard each Read Rush kind is, as a rating. */
export const KIND_RATING: Record<RushKind, number> = { guess: 850, reply: 900, odds: 1000, next: 1050, never: 1100, stable: 1300 };
const LEVEL_RATING = { 1: 900, 2: 1100, 3: 1300 } as const;

/** Elo: the change after one puzzle. Bigger steps for the first 20 puzzles, so the rating finds its level quickly. */
export function nextRating(rating: number, puzzleRating: number, correct: boolean, played: number): number {
  const expected = 1 / (1 + 10 ** ((puzzleRating - rating) / 400));
  const k = played < 20 ? 48 : 32;
  return Math.max(MIN_RATING, Math.min(MAX_RATING, Math.round(rating + k * ((correct ? 1 : 0) - expected))));
}

/** 0: below 1000 · 1: 1000–1249 · 2: 1250 and up. Picks puzzle difficulty. */
export const band = (rating: number): 0 | 1 | 2 => (rating < 1000 ? 0 : rating < 1250 ? 1 : 2);

function shuffle<T>(rng: Rng, xs: readonly T[]): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function rushPuzzle(kind: RushKind, rng: Rng, id: string): Puzzle {
  return { ...makeRush(kind, rng, id), rating: KIND_RATING[kind] };
}

/** An insight's check as a puzzle, with its options in a seeded order. */
export function insightPuzzle(insight: Insight, rng: Rng, id: string): Puzzle {
  const c = insight.check;
  const order = shuffle(rng, c.options.map((_, i) => i));
  return { id, kind: 'insight', prompt: c.prompt, options: order.map((i) => c.options[i]), answer: order.indexOf(c.answer), why: c.why, rating: LEVEL_RATING[c.level], insight: insight.id };
}

export type FiveRole = 'review' | 'learn' | 'read' | 'best' | 'trap';

export interface FiveStep {
  role: FiveRole;
  puzzle: Puzzle;
}

export interface FiveInput {
  /** The day number (src/features/daily/dates.ts `dayNumber`). */
  day: number;
  rating: number;
  log: readonly InsightEvent[];
  now: number;
  /** Games the player has played, most recent first: new insights come from these first. */
  played: readonly InsightGame[];
  /** The insight ids picked when the day's Five began (steps 1 and 4), so the set never changes once answering starts. */
  pinned?: readonly string[];
}

const BEST_KINDS: Record<0 | 1 | 2, RushKind[]> = { 0: ['reply', 'guess', 'odds'], 1: ['never', 'odds', 'reply'], 2: ['stable', 'never', 'odds'] };

/**
 * The day's Daily Five puzzles (the fifth step, today's Challenge / Crowd / Read Rush, is the existing Daily item):
 * 1. review: the most overdue spotted or rusty insight, or `learn`, a new insight from a game you play.
 * 2. read: what does this bot do next?
 * 3. best: a best-move table or odds question, harder as the rating rises.
 * 4. trap: another insight you haven’t met, where the tempting answer is wrong.
 * Deterministic for a day, rating band and log, so reopening shows the same set.
 */
export function dailyFive(input: FiveInput): FiveStep[] {
  const b = band(input.rating);
  // Separate streams, so the read and best-move puzzles and each option order never depend on which insights were picked.
  const seed = ((input.day * 2654435761) ^ (b * 97 + 13)) >>> 0;
  const pick = createRng(seed);
  const rush = createRng((seed ^ 0x9e3779b9) >>> 0);
  const seen = seenIds(input.log);
  const due = dueForReview(input.log, input.now);
  const fresh = freshInsights(seen, input.played, b);
  const pinned = (input.pinned ?? []).map(getInsight);
  const reviewId = due[0] ?? null;
  // Everything met and nothing due: any insight, as a refresher.
  const first = pinned[0] ?? (reviewId ? getInsight(reviewId) : undefined) ?? (fresh.length ? fresh[Math.floor(pick() * Math.min(fresh.length, 3))] : INSIGHTS[Math.floor(pick() * INSIGHTS.length)]);
  const trapPool = fresh.filter((i) => i.id !== first.id);
  const others = INSIGHTS.filter((i) => i.id !== first.id);
  const trap = pinned[1] ?? (trapPool.length ? trapPool[Math.floor(pick() * Math.min(trapPool.length, 5))] : others[Math.floor(pick() * others.length)]);
  const kinds = BEST_KINDS[b];
  return [
    // (Once pinned, step 1 is already answered: its label no longer shows.)
    { role: reviewId === first.id || seen.has(first.id) ? 'review' : 'learn', puzzle: insightPuzzle(first, createRng(seed + 1), `${input.day}-1`) },
    { role: 'read', puzzle: rushPuzzle('next', rush, `${input.day}-2`) },
    { role: 'best', puzzle: rushPuzzle(kinds[input.day % kinds.length], rush, `${input.day}-3`) },
    { role: 'trap', puzzle: insightPuzzle(trap, createRng(seed + 2), `${input.day}-4`) },
  ];
}

/** Insights not met yet: from games the player plays first, then the rest; easier checks first at a low band. */
function freshInsights(seen: ReadonlySet<string>, played: readonly InsightGame[], b: 0 | 1 | 2): Insight[] {
  const unseen = INSIGHTS.filter((i) => !seen.has(i.id) && i.check.level <= b + 1);
  const pool = unseen.length ? unseen : INSIGHTS.filter((i) => !seen.has(i.id));
  const rank = (i: Insight) => {
    const p = played.indexOf(i.game);
    return p < 0 ? played.length : p;
  };
  return [...pool].sort((a, c) => rank(a) - rank(c) || a.check.level - c.check.level);
}
