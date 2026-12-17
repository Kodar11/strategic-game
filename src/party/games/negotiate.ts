import { type PartyRules, type Seat, plural, pointsHeadline, rint, rowsOf, seats, shuffled, sum, topSeats, roundsProgress } from '../contract.ts';

// ── The Coalition ────────────────────────────────────────────────────────────

/**
 * Each party holds a share of the seats (dealt by the seed). Each round the proposer (rotating) names a coalition that
 * includes itself and holds at least MAJORITY seats, and splits PRIZE points among its members — after the table has
 * talked it over out loud. Every other member then votes in secret. All accept: the split is paid. Anyone rejects: the
 * bill fails and nobody gets anything. Votes are shown afterwards.
 */

export const MAJORITY = 51;
export const PRIZE = 12;
export const SEAT_SHARES: Record<number, number[]> = { 3: [45, 35, 20], 4: [34, 28, 22, 16], 5: [30, 25, 20, 15, 10] };
export const coalitionRounds = (n: number) => 2 * n;

export interface Bill {
  proposer: Seat;
  members: Seat[];
  shares: number[];
}

export interface CoalitionRound {
  bill: Bill;
  votes: (boolean | null)[];
  passed: boolean;
}

export interface CoalitionGame {
  players: string[];
  seed: number;
  first: Seat;
  weights: number[];
  total: number;
  stage: 'propose' | 'vote' | 'reveal' | 'over';
  bill: Bill | null;
  votes: (boolean | null)[];
  queue: Seat[];
  history: CoalitionRound[];
}

export type CoalitionAction = { kind: 'propose'; members: Seat[]; shares: number[] } | { kind: 'vote'; accept: boolean } | { kind: 'next' };

export const proposerOf = (g: { players: string[]; first: Seat }, r: number) => (g.first + r) % g.players.length;
export const seatsOf = (g: { weights: number[] }, members: readonly Seat[]) => sum(members.map((m) => g.weights[m]));
export const coalitionScores = (g: CoalitionGame) => g.players.map((_, s) => g.history.reduce((t, r) => t + (r.passed ? r.bill.shares[s] : 0), 0));

export function billProblem(g: CoalitionGame, b: { members: Seat[]; shares: number[] }, proposer: Seat): string | null {
  const n = g.players.length;
  if (!b.members.includes(proposer)) return 'The proposer must be in the coalition';
  if (new Set(b.members).size !== b.members.length || b.members.some((m) => m < 0 || m >= n)) return 'Pick each party once';
  if (seatsOf(g, b.members) < MAJORITY) return `A coalition needs ${MAJORITY} seats`;
  if (b.shares.length !== n || b.shares.some((x, i) => !Number.isInteger(x) || x < 0 || (!b.members.includes(i) && x > 0))) return 'Only members get points';
  return sum(b.shares) === PRIZE ? null : `Split exactly ${PRIZE} points`;
}

