import { pointsHeadline, plural, round1, rowsOf, seats, topSeats } from '../contract.ts';
import { type GuessRound, POT_COINS, POT_ROUNDS, type PotRound, TWO_THIRDS_ROUNDS, scoreGuesses, scorePot } from '../party.ts';
import { secretRounds, totalsOf } from './secret-rounds.ts';

// ── Two-Thirds ───────────────────────────────────────────────────────────────

export const twoThirdsScores = (n: number, h: readonly GuessRound[]) => totalsOf(n, h.map((r) => seats(n).map((i) => (r.winners.includes(i) ? 1 : 0))));

export const twoThirdsRules = secretRounds<number, GuessRound, null>({
  rounds: () => TWO_THIRDS_ROUNDS,
  ends: 'Closest to two-thirds of the average scores each round. Most points wins.',
  setup: () => null,
  valid: (_g, _s, c) => (Number.isInteger(c) && c >= 0 && c <= 100 ? null : 'Pick 0 to 100'),
  resolve: (_g, picks) => scoreGuesses(picks.map((p) => p ?? 0)),
  result(g) {
    const scores = twoThirdsScores(g.players.length, g.history);
    const first = g.history[0];
    const last = g.history[g.history.length - 1];
    return {
      headline: pointsHeadline(g.players, scores),
      detail: first && last && g.history.length > 1 ? `The target went from ${first.target.toFixed(1)} to ${last.target.toFixed(1)} as the table thought one step further.` : `The target was ${last?.target.toFixed(1) ?? '—'}.`,
      unit: 'pts',
      rows: rowsOf(scores),
      winners: topSeats(scores),
    };
  },
  recap(g, seat) {
    const mine = g.history.map((r) => r.guesses[seat]);
    const wins = g.history.filter((r) => r.winners.includes(seat)).length;
    const above = g.history.filter((r) => r.guesses[seat] > r.target).length;
    return [`Your numbers: ${mine.join(', ')}.`, wins ? `Closest in ${plural(wins, 'round')}.` : 'Never the closest — the room was a step ahead.', above === g.history.length ? 'You were above the target every round: the table thought further than you expected.' : above === 0 ? 'You were never above the target: you out-thought the table.' : 'Sometimes above the target, sometimes below.'];
  },
  sample: () => [0, 22, 33, 50, 67, 100],
});

// ── The Pot ──────────────────────────────────────────────────────────────────

export const potScores = (n: number, h: readonly PotRound[]) => totalsOf(n, h.map((r) => r.payout));

export const potRules = secretRounds<boolean, PotRound & { share: boolean[] }, null>({
  rounds: () => POT_ROUNDS,
  ends: 'Most coins after the last round wins.',
  setup: () => null,
  valid: (_g, _s, c) => (typeof c === 'boolean' ? null : 'Share or keep'),
  resolve: (_g, picks) => {
    const share = picks.map((p) => p === true);
    return { ...scorePot(share), share };
  },
  result(g) {
    const n = g.players.length;
    const scores = potScores(n, g.history);
    const shared = g.history.reduce((t, r) => t + r.shared, 0);
    const possible = n * g.history.length;
    return {
      headline: pointsHeadline(g.players, scores),
      detail: `${shared} of ${possible} choices went into the pot. A table that always shared would have ended on ${POT_COINS * 2 * g.history.length} coins each.`,
      unit: 'coins',
      rows: rowsOf(scores),
      winners: topSeats(scores),
    };
  },
  recap(g, seat) {
    const n = g.players.length;
    const mine = g.history.filter((r) => r.share[seat]).length;
    const total = potScores(n, g.history)[seat];
    return [
      `You shared in ${mine} of ${g.history.length} rounds and ended on ${round1(total)} coins.`,
      mine === 0 ? 'Keeping always paid you more, whatever the others did — and a table of keepers ends up poorest.' : mine === g.history.length ? 'You shared every time: the table’s best player, and the easiest to ride on.' : 'You mixed sharing and keeping — just like most tables do.',
    ];
  },
  sample: () => [true, false],
});

// ── The Traveler's Dilemma ───────────────────────────────────────────────────

export const CLAIM_MIN = 2;
export const CLAIM_MAX = 20;
export const TRAVEL_BONUS = 2;
export const TRAVEL_ROUNDS = 5;

export interface TravelRound {
  claims: number[];
  low: number;
  payout: number[];
}

/** Everyone is paid the lowest claim; the lowest claimers get +bonus, everyone above −bonus (no bonus if all agree). */
export function travelPayout(claims: readonly number[], bonus = TRAVEL_BONUS): TravelRound {
  const low = Math.min(...claims);
  const allSame = claims.every((c) => c === low);
  return { claims: [...claims], low, payout: claims.map((c) => (allSame ? low : c === low ? low + bonus : low - bonus)) };
}

export const travelersRules = secretRounds<number, TravelRound, null>({
  rounds: () => TRAVEL_ROUNDS,
  ends: 'Most points after the last round wins.',
  setup: () => null,
  valid: (_g, _s, c) => (Number.isInteger(c) && c >= CLAIM_MIN && c <= CLAIM_MAX ? null : `Claim ${CLAIM_MIN} to ${CLAIM_MAX}`),
  resolve: (_g, picks) => travelPayout(picks.map((p) => p ?? CLAIM_MAX)),
  result(g) {
    const n = g.players.length;
    const scores = totalsOf(n, g.history.map((r) => r.payout));
    const best = CLAIM_MAX * g.history.length;
    return {
      headline: pointsHeadline(g.players, scores),
      detail: `Everyone claiming ${CLAIM_MAX} every round would have paid ${best} each. The lowest claims fell from ${g.history[0]?.low ?? '—'} to ${g.history[g.history.length - 1]?.low ?? '—'}.`,
      unit: '$',
      rows: rowsOf(scores),
      winners: topSeats(scores),
    };
  },
  recap(g, seat) {
    const mine = g.history.map((r) => r.claims[seat]);
    const lowest = g.history.filter((r) => r.claims[seat] === r.low).length;
    const avg = mine.reduce((a, b) => a + b, 0) / Math.max(1, mine.length);
    return [`Your claims: ${mine.join(', ')}.`, `You were the lowest claimer in ${plural(lowest, 'round')}.`, avg >= 17 ? 'You kept your claims high — trusting the table to do the same.' : avg <= 6 ? 'You undercut hard: logical every round, costly over the game.' : 'You stayed in the middle, shading below where you expected the table.'];
  },
  sample: () => [CLAIM_MIN, 10, 19, CLAIM_MAX],
});
