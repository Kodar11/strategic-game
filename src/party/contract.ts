/**
 * The Party mode contract: every pass-the-phone game is a pure, seeded state machine over numbered seats.
 *
 * The table runtime asks `step(state)` what happens next:
 * - `seat`: one player acts. Their screen is private: the runtime shows "Pass the phone to …" first, unless the step is
 *   `open` (a board with no secrets, like the Gambit) or the same player is already holding the phone.
 * - `table`: everyone looks at the phone together — a reveal, a discussion, a public vote.
 * - `over`: the results screen.
 *
 * Rules never touch React Native, are tested with node --test, and get all their randomness from the seed, so a match
 * can be replayed and tested exactly.
 */

export type Seat = number;

export type Step = { kind: 'seat'; seat: Seat; open?: boolean } | { kind: 'table' } | { kind: 'over' };

export interface ResultRow {
  seat: Seat;
  /** Ranks the table: higher is better. */
  score: number;
  /** What the score means, shown instead of the number when set ("Faithful", "Out in round 3"). */
  note?: string;
}

export interface PartyResult {
  headline: string;
  /** One or two sentences: what decided the game. */
  detail: string;
  /** The score's unit ("pts", "coins"); empty when only the note matters. */
  unit: string;
  rows: ResultRow[];
  /** Everyone who won (a team can win together). */
  winners: Seat[];
}

/** How far along the match is, shown above every screen so players know how long is left. */
export interface Progress {
  /** "Round 2 of 6", "Day 3". */
  label: string;
  /** "3 rounds left", "Last round". */
  aside: string;
  /** 0 to 1, for the bar. */
  done: number;
  /** How the game ends, in one short line. */
  ends: string;
}

export interface PartyRules<S, A> {
  start(players: readonly string[], seed: number, first: Seat): S;
  step(s: S): Step;
  /** Null when `a` is legal for `seat` (null seat: a table action). */
  validate(s: S, seat: Seat | null, a: A): string | null;
  apply(s: S, seat: Seat | null, a: A): S;
  result(s: S): PartyResult;
  progress(s: S): Progress;
  /** "How you played": one to three short lines about one player. */
  recap(s: S, seat: Seat): string[];
  /** A sample of legal actions for whoever acts now. Tests drive every game with it. */
  moves(s: S): { seat: Seat | null; action: A }[];
}

export type AnyRules = PartyRules<any, any>;

// ── Seeded randomness ────────────────────────────────────────────────────────

/** A uniform number in [0, 1) from the seed and two counters. Same inputs, same number. */
export function rnd(seed: number, a: number, b = 0): number {
  let h = (seed ^ Math.imul(a + 1, 0x9e3779b1) ^ Math.imul(b + 7, 0x85ebca6b)) >>> 0;
  h = Math.imul(h ^ (h >>> 16), 0x7feb352d) >>> 0;
  h = Math.imul(h ^ (h >>> 15), 0x846ca68b) >>> 0;
  h = (h ^ (h >>> 16)) >>> 0;
  return h / 4294967296;
}

/** A whole number from lo to hi inclusive. */
export const rint = (seed: number, a: number, b: number, lo: number, hi: number) => lo + Math.floor(rnd(seed, a, b) * (hi - lo + 1));

/** A seeded shuffle of 0..n-1. */
export function shuffled(n: number, seed: number, salt: number): number[] {
  const idx = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rnd(seed, salt, i) * (i + 1));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx;
}

/** A fresh match seed. */
export const newSeed = () => (Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0;

/**
 * Progress for a game played over a fixed number of rounds. `finished` counts rounds already scored; `live` is true while
 * the current round is still being played (it is not in `finished` yet).
 */
export function roundsProgress(finished: number, total: number, live: boolean, word: string, ends: string): Progress {
  const cur = Math.max(1, Math.min(total, finished + (live ? 1 : 0)));
  const left = total - cur;
  const lower = word.toLowerCase();
  return { label: `${word} ${cur} of ${total}`, aside: left === 0 ? `Last ${lower}` : `${plural(left, lower)} after this`, done: total ? Math.min(1, finished / total) : 0, ends };
}

// ── Small helpers ────────────────────────────────────────────────────────────

export const seats = (n: number) => Array.from({ length: n }, (_, i) => i);
export const sum = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0);
export const round1 = (x: number) => Math.round(x * 10) / 10;
export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** Every seat tied for the top score. */
export function topSeats(scores: readonly number[]): Seat[] {
  const best = Math.max(...scores);
  return scores.map((_, i) => i).filter((i) => scores[i] === best);
}

/** Standard rows from per-seat totals. */
export const rowsOf = (scores: readonly number[]): ResultRow[] => scores.map((score, seat) => ({ seat, score }));

/** "Asha", "Asha and Ravi", "Asha, Ravi and Meera". */
export function nameList(names: readonly string[]): string {
  if (names.length <= 1) return names[0] ?? '';
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

/** Points-based headline: who won, or who tied. */
export function pointsHeadline(players: readonly string[], scores: readonly number[]): string {
  const w = topSeats(scores);
  return w.length === 1 ? `${players[w[0]]} wins` : `${nameList(w.map((i) => players[i]))} tie for first`;
}
