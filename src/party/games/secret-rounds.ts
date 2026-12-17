import { type PartyResult, type PartyRules, type Seat, seats, roundsProgress } from '../contract.ts';

/**
 * The shape shared by every "everyone chooses in secret, then the table sees what happened" game (Two-Thirds, The Pot,
 * the Commons, the Auction House, the Traveler's Dilemma, the Cooperation Game, the Ultimatum's two halves aside).
 *
 * Each round: the phone goes round the players who choose this round (starting one seat later every round, so nobody
 * always goes first), then a reveal at the table, then "Next round". A game supplies only its own rules.
 */

export interface SecretGame<C, R, X> {
  players: string[];
  seed: number;
  first: Seat;
  total: number;
  /** Finished rounds. */
  history: R[];
  /** This round's choices by seat (undefined: not chosen yet, or not choosing). */
  picks: (C | undefined)[];
  queue: Seat[];
  stage: 'pick' | 'reveal' | 'over';
  /** Fixed per-match data (lake capacity, lots, pairings). */
  x: X;
}

export type SecretAction<C> = { kind: 'pick'; choice: C } | { kind: 'next' };

export interface SecretSpec<C, R, X> {
  rounds(n: number): number;
  /** What one round is called ("Round", "Lot"). */
  unit?: string;
  /** How the game ends, one short line. */
  ends: string;
  setup(players: readonly string[], seed: number): X;
  /** Who chooses this round, before rotation (default: everyone). `round` counts from 0. */
  choosers?(g: SecretGame<C, R, X>, round: number): Seat[];
  valid(g: SecretGame<C, R, X>, seat: Seat, choice: C): string | null;
  resolve(g: SecretGame<C, R, X>, picks: (C | undefined)[]): R;
  /** The game can end before the last round (a collapsed lake). */
  endsAfter?(g: SecretGame<C, R, X>): boolean;
  result(g: SecretGame<C, R, X>): PartyResult;
  recap(g: SecretGame<C, R, X>, seat: Seat): string[];
  /** A few legal choices, for tests. */
  sample(g: SecretGame<C, R, X>, seat: Seat): C[];
}

function queueFor<C, R, X>(spec: SecretSpec<C, R, X>, g: SecretGame<C, R, X>, round: number): Seat[] {
  const n = g.players.length;
  const who = new Set(spec.choosers ? spec.choosers(g, round) : seats(n));
  return seats(n)
    .map((k) => (k + g.first + round) % n)
    .filter((s) => who.has(s));
}

export function secretRounds<C, R, X>(spec: SecretSpec<C, R, X>): PartyRules<SecretGame<C, R, X>, SecretAction<C>> {
  return {
    start(players, seed, first) {
      const g: SecretGame<C, R, X> = { players: [...players], seed, first, total: spec.rounds(players.length), history: [], picks: players.map(() => undefined), queue: [], stage: 'pick', x: spec.setup(players, seed) };
      return { ...g, queue: queueFor(spec, g, 0) };
    },
    step(g) {
      if (g.stage === 'over') return { kind: 'over' };
      if (g.stage === 'reveal') return { kind: 'table' };
      return { kind: 'seat', seat: g.queue[0] };
    },
    validate(g, seat, a) {
      if (g.stage === 'over') return 'The game is over';
      if (g.stage === 'reveal') return seat === null && a.kind === 'next' ? null : 'Next round';
      if (seat !== g.queue[0] || a.kind !== 'pick') return 'Not your turn';
      return spec.valid(g, seat, a.choice);
    },
    apply(g, seat, a) {
      if (a.kind === 'pick' && seat !== null) {
        const picks = g.picks.map((p, i) => (i === seat ? a.choice : p));
        const queue = g.queue.slice(1);
        if (queue.length) return { ...g, picks, queue };
        return { ...g, picks, queue, history: [...g.history, spec.resolve(g, picks)], stage: 'reveal' };
      }
      const done = g.history.length >= g.total || (spec.endsAfter?.(g) ?? false);
      if (done) return { ...g, stage: 'over' };
      const next: SecretGame<C, R, X> = { ...g, picks: g.players.map(() => undefined), stage: 'pick' };
      return { ...next, queue: queueFor(spec, next, g.history.length) };
    },
    progress: (g) => roundsProgress(g.history.length, g.total, g.stage === 'pick', spec.unit ?? 'Round', spec.ends),
    result: spec.result,
    recap: spec.recap,
    moves(g) {
      if (g.stage === 'reveal') return [{ seat: null, action: { kind: 'next' } }];
      if (g.stage === 'over') return [];
      const s = g.queue[0];
      return spec.sample(g, s).map((choice) => ({ seat: s, action: { kind: 'pick' as const, choice } }));
    },
  };
}

/** Per-seat totals from a per-round payout list. */
export const totalsOf = (n: number, payouts: readonly (readonly number[])[]) => seats(n).map((i) => Math.round(payouts.reduce((t, p) => t + (p[i] ?? 0), 0) * 10) / 10);
