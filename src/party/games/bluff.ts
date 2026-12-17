import { type PartyRules, type Seat, plural, pointsHeadline, rnd, rowsOf, topSeats, roundsProgress } from '../contract.ts';

/**
 * Bluff for a table. The claimant rotates. On your turn you draw two tokens in secret — Gold (3), Silver (1) or Stone
 * (0) — and may press your luck, one token at a time up to MAX_TOKENS; a pressed draw can be a Crack, which ends the
 * turn with nothing. Then you claim a value from 0 to 3 × your tokens. The table sees how many tokens you hold and your
 * claim. Anyone may call it:
 * - nobody calls: you score the claim, true or not;
 * - called, and the tokens are worth at least the claim: you score it, the caller loses CALL_COST;
 * - called, and you were bluffing: you lose BLUFF_FINE, the caller gains CATCH_BONUS.
 * Tokens are shown after every turn, so the table learns everyone's habits.
 */

export const START_TOKENS = 2;
export const MAX_TOKENS = 5;
export const CRACK_P = 0.15;
export const CALL_COST = 2;
export const BLUFF_FINE = 2;
export const CATCH_BONUS = 3;

export type Token = 3 | 1 | 0 | 'crack';
export const TOKEN_NAME: Record<string, string> = { '3': 'Gold', '1': 'Silver', '0': 'Stone', crack: 'Crack' };

/** Token k of turn t. The first two are never Cracks. Gold 25 %, Silver 40 %, Stone 20 % (+ Crack 15 % when pressed). */
export function token(seed: number, t: number, k: number): Token {
  const u = rnd(seed, 500 + t, k);
  const safe = (w: number): Token => (w < 0.25 / 0.85 ? 3 : w < 0.65 / 0.85 ? 1 : 0);
  if (k >= START_TOKENS) return u < CRACK_P ? 'crack' : safe((u - CRACK_P) / (1 - CRACK_P));
  return safe(u);
}

export const valueOf = (ts: readonly Token[]) => ts.reduce<number>((t, x) => t + (x === 'crack' ? 0 : x), 0);

export interface BluffTurn {
  claimant: Seat;
  tokens: Token[];
  claim: number | null;
  bust: boolean;
  caller: Seat | null;
  /** Points by seat this turn. */
  delta: number[];
}

export interface BluffGame {
  players: string[];
  seed: number;
  first: Seat;
  total: number;
  tokens: Token[];
  claim: number | null;
  stage: 'draw' | 'answer' | 'reveal' | 'over';
  history: BluffTurn[];
}

export type BluffAction = { kind: 'press' } | { kind: 'claim'; value: number } | { kind: 'believe' } | { kind: 'call'; by: Seat } | { kind: 'next' };

export const claimantOf = (g: { players: string[]; first: Seat }, t: number) => (g.first + t) % g.players.length;
export const bluffTurns = (n: number) => n * (n <= 3 ? 3 : 2);
const fresh = (seed: number, t: number): Token[] => [token(seed, t, 0), token(seed, t, 1)];

export function bluffScores(g: BluffGame): number[] {
  return g.players.map((_, i) => g.history.reduce((t, h) => t + h.delta[i], 0));
}

function finish(g: BluffGame, caller: Seat | null): BluffGame {
  const claimant = claimantOf(g, g.history.length);
  const delta = g.players.map(() => 0);
  const claim = g.claim ?? 0;
  if (caller === null) delta[claimant] += claim;
  else if (valueOf(g.tokens) >= claim) {
    delta[claimant] += claim;
    delta[caller] -= CALL_COST;
  } else {
    delta[claimant] -= BLUFF_FINE;
    delta[caller] += CATCH_BONUS;
  }
  return { ...g, stage: 'reveal', history: [...g.history, { claimant, tokens: g.tokens, claim, bust: false, caller, delta }] };
}

