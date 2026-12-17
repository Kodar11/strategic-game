import { type Seat, nameList, plural, pointsHeadline, rint, rnd, rowsOf, seats, sum, topSeats } from '../contract.ts';
import { secretRounds, totalsOf } from './secret-rounds.ts';

// ── The Commons ──────────────────────────────────────────────────────────────

export const MAX_TAKE = 10;
export const COMMONS_ROUNDS = 8;
export const capacityFor = (n: number) => 25 * n;
export const GROWTH = 0.6;
/** Fewer fish than this after the catch (a tenth of capacity) and the lake never recovers. */
export const collapseBelow = (cap: number) => Math.ceil(cap / 10);

export interface CommonsRound {
  before: number;
  asked: number[];
  caught: number[];
  /** Fish left after the catch and regrowth (0 if it collapsed). */
  after: number;
  collapsed: boolean;
}

export const regrowth = (cap: number, lake: number) => Math.floor(GROWTH * lake * (1 - lake / cap));

/** Requests above what the lake holds are rationed in proportion. */
export function fish(cap: number, lake: number, asked: readonly number[]): CommonsRound {
  const want = sum(asked);
  const caught = want <= lake ? [...asked] : asked.map((a) => Math.floor((a * lake) / want));
  const left = lake - sum(caught);
  const collapsed = left < collapseBelow(cap);
  return { before: lake, asked: [...asked], caught, after: collapsed ? left : Math.min(cap, left + regrowth(cap, left)), collapsed };
}

export interface CommonsSetup {
  cap: number;
}

export const lakeNow = (g: { x: CommonsSetup; history: readonly CommonsRound[] }) => (g.history.length ? g.history[g.history.length - 1].after : Math.round(g.x.cap * 0.8));
export const collapsedNow = (g: { history: readonly CommonsRound[] }) => g.history.some((r) => r.collapsed);

export function commonsScores(n: number, g: { x: CommonsSetup; history: readonly CommonsRound[] }): { caught: number[]; dividend: number; total: number[] } {
  const caught = totalsOf(n, g.history.map((r) => r.caught));
  const dividend = collapsedNow(g) ? 0 : Math.floor(lakeNow(g) / n);
  return { caught, dividend, total: caught.map((c) => c + dividend) };
}

export const commonsRules = secretRounds<number, CommonsRound, CommonsSetup>({
  rounds: () => COMMONS_ROUNDS,
  ends: 'Ends after the last round — or early, if the lake collapses. Most fish wins.',
  setup: (players) => ({ cap: capacityFor(players.length) }),
  valid: (_g, _s, c) => (Number.isInteger(c) && c >= 0 && c <= MAX_TAKE ? null : `Take 0 to ${MAX_TAKE}`),
  resolve: (g, picks) => fish(g.x.cap, lakeNow(g), picks.map((p) => p ?? 0)),
  endsAfter: (g) => collapsedNow(g),
  result(g) {
    const n = g.players.length;
    const s = commonsScores(n, g);
    if (collapsedNow(g)) {
      return {
        headline: 'The lake collapsed',
        detail: `It emptied in round ${g.history.length}. Everyone loses — however many fish they landed.`,
        unit: 'fish',
        rows: s.total.map((score, seat) => ({ seat, score, note: `${score} fish · lake lost` })),
        winners: [],
      };
    }
    return {
      headline: pointsHeadline(g.players, s.total),
      detail: `The lake survived with ${lakeNow(g)} fish: ${s.dividend} each as a shared dividend.`,
      unit: 'fish',
      rows: rowsOf(s.total),
      winners: topSeats(s.total),
    };
  },
  recap(g, seat) {
    const asked = g.history.map((r) => r.asked[seat]);
    const avg = sum(asked) / Math.max(1, asked.length);
    const fair = (regrowth(g.x.cap, g.x.cap / 2) / g.players.length).toFixed(1);
    return [`You asked for ${asked.join(', ')}.`, `About ${fair} fish per boat per round can be taken forever; you averaged ${avg.toFixed(1)}.`, avg > Number(fair) + 2 ? 'You took more than the lake could carry.' : avg < Number(fair) - 1 ? 'You held back — others may have fished on your restraint.' : 'You fished close to what the lake can sustain.'];
  },
  sample: () => [0, 3, 5, MAX_TAKE],
});