export const coalitionRules: PartyRules<CoalitionGame, CoalitionAction> = {
  progress: (g) => roundsProgress(g.history.length, g.total, g.stage !== 'reveal' && g.stage !== 'over', 'Round', 'Everyone proposes the same number of times. Most points wins.'),
  start(players, seed, first) {
    const n = players.length;
    const shares = SEAT_SHARES[n] ?? SEAT_SHARES[4];
    const deal = shuffled(n, seed, 600);
    return { players: [...players], seed, first: first % n, weights: seats(n).map((s) => shares[deal[s]]), total: coalitionRounds(n), stage: 'propose', bill: null, votes: players.map(() => null), queue: [], history: [] };
  },
  step(g) {
    if (g.stage === 'over') return { kind: 'over' };
    if (g.stage === 'vote') return { kind: 'seat', seat: g.queue[0] };
    return { kind: 'table' };
  },
  validate(g, seat, a) {
    if (g.stage === 'over') return 'The game is over';
    if (g.stage === 'vote') return seat === g.queue[0] && a.kind === 'vote' ? null : 'Not your vote';
    if (seat !== null) return 'A table action';
    if (g.stage === 'reveal') return a.kind === 'next' ? null : 'Next round';
    return a.kind === 'propose' ? billProblem(g, a, proposerOf(g, g.history.length)) : 'Make a proposal';
  },
  apply(g, seat, a) {
    if (a.kind === 'propose') {
      const proposer = proposerOf(g, g.history.length);
      const bill = { proposer, members: [...a.members].sort((x, y) => x - y), shares: [...a.shares] };
      const queue = seats(g.players.length).map((k) => (k + proposer + 1) % g.players.length).filter((s) => s !== proposer && bill.members.includes(s));
      return { ...g, bill, votes: g.players.map(() => null), queue, stage: 'vote' };
    }
    if (a.kind === 'vote' && seat !== null) {
      const votes = g.votes.map((v, i) => (i === seat ? a.accept : v));
      const queue = g.queue.slice(1);
      if (queue.length) return { ...g, votes, queue };
      const passed = g.bill!.members.every((m) => m === g.bill!.proposer || votes[m] === true);
      return { ...g, votes, queue, stage: 'reveal', history: [...g.history, { bill: g.bill!, votes, passed }] };
    }
    if (g.history.length >= g.total) return { ...g, stage: 'over' };
    return { ...g, stage: 'propose', bill: null };
  },
  result(g) {
    const scores = coalitionScores(g);
    const passed = g.history.filter((r) => r.passed).length;
    return {
      headline: pointsHeadline(g.players, scores),
      detail: `${passed} of ${plural(g.history.length, 'bill')} passed. Seats aren’t power: being the party a coalition can’t do without is.`,
      unit: 'pts',
      rows: rowsOf(scores),
      winners: topSeats(scores),
    };
  },
  recap(g, seat) {
    const inPassed = g.history.filter((r) => r.passed && r.bill.members.includes(seat)).length;
    const mine = g.history.filter((r) => r.bill.proposer === seat);
    const rejected = g.history.filter((r) => r.votes[seat] === false).length;
    return [
      `You held ${g.weights[seat]} seats and were in ${plural(inPassed, 'winning coalition')}.`,
      mine.length ? `${mine.filter((r) => r.passed).length} of your ${plural(mine.length, 'proposal')} passed.` : 'You never proposed.',
      rejected ? `You voted down ${plural(rejected, 'bill')}.` : 'You never voted a bill down.',
    ];
  },
  moves(g) {
    if (g.stage === 'vote') return [true, false].map((accept) => ({ seat: g.queue[0], action: { kind: 'vote' as const, accept } }));
    if (g.stage === 'reveal') return [{ seat: null, action: { kind: 'next' } }];
    if (g.stage !== 'propose') return [];
    const p = proposerOf(g, g.history.length);
    const n = g.players.length;
    const all = seats(n);
    const out: { seat: null; action: CoalitionAction }[] = [];
    for (const other of all.filter((s) => s !== p)) {
      const members = [p, other];
      if (seatsOf(g, members) < MAJORITY) continue;
      out.push({ seat: null, action: { kind: 'propose', members, shares: all.map((s) => (s === p ? 7 : s === other ? 5 : 0)) } });
    }
    out.push({ seat: null, action: { kind: 'propose', members: all, shares: all.map((s, i) => Math.floor(PRIZE / n) + (i < PRIZE % n ? 1 : 0)) } });
    return out;
  },
};

// ── The Ultimatum ────────────────────────────────────────────────────────────

/**
 * Each round the proposer (rotating) offers the next player some of a pot, in secret; the responder sees only the offer
 * and accepts or rejects, also in secret. Then the table sees what happened. Accept: the split happens. Reject: both get
 * nothing.
 */

export const POTS = [8, 10, 12, 15, 20] as const;
export const ultimatumRounds = (n: number) => (n === 2 ? 6 : n <= 4 ? 2 * n : n);

export interface UltRound {
  proposer: Seat;
  responder: Seat;
  pot: number;
  offer: number;
  accepted: boolean;
}

export interface UltGame {
  players: string[];
  seed: number;
  first: Seat;
  total: number;
  stage: 'offer' | 'respond' | 'reveal' | 'over';
  offer: number;
  history: UltRound[];
}

export type UltAction = { kind: 'offer'; give: number } | { kind: 'respond'; accept: boolean } | { kind: 'next' };

