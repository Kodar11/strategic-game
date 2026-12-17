import { type PartyRules, type Seat, plural, rint, seats } from '../contract.ts';

/**
 * Liar's Dice for 2–6 players around one phone. No wild faces.
 *
 * Each round everyone's dice are rolled (seeded). On your turn the phone shows only your own cup, every player's dice
 * count and the bids so far. Bid "at least Q dice showing F" across the whole table — more dice than the last bid, or
 * the same number of a higher face — or call "Liar!" on the last bid. On a call every cup is shown: if the bid stands,
 * the caller loses a die; otherwise the bidder does. The loser opens the next round (or the next player, if the loser
 * is out). Last player with dice wins.
 */

export const FACES = 6;
export const diceFor = (n: number) => (n <= 3 ? 5 : 4);

export interface Bid {
  by: Seat;
  q: number;
  f: number;
}

export interface Showdown {
  bid: Bid;
  caller: Seat;
  count: number;
  loser: Seat;
  cups: number[][];
}

export interface DiceStats {
  bids: number;
  calls: number;
  rightCalls: number;
  /** Your bid was called and was false. */
  caught: number;
  /** You called and the bid stood. */
  wrongCalls: number;
}

export interface DiceGame {
  players: string[];
  seed: number;
  round: number;
  count: number[];
  cups: number[][];
  bids: Bid[];
  turn: Seat;
  stage: 'bid' | 'reveal' | 'over';
  last: Showdown | null;
  /** The round each player lost their last die (null: still in). */
  outIn: (number | null)[];
  stats: DiceStats[];
}

export type DiceAction = { kind: 'bid'; q: number; f: number } | { kind: 'liar' } | { kind: 'next' };

export const totalDice = (g: DiceGame) => g.count.reduce((a, b) => a + b, 0);
export const alive = (g: DiceGame) => seats(g.players.length).filter((s) => g.count[s] > 0);
export const isRaise = (b: { q: number; f: number }, prev: { q: number; f: number } | undefined) => !prev || b.q > prev.q || (b.q === prev.q && b.f > prev.f);

/** The next player clockwise who still has dice. */
export function nextAlive(g: DiceGame, from: Seat): Seat {
  const n = g.players.length;
  for (let k = 1; k <= n; k++) {
    const s = (from + k) % n;
    if (g.count[s] > 0) return s;
  }
  return from;
}

export function roll(seed: number, round: number, count: readonly number[]): number[][] {
  return count.map((c, s) => Array.from({ length: c }, (_, k) => rint(seed, 100 + round, s * 10 + k, 1, FACES)).sort((a, b) => a - b));
}

/** The smallest legal bid on face f. */
export const lowestOn = (f: number, prev: Bid | undefined) => (!prev ? 1 : f > prev.f ? prev.q : prev.q + 1);

/** P(at least k of n unknown dice show a given face). */
export function pAtLeast(n: number, k: number): number {
  if (k <= 0) return 1;
  if (k > n) return 0;
  let total = 0;
  let c = 1;
  for (let i = 0; i <= n; i++) {
    if (i > 0) c = (c * (n - i + 1)) / i;
    if (i >= k) total += c * (1 / FACES) ** i * (1 - 1 / FACES) ** (n - i);
  }
  return total;
}

const blank = (): DiceStats => ({ bids: 0, calls: 0, rightCalls: 0, caught: 0, wrongCalls: 0 });