// ── The Auction House ────────────────────────────────────────────────────────

export const AUCTION_LOTS = 5;
export const BUDGET = 45 * AUCTION_LOTS;
const LOT_NAMES = ['Vintage watch', 'Antique map', 'Signed guitar', 'Brass telescope', 'Sealed crate', 'Classic camera', 'Gem parcel', 'Old master sketch', 'Rare stamp sheet', 'Racing bicycle'];

export interface Lot {
  name: string;
  lo: number;
  hi: number;
  /** Estimates are within ±u. */
  u: number;
  value: number;
  /** Each seat's private estimate. */
  estimates: number[];
}

export interface AuctionRound {
  bids: number[];
  winner: Seat | null;
  paid: number;
  profit: number;
}

export function makeLots(n: number, seed: number): Lot[] {
  const names = LOT_NAMES.map((name, i) => ({ name, k: rnd(seed, 40, i) })).sort((a, b) => a.k - b.k);
  return Array.from({ length: AUCTION_LOTS }, (_, i) => {
    const lo = rint(seed, 41, i, 20, 60);
    const hi = lo + rint(seed, 42, i, 20, 40);
    const value = rint(seed, 43, i, lo, hi);
    const u = rint(seed, 44, i, 8, 14);
    return { name: names[i].name, lo, hi, u, value, estimates: seats(n).map((s) => value + rint(seed, 45 + s, i, -u, u)) };
  });
}

export const budgetLeft = (g: { history: readonly AuctionRound[] }, seat: Seat) => BUDGET - g.history.reduce((t, r) => t + (r.winner === seat ? r.paid : 0), 0);
export const lotNow = (g: { x: Lot[]; history: readonly unknown[] }) => g.x[Math.min(g.history.length, g.x.length - 1)];
export const auctionScores = (n: number, h: readonly AuctionRound[]) => seats(n).map((s) => h.reduce((t, r) => t + (r.winner === s ? r.profit : 0), 0));

export const auctionRules = secretRounds<number, AuctionRound, Lot[]>({
  rounds: () => AUCTION_LOTS,
  unit: 'Lot',
  ends: 'Every lot is sold once. Most profit wins.',
  setup: (players, seed) => makeLots(players.length, seed),
  valid: (g, s, c) => (Number.isInteger(c) && c >= 0 && c <= budgetLeft(g, s) ? null : 'Bid within your budget'),
  resolve(g, picks) {
    const bids = picks.map((p) => p ?? 0);
    const top = Math.max(...bids);
    if (top <= 0) return { bids, winner: null, paid: 0, profit: 0 };
    const tied = seats(bids.length).filter((s) => bids[s] === top);
    const winner = tied[Math.floor(rnd(g.seed, 50, g.history.length) * tied.length)];
    return { bids, winner, paid: top, profit: g.x[g.history.length].value - top };
  },
  result(g) {
    const scores = auctionScores(g.players.length, g.history);
    const won = g.history.filter((r) => r.winner !== null);
    const losing = won.filter((r) => r.profit < 0).length;
    return {
      headline: pointsHeadline(g.players, scores),
      detail: won.length ? `${losing} of ${plural(won.length, 'lot')} sold at a loss — the winner’s curse: the highest bidder is usually the one who guessed too high.` : 'Nobody bought anything.',
      unit: 'profit',
      rows: rowsOf(scores),
      winners: topSeats(scores),
    };
  },
  recap(g, seat) {
    const wins = g.history.map((r, i) => ({ r, lot: g.x[i] })).filter(({ r }) => r.winner === seat);
    const over = g.history.filter((r, i) => r.bids[seat] > g.x[i].estimates[seat]).length;
    return [
      wins.length ? `You won ${nameList(wins.map(({ lot }) => lot.name))}, for ${wins.reduce((t, { r }) => t + r.profit, 0)} profit.` : 'You didn’t win a lot.',
      over ? `You bid above your own estimate ${plural(over, 'time')}.` : 'You never bid above your own estimate.',
      'Winning bidders tend to be the most optimistic: bid below your estimate, more so with more bidders.',
    ];
  },
  sample: (g, s) => [0, Math.min(budgetLeft(g, s), Math.max(0, lotNow(g).estimates[s] - 10)), Math.min(budgetLeft(g, s), lotNow(g).estimates[s])],
});