export const ultProposer = (g: { players: string[]; first: Seat }, r: number) => (g.first + r) % g.players.length;
export const ultResponder = (g: { players: string[]; first: Seat }, r: number) => (ultProposer(g, r) + 1) % g.players.length;
export const potOf = (g: { seed: number }, r: number) => POTS[rint(g.seed, 650, r, 0, POTS.length - 1)];
export const ultScores = (g: UltGame) => g.players.map((_, s) => g.history.reduce((t, r) => t + (!r.accepted ? 0 : r.proposer === s ? r.pot - r.offer : r.responder === s ? r.offer : 0), 0));

export const ultimatumRules: PartyRules<UltGame, UltAction> = {
  progress: (g) => roundsProgress(g.history.length, g.total, g.stage !== 'reveal' && g.stage !== 'over', 'Round', 'Everyone offers the same number of times. Most points wins.'),
  start(players, seed, first) {
    return { players: [...players], seed, first: first % players.length, total: ultimatumRounds(players.length), stage: 'offer', offer: 0, history: [] };
  },
  step(g) {
    if (g.stage === 'over') return { kind: 'over' };
    if (g.stage === 'offer') return { kind: 'seat', seat: ultProposer(g, g.history.length) };
    if (g.stage === 'respond') return { kind: 'seat', seat: ultResponder(g, g.history.length) };
    return { kind: 'table' };
  },
  validate(g, seat, a) {
    const r = g.history.length;
    if (g.stage === 'over') return 'The game is over';
    if (g.stage === 'offer') return seat === ultProposer(g, r) && a.kind === 'offer' && Number.isInteger(a.give) && a.give >= 0 && a.give <= potOf(g, r) ? null : 'Offer part of the pot';
    if (g.stage === 'respond') return seat === ultResponder(g, r) && a.kind === 'respond' ? null : 'Accept or reject';
    return seat === null && a.kind === 'next' ? null : 'Next round';
  },
  apply(g, _seat, a) {
    const r = g.history.length;
    if (a.kind === 'offer') return { ...g, offer: a.give, stage: 'respond' };
    if (a.kind === 'respond') return { ...g, stage: 'reveal', history: [...g.history, { proposer: ultProposer(g, r), responder: ultResponder(g, r), pot: potOf(g, r), offer: g.offer, accepted: a.accept }] };
    if (r >= g.total) return { ...g, stage: 'over' };
    return { ...g, stage: 'offer', offer: 0 };
  },
  result(g) {
    const scores = ultScores(g);
    const rejected = g.history.filter((h) => !h.accepted).length;
    const avg = g.history.reduce((t, h) => t + h.offer / h.pot, 0) / Math.max(1, g.history.length);
    return {
      headline: pointsHeadline(g.players, scores),
      detail: `Offers averaged ${Math.round(avg * 100)} % of the pot; ${plural(rejected, 'offer')} rejected. Pure logic says accept anything — people don’t.`,
      unit: 'tokens',
      rows: rowsOf(scores),
      winners: topSeats(scores),
    };
  },
  recap(g, seat) {
    const made = g.history.filter((h) => h.proposer === seat);
    const got = g.history.filter((h) => h.responder === seat);
    const avg = made.reduce((t, h) => t + h.offer / h.pot, 0) / Math.max(1, made.length);
    const turnedDown = got.filter((h) => !h.accepted);
    return [
      made.length ? `You offered ${Math.round(avg * 100)} % of the pot on average; ${made.filter((h) => !h.accepted).length} of ${plural(made.length, 'offer')} rejected.` : 'You never proposed.',
      turnedDown.length ? `You rejected ${turnedDown.map((h) => `${h.offer} of ${h.pot}`).join(', ')} — giving up tokens to punish an unfair split.` : 'You accepted every offer you received.',
    ];
  },
  moves(g) {
    const r = g.history.length;
    if (g.stage === 'offer') return [0, Math.floor(potOf(g, r) / 3), Math.floor(potOf(g, r) / 2)].map((give) => ({ seat: ultProposer(g, r), action: { kind: 'offer' as const, give } }));
    if (g.stage === 'respond') return [true, false].map((accept) => ({ seat: ultResponder(g, r), action: { kind: 'respond' as const, accept } }));
    if (g.stage === 'reveal') return [{ seat: null, action: { kind: 'next' } }];
    return [];
  },
};