export const liarsDiceRules: PartyRules<DiceGame, DiceAction> = {
  progress(g) {
    const start = diceFor(g.players.length) * g.players.length;
    const left = totalDice(g);
    const ends = 'Lose a call, lose a die. The last player with dice wins.';
    // The game ends once every player but one is out, so at most start − 1 dice can go.
    return { label: `Round ${g.round + 1}`, aside: `${left} of ${start} dice left · ${plural(alive(g).length, 'player')} in`, done: Math.min(1, (start - left) / (start - 1)), ends };
  },
  start(players, seed, first) {
    const count = players.map(() => diceFor(players.length));
    return { players: [...players], seed, round: 0, count, cups: roll(seed, 0, count), bids: [], turn: first % players.length, stage: 'bid', last: null, outIn: players.map(() => null), stats: players.map(blank) };
  },

  step(g) {
    if (g.stage === 'over') return { kind: 'over' };
    if (g.stage === 'reveal') return { kind: 'table' };
    return { kind: 'seat', seat: g.turn };
  },

  validate(g, seat, a) {
    if (g.stage === 'over') return 'The game is over';
    if (g.stage === 'reveal') return seat === null && a.kind === 'next' ? null : 'Next round';
    if (seat !== g.turn) return 'Not your turn';
    if (a.kind === 'liar') return g.bids.length ? null : 'There is no bid to call yet';
    if (a.kind !== 'bid') return 'Bid or call';
    if (!Number.isInteger(a.q) || !Number.isInteger(a.f) || a.f < 1 || a.f > FACES || a.q < 1 || a.q > totalDice(g)) return 'Not a bid';
    return isRaise(a, g.bids[g.bids.length - 1]) ? null : 'Raise the last bid';
  },

  apply(g, seat, a) {
    if (a.kind === 'bid' && seat !== null) {
      const stats = g.stats.map((x, i) => (i === seat ? { ...x, bids: x.bids + 1 } : x));
      return { ...g, bids: [...g.bids, { by: seat, q: a.q, f: a.f }], turn: nextAlive(g, seat), stats };
    }
    if (a.kind === 'liar' && seat !== null) {
      const bid = g.bids[g.bids.length - 1];
      const count = g.cups.flat().filter((d) => d === bid.f).length;
      const stands = count >= bid.q;
      const loser = stands ? seat : bid.by;
      const stats = g.stats.map((x, i) => {
        let y = x;
        if (i === seat) y = { ...y, calls: y.calls + 1, rightCalls: y.rightCalls + (stands ? 0 : 1), wrongCalls: y.wrongCalls + (stands ? 1 : 0) };
        if (i === bid.by && !stands) y = { ...y, caught: y.caught + 1 };
        return y;
      });
      const countAfter = g.count.map((c, i) => (i === loser ? c - 1 : c));
      const outIn = g.outIn.map((o, i) => (i === loser && countAfter[i] === 0 ? g.round + 1 : o));
      return { ...g, count: countAfter, outIn, stats, stage: 'reveal', last: { bid, caller: seat, count, loser, cups: g.cups } };
    }
    // Next round.
    const g2 = { ...g };
    if (alive(g2).length <= 1) return { ...g2, stage: 'over' };
    const loser = g.last!.loser;
    const opener = g.count[loser] > 0 ? loser : nextAlive(g, loser);
    const round = g.round + 1;
    return { ...g2, round, cups: roll(g.seed, round, g.count), bids: [], turn: opener, stage: 'bid' };
  },

  result(g) {
    const rows = seats(g.players.length).map((seat) => ({ seat, score: g.outIn[seat] === null ? 1000 + g.count[seat] : g.outIn[seat]!, note: g.outIn[seat] === null ? `Winner · ${plural(g.count[seat], 'die', 'dice')} left` : `Out in round ${g.outIn[seat]}` }));
    const winner = alive(g);
    return {
      headline: winner.length === 1 ? `${g.players[winner[0]]} wins` : 'Game over',
      detail: `${g.round + 1} rounds, ${g.stats.reduce((t, s) => t + s.calls, 0)} calls of “Liar!”.`,
      unit: '',
      rows,
      winners: winner,
    };
  },

  recap(g, seat) {
    const s = g.stats[seat];
    return [
      `${plural(s.bids, 'bid')}, ${plural(s.calls, 'call')} of “Liar!”${s.calls ? ` — ${s.rightCalls} right` : ''}.`,
      s.caught ? `Caught on a false bid ${plural(s.caught, 'time')}.` : 'Never caught on a false bid.',
      s.wrongCalls > s.rightCalls ? 'You called too soon: with many dice hidden, bids are more likely than they feel.' : s.calls === 0 ? 'You never called — the table could push its bids against you.' : 'Your calls were mostly well judged.',
    ];
  },

  moves(g) {
    if (g.stage === 'reveal') return [{ seat: null, action: { kind: 'next' } }];
    if (g.stage === 'over') return [];
    const prev = g.bids[g.bids.length - 1];
    const out: { seat: Seat; action: DiceAction }[] = [];
    for (let f = 1; f <= FACES; f++) {
      const q = lowestOn(f, prev);
      if (q <= totalDice(g)) out.push({ seat: g.turn, action: { kind: 'bid', q, f } });
    }
    if (prev) out.push({ seat: g.turn, action: { kind: 'liar' } });
    return out;
  },
};
