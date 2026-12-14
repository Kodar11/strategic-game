/**
 * What is free and what needs Pro (docs/DECISIONS.md, 2026-11-17). Pure: the screens ask these questions and the
 * answers are unit-tested. Nothing here is locked unless the paywall switch is on for this player (`enforced`).
 *
 * Free for everyone:
 *   - the first 6 lessons, and any lesson already finished (a lapsed Pro never loses what they completed);
 *   - the 8 starter games in practice (the games tab's starter set), plus the quick classic Ultimatum;
 *   - Daily (Challenge, The Crowd, Read Rush), Game of the Week, friend challenges and Party mode;
 *   - the Tournament's first 2 main stages, and every game played inside the Tournament's free stages;
 *   - one Game Review a day.
 * Pro: every other lesson and practice game, the rest of the Tournament (side stages included), Stories, the
 * Detailed report, rival dossiers and unlimited Game Reviews.
 */

import { type LibraryEntry, STARTER_GAMES } from '../games/library.ts';

export const FREE_LESSONS = 6;
export const FREE_MAIN_STAGES = 2;
export const FREE_REVIEWS_PER_DAY = 1;

export type ProFeature = 'lesson' | 'game' | 'tournament_stage' | 'story' | 'report' | 'dossier' | 'game_review';

export interface Access {
  /** The paywall switch is on for this player (everyone, or this account is a tester). */
  enforced: boolean;
  /** The player has Pro (trial, subscription or Founder). */
  pro: boolean;
}

export const OPEN: Access = { enforced: false, pro: false };

/** Everything is open when the switch is off or the player has Pro. */
export const unlocked = (a: Access) => !a.enforced || a.pro;

export function lessonLocked(a: Access, lessonNumber: number, finished: boolean): boolean {
  if (unlocked(a) || finished) return false;
  return lessonNumber > FREE_LESSONS;
}

const FREE_GAMES = new Set([...STARTER_GAMES, { kind: 'classic', id: 'ultimatum' } as LibraryEntry].map((e) => `${e.kind}:${e.id}`));

/** A game played in practice from the library. Tournament, Game of the Week, challenges and Party never ask. */
export function gameLocked(a: Access, kind: 'classic' | 'arena', id: string): boolean {
  if (unlocked(a)) return false;
  return !FREE_GAMES.has(`${kind}:${id}`);
}

export const isFreeGame = (kind: 'classic' | 'arena', id: string) => FREE_GAMES.has(`${kind}:${id}`);

/** `mainIndex`: the stage's position among the main stages (0-based), or null for a side stage. */
export function stageLocked(a: Access, mainIndex: number | null): boolean {
  if (unlocked(a)) return false;
  return mainIndex === null || mainIndex >= FREE_MAIN_STAGES;
}

/** Stories, the Detailed report and rival dossiers are Pro as a whole. */
export const featureLocked = (a: Access) => !unlocked(a);

/**
 * Game Review: one free a day. `used` is the review already shown today (its match key), or null. The same match's
 * review stays visible however often its screen re-renders.
 */
export function reviewLocked(a: Access, used: { day: string; key: string } | null, today: string, key: string): boolean {
  if (unlocked(a)) return false;
  if (!used || used.day !== today) return false;
  return used.key !== key;
}

/** The paywall opens by itself (after the lesson 5 win) at most once a day. A tap on a lock always opens it. */
export function mayOpenUnprompted(lastDay: string | null, today: string): boolean {
  return lastDay !== today;
}

/** The lesson whose first completion offers Pro. */
export const PAYWALL_LESSON = 5;