export const bluffRules: PartyRules<BluffGame, BluffAction> = {
  progress: (g) => roundsProgress(g.history.length, g.total, g.stage !== 'reveal' && g.stage !== 'over', 'Turn', 'Everyone draws the same number of times. Most points wins.'),
  start(players, seed, first) {
    return { players: [...players], seed, first: first % players.length, total: bluffTurns(players.length), tokens: fresh(seed, 0), claim: null, stage: 'draw', history: [] };
  },
  step(g) {
    if (g.stage === 'over') return { kind: 'over' };
    if (g.stage === 'draw') return { kind: 'seat', seat: claimantOf(g, g.history.length) };
    return { kind: 'table' };
  },
  validate(g, seat, a) {
    if (g.stage === 'over') return 'The game is over';
    if (g.stage === 'draw') {
      if (seat !== claimantOf(g, g.history.length)) return 'Not your turn';
      if (a.kind === 'press') return g.tokens.length < MAX_TOKENS ? null : 'No more draws';
      return a.kind === 'claim' && Number.isInteger(a.value) && a.value >= 0 && a.value <= 3 * g.tokens.length ? null : 'Claim a value you could hold';
    }
    if (seat !== null) return 'A table action';
    if (g.stage === 'reveal') return a.kind === 'next' ? null : 'Next turn';
    if (a.kind === 'believe') return null;
    return a.kind === 'call' && a.by !== claimantOf(g, g.history.length) && a.by >= 0 && a.by < g.players.length ? null : 'Someone else must call';
  },
  apply(g, _seat, a) {
    if (a.kind === 'press') {
      const t = token(g.seed, g.history.length, g.tokens.length);
      const tokens = [...g.tokens, t];
      if (t === 'crack') {
        const claimant = claimantOf(g, g.history.length);
        return { ...g, tokens, stage: 'reveal', history: [...g.history, { claimant, tokens, claim: null, bust: true, caller: null, delta: g.players.map(() => 0) }] };
      }
      return { ...g, tokens };
    }
    if (a.kind === 'claim') return { ...g, claim: a.value, stage: 'answer' };
    if (a.kind === 'believe') return finish(g, null);
    if (a.kind === 'call') return finish(g, a.by);
    if (g.history.length >= g.total) return { ...g, stage: 'over' };
    return { ...g, tokens: fresh(g.seed, g.history.length), claim: null, stage: 'draw' };
  },
  result(g) {
    const scores = bluffScores(g);
    const bluffs = g.history.filter((h) => h.claim !== null && h.claim > valueOf(h.tokens)).length;
    const caught = g.history.filter((h) => h.caller !== null && h.claim !== null && h.claim > valueOf(h.tokens)).length;
    return {
      headline: pointsHeadline(g.players, scores),
      detail: `${plural(bluffs, 'bluff')} in ${plural(g.history.length, 'turn')}; ${caught} caught.`,
      unit: 'pts',
      rows: rowsOf(scores),
      winners: topSeats(scores),
    };
  },
  recap(g, seat) {
    const mine = g.history.filter((h) => h.claimant === seat && !h.bust);
    const bluffs = mine.filter((h) => h.claim! > valueOf(h.tokens));
    const calls = g.history.filter((h) => h.caller === seat);
    const right = calls.filter((h) => h.claim! > valueOf(h.tokens)).length;
    const busts = g.history.filter((h) => h.claimant === seat && h.bust).length;
    return [
      `You bluffed on ${bluffs.length} of ${plural(mine.length, 'claim')}${bluffs.length ? `, caught ${bluffs.filter((h) => h.caller !== null).length}` : ''}.`,
      calls.length ? `You called ${plural(calls.length, 'time')} and were right ${right}.` : 'You never called anyone.',
      busts ? `Pressing your luck cracked ${plural(busts, 'time')}.` : 'You never cracked.',
    ];
  },
  moves(g) {
    const c = claimantOf(g, g.history.length);
    if (g.stage === 'draw') return [...(g.tokens.length < MAX_TOKENS ? [{ seat: c, action: { kind: 'press' as const } }] : []), { seat: c, action: { kind: 'claim', value: valueOf(g.tokens) } }, { seat: c, action: { kind: 'claim', value: 3 * g.tokens.length } }];
    if (g.stage === 'answer') return [{ seat: null, action: { kind: 'believe' } }, { seat: null, action: { kind: 'call', by: (c + 1) % g.players.length } }];
    if (g.stage === 'reveal') return [{ seat: null, action: { kind: 'next' } }];
    return [];
  },
};