// ── The Cooperation Game ─────────────────────────────────────────────────────

export const PAY = { T: 5, R: 3, P: 1, S: 0 } as const;

/** Round-robin pairings (circle method). Odd tables get a sit-out each round. Short schedules repeat to ≥ 5 rounds. */
export function schedule(n: number, seed: number): [Seat, Seat][][] {
  const ring = n % 2 ? [...seats(n), -1] : seats(n);
  const m = ring.length;
  const order = seats(m).sort((a, b) => rnd(seed, 60, a) - rnd(seed, 60, b)).map((i) => ring[i]);
  const once: [Seat, Seat][][] = [];
  for (let r = 0; r < m - 1; r++) {
    const pairs: [Seat, Seat][] = [];
    for (let i = 0; i < m / 2; i++) {
      const a = order[i];
      const b = order[m - 1 - i];
      if (a >= 0 && b >= 0) pairs.push(a < b ? [a, b] : [b, a]);
    }
    once.push(pairs);
    order.splice(1, 0, order.pop()!);
  }
  const out: [Seat, Seat][][] = [];
  while (out.length < 5) out.push(...once);
  return out.slice(0, Math.max(5, Math.min(out.length, 8)));
}

export interface CoopRound {
  pairs: [Seat, Seat][];
  /** true = cooperate. */
  choice: (boolean | undefined)[];
  payout: number[];
}

export const partnerOf = (pairs: readonly [Seat, Seat][], seat: Seat): Seat | null => {
  const p = pairs.find(([a, b]) => a === seat || b === seat);
  return p ? (p[0] === seat ? p[1] : p[0]) : null;
};

export function coopPay(me: boolean, them: boolean): number {
  return me && them ? PAY.R : !me && !them ? PAY.P : me ? PAY.S : PAY.T;
}

export const cooperationRules = secretRounds<boolean, CoopRound, [Seat, Seat][][]>({
  rounds: (n) => schedule(n, 0).length,
  ends: 'Everyone meets everyone. Most points wins.',
  setup: (players, seed) => schedule(players.length, seed),
  choosers: (g, round) => g.x[round].flat(),
  valid: (_g, _s, c) => (typeof c === 'boolean' ? null : 'Cooperate or betray'),
  resolve(g, picks) {
    const pairs = g.x[g.history.length];
    const payout = g.players.map(() => 0);
    for (const [a, b] of pairs) {
      payout[a] = coopPay(picks[a] === true, picks[b] === true);
      payout[b] = coopPay(picks[b] === true, picks[a] === true);
    }
    return { pairs, choice: [...picks], payout };
  },
  result(g) {
    const n = g.players.length;
    const scores = totalsOf(n, g.history.map((r) => r.payout));
    const all = g.history.flatMap((r) => r.pairs.map(([a, b]) => [r.choice[a], r.choice[b]]));
    const both = all.filter(([x, y]) => x && y).length;
    return {
      headline: pointsHeadline(g.players, scores),
      detail: `${both} of ${plural(all.length, 'meeting')} ended in mutual cooperation — the best result two players can share.`,
      unit: 'pts',
      rows: rowsOf(scores),
      winners: topSeats(scores),
    };
  },
  recap(g, seat) {
    const mine = g.history.filter((r) => r.choice[seat] !== undefined);
    const coop = mine.filter((r) => r.choice[seat]).length;
    const betrayedBy = new Set<string>();
    const betrayed = new Set<string>();
    for (const r of mine) {
      const p = partnerOf(r.pairs, seat);
      if (p === null) continue;
      if (r.choice[p] === false && r.choice[seat]) betrayedBy.add(g.players[p]);
      if (r.choice[seat] === false && r.choice[p]) betrayed.add(g.players[p]);
    }
    return [
      `You cooperated in ${coop} of ${plural(mine.length, 'meeting')}.`,
      betrayedBy.size ? `Betrayed by ${nameList([...betrayedBy])}.` : 'Nobody betrayed your trust.',
      betrayed.size ? `You betrayed ${nameList([...betrayed])} while they cooperated.` : 'You never took advantage of a cooperator.',
    ];
  },
  sample: () => [true, false],
});
