import { type PartyRules, type Seat, nameList, plural, rnd, seats, shuffled, topSeats, roundsProgress } from '../contract.ts';

/**
 * The Power Play for 2–6 players. Everyone holds two face-down role cards ("influence") and 2 coins. The deck has
 * COPIES of each role: Treasurer, Thief, Guard, Oracle.
 *
 * On your turn (your screen is private, so you can look at your cards), one action:
 * - Income: +1 coin. No claim, can't be challenged.
 * - Treasury (claims Treasurer): +3 coins.
 * - Steal (claims Thief): take up to 2 coins from a player. They may block by claiming Guard.
 * - Foresight (claims Oracle): look at one of a player's face-down cards, picked at random.
 * You don't need the role you claim. At the table anyone may challenge a claim (and anyone may challenge a Guard block):
 * - the claim was true: the challenger loses an influence; the claimant's card goes back into the deck and they draw a
 *   new one. The action goes ahead;
 * - the claim was false: the claimant loses an influence and the action fails.
 * A lost influence is a random face-down card of the loser's, turned face up for good. No cards left: you're out.
 * Win: last player with influence, or first to WIN_COINS coins. At the turn limit: most influence, then most coins.
 */

export const ROLES = ['treasurer', 'thief', 'guard', 'oracle'] as const;
export type Role = (typeof ROLES)[number];
export const ROLE_NAME: Record<Role, string> = { treasurer: 'Treasurer', thief: 'Thief', guard: 'Guard', oracle: 'Oracle' };
export const WIN_COINS = 10;
export const START_COINS = 2;
export const copiesFor = (n: number) => (n <= 4 ? 3 : 4);
export const turnLimit = (n: number) => 6 * n;

export type PowerMove = 'income' | 'treasury' | 'steal' | 'foresight';
export const CLAIM_OF: Record<Exclude<PowerMove, 'income'>, Role> = { treasury: 'treasurer', steal: 'thief', foresight: 'oracle' };
export const MOVE_NAME: Record<PowerMove, string> = { income: 'Income', treasury: 'Treasury', steal: 'Steal', foresight: 'Foresight' };

export interface PowerTurn {
  actor: Seat;
  move: PowerMove;
  target: Seat | null;
  /** Whether the actor held the claimed role when claiming (null for income). */
  honest: boolean | null;
  challenger: Seat | null;
  truthful: boolean | null;
  blocked: boolean;
  blockChallenger: Seat | null;
  blockTruthful: boolean | null;
  succeeded: boolean;
  stolen: number;
  lost: { seat: Seat; role: Role }[];
  /** Foresight: the card seen (private to the actor). */
  seen: Role | null;
}

export interface PowerGame {
  players: string[];
  seed: number;
  deck: Role[];
  hands: Role[][];
  lost: Role[][];
  coins: number[];
  actor: Seat;
  turnNo: number;
  limit: number;
  draws: number;
  stage: 'act' | 'challenge' | 'block' | 'blockChallenge' | 'peek' | 'outcome' | 'over';
  cur: PowerTurn | null;
  log: PowerTurn[];
}

export type PowerAction = { kind: 'move'; move: PowerMove; target?: Seat } | { kind: 'challenge'; by: Seat } | { kind: 'pass' } | { kind: 'block' } | { kind: 'allow' } | { kind: 'seen' } | { kind: 'next' };

export const inGame = (g: PowerGame, s: Seat) => g.hands[s].length > 0;
export const living = (g: PowerGame) => seats(g.players.length).filter((s) => inGame(g, s));

function nextIn(g: PowerGame, from: Seat): Seat {
  const n = g.players.length;
  for (let k = 1; k <= n; k++) if (inGame(g, (from + k) % n)) return (from + k) % n;
  return from;
}

function loseOne(g: PowerGame, s: Seat, t: PowerTurn): PowerGame {
  if (!g.hands[s].length) return g;
  const i = Math.floor(rnd(g.seed, 900, g.draws) * g.hands[s].length);
  const role = g.hands[s][i];
  t.lost.push({ seat: s, role });
  return { ...g, draws: g.draws + 1, hands: g.hands.map((h, k) => (k === s ? h.filter((_, j) => j !== i) : h)), lost: g.lost.map((l, k) => (k === s ? [...l, role] : l)) };
}

/** A proven card goes back into the deck at a random place, and the claimant draws the top card. */
function swapProven(g: PowerGame, s: Seat, role: Role): PowerGame {
  const hand = [...g.hands[s]];
  hand.splice(hand.indexOf(role), 1);
  const deck = [...g.deck];
  deck.splice(Math.floor(rnd(g.seed, 901, g.draws) * (deck.length + 1)), 0, role);
  hand.push(deck.shift()!);
  return { ...g, draws: g.draws + 1, deck, hands: g.hands.map((h, k) => (k === s ? hand : h)) };
}

/** Resolves a challenge of `claimant`'s claim to `role`. */
function settle(g: PowerGame, claimant: Seat, role: Role, challenger: Seat, t: PowerTurn): { g: PowerGame; truthful: boolean } {
  const truthful = g.hands[claimant].includes(role);
  if (truthful) return { g: swapProven(loseOne(g, challenger, t), claimant, role), truthful };
  return { g: loseOne(g, claimant, t), truthful };
}

/** The action goes ahead (claims survived). */
function effect(g: PowerGame, t: PowerTurn): PowerGame {
  if (!inGame(g, t.actor)) return endTurn(g, { ...t, succeeded: false });
  if (t.move === 'treasury') return endTurn({ ...g, coins: g.coins.map((c, i) => (i === t.actor ? c + 3 : c)) }, { ...t, succeeded: true });
  if (t.move === 'steal' && t.target !== null) {
    const take = Math.min(2, g.coins[t.target]);
    return endTurn({ ...g, coins: g.coins.map((c, i) => (i === t.actor ? c + take : i === t.target ? c - take : c)) }, { ...t, succeeded: true, stolen: take });
  }
  if (t.move === 'foresight' && t.target !== null && g.hands[t.target].length) {
    const seen = g.hands[t.target][Math.floor(rnd(g.seed, 902, g.draws) * g.hands[t.target].length)];
    return { ...g, draws: g.draws + 1, stage: 'peek', cur: { ...t, succeeded: true, seen } };
  }
  return endTurn(g, { ...t, succeeded: t.move === 'foresight' });
}

function endTurn(g: PowerGame, t: PowerTurn): PowerGame {
  const coins = t.move === 'income' ? g.coins.map((c, i) => (i === t.actor ? c + 1 : c)) : g.coins;
  const g2 = { ...g, coins, cur: t, log: [...g.log, t] };
  // Income has nothing to show the table; everything else gets an outcome screen.
  return t.move === 'income' ? advance(g2) : { ...g2, stage: 'outcome' };
}

function finished(g: PowerGame): boolean {
  return living(g).length <= 1 || living(g).some((s) => g.coins[s] >= WIN_COINS) || g.turnNo + 1 >= g.limit;
}

function advance(g: PowerGame): PowerGame {
  if (finished(g)) return { ...g, stage: 'over', turnNo: g.turnNo + 1 };
  return { ...g, stage: 'act', actor: nextIn(g, g.actor), turnNo: g.turnNo + 1, cur: null };
}

export function powerWinners(g: PowerGame): Seat[] {
  const alive = living(g);
  const rich = alive.filter((s) => g.coins[s] >= WIN_COINS);
  if (rich.length) return topSeats(g.coins.map((c, s) => (rich.includes(s) ? c : -1)));
  if (alive.length === 1) return alive;
  return topSeats(g.players.map((_, s) => (inGame(g, s) ? g.hands[s].length * 100 + g.coins[s] : -1)));
}

export const powerPlayRules: PartyRules<PowerGame, PowerAction> = {
  progress: (g) => roundsProgress(g.turnNo, g.limit, g.stage !== 'over', 'Turn', `First to ${WIN_COINS} coins or last with cards wins. At the turn limit: most cards, then most coins.`),
  start(players, seed, first) {
    const n = players.length;
    const cards = ROLES.flatMap((r) => Array.from({ length: copiesFor(n) }, () => r));
    const order = shuffled(cards.length, seed, 800).map((i) => cards[i]);
    const hands = players.map((_, s) => [order[2 * s], order[2 * s + 1]]);
    return { players: [...players], seed, deck: order.slice(2 * n), hands, lost: players.map(() => []), coins: players.map(() => START_COINS), actor: first % n, turnNo: 0, limit: turnLimit(n), draws: 0, stage: 'act', cur: null, log: [] };
  },
  step(g) {
    if (g.stage === 'over') return { kind: 'over' };
    if (g.stage === 'act' || g.stage === 'peek') return { kind: 'seat', seat: g.actor };
    return { kind: 'table' };
  },
  validate(g, seat, a) {
    if (g.stage === 'over') return 'The game is over';
    if (g.stage === 'act') {
      if (seat !== g.actor || a.kind !== 'move') return 'Not your turn';
      if (a.move === 'income' || a.move === 'treasury') return null;
      return a.target !== undefined && a.target !== seat && inGame(g, a.target) ? null : 'Pick another player';
    }
    if (g.stage === 'peek') return seat === g.actor && a.kind === 'seen' ? null : 'Hide and pass on';
    if (seat !== null) return 'A table action';
    if (g.stage === 'outcome') return a.kind === 'next' ? null : 'Next turn';
    if (g.stage === 'block') return a.kind === 'block' || a.kind === 'allow' ? null : 'Block or allow';
    if (a.kind === 'pass') return null;
    if (a.kind !== 'challenge' || !inGame(g, a.by)) return 'Who challenges?';
    const claimant = g.stage === 'challenge' ? g.actor : g.cur!.target!;
    return a.by === claimant ? 'You can’t challenge your own claim' : null;
  },
  apply(g, _seat, a) {
    if (a.kind === 'move') {
      const t: PowerTurn = { actor: g.actor, move: a.move, target: a.target ?? null, honest: a.move === 'income' ? null : g.hands[g.actor].includes(CLAIM_OF[a.move]), challenger: null, truthful: null, blocked: false, blockChallenger: null, blockTruthful: null, succeeded: false, stolen: 0, lost: [], seen: null };
      if (a.move === 'income') return endTurn(g, { ...t, succeeded: true });
      return { ...g, stage: 'challenge', cur: t };
    }
    if (a.kind === 'seen') return endTurn(g, g.cur!);
    if (a.kind === 'next') return advance(g);
    const t: PowerTurn = { ...g.cur!, lost: [...g.cur!.lost] };
    if (g.stage === 'challenge') {
      let g2 = g;
      if (a.kind === 'challenge') {
        const r = settle(g, t.actor, CLAIM_OF[t.move as Exclude<PowerMove, 'income'>], a.by, t);
        g2 = r.g;
        t.challenger = a.by;
        t.truthful = r.truthful;
        if (!r.truthful) return endTurn(g2, t);
      }
      if (t.move === 'steal' && t.target !== null && inGame(g2, t.target) && inGame(g2, t.actor)) return { ...g2, stage: 'block', cur: t };
      return effect(g2, t);
    }
    if (g.stage === 'block') {
      if (a.kind === 'allow') return effect(g, t);
      return { ...g, stage: 'blockChallenge', cur: { ...t, blocked: true } };
    }
    // blockChallenge
    if (a.kind === 'pass') return endTurn(g, t);
    const r = settle(g, t.target!, 'guard', (a as { by: Seat }).by, t);
    t.blockChallenger = (a as { by: Seat }).by;
    t.blockTruthful = r.truthful;
    if (r.truthful) return endTurn(r.g, t);
    return effect(r.g, { ...t, blocked: false });
  },
  result(g) {
    const winners = powerWinners(g);
    const how = living(g).length === 1 ? 'the last player standing' : winners.some((s) => g.coins[s] >= WIN_COINS) ? `the first to ${WIN_COINS} coins` : 'ahead when time ran out';
    return {
      headline: winners.length === 1 ? `${g.players[winners[0]]} wins` : `${nameList(winners.map((s) => g.players[s]))} tie`,
      detail: `${winners.length === 1 ? g.players[winners[0]] : 'They'} finished ${how}. ${plural(g.log.filter((t) => t.challenger !== null || t.blockChallenger !== null).length, 'challenge')} in ${plural(g.log.length, 'turn')}.`,
      unit: '',
      rows: g.players.map((_, seat) => ({ seat, score: inGame(g, seat) ? g.hands[seat].length * 100 + g.coins[seat] + (winners.includes(seat) ? 10000 : 0) : -1000 + g.coins[seat], note: inGame(g, seat) ? `${plural(g.hands[seat].length, 'card')} · ${g.coins[seat]} coins` : 'Out' })),
      winners,
    };
  },
  recap(g, seat) {
    const mine = g.log.filter((t) => t.actor === seat && t.move !== 'income');
    const bluffs = mine.filter((t) => t.honest === false);
    const exposed = bluffs.filter((t) => t.truthful === false).length;
    const challenges = g.log.filter((t) => t.challenger === seat || t.blockChallenger === seat);
    const right = challenges.filter((t) => (t.challenger === seat && t.truthful === false) || (t.blockChallenger === seat && t.blockTruthful === false)).length;
    return [
      `You bluffed on ${bluffs.length} of ${plural(mine.length, 'claim')}${bluffs.length ? `; ${exposed} exposed` : ''}.`,
      challenges.length ? `You challenged ${plural(challenges.length, 'time')} and were right ${right}.` : 'You never challenged — every claim against you went through.',
      g.lost[seat].length ? `You lost ${nameList(g.lost[seat].map((r) => ROLE_NAME[r]))}.` : 'You kept both your cards.',
    ];
  },
  moves(g) {
    const others = living(g).filter((s) => s !== g.actor);
    if (g.stage === 'act') return [{ seat: g.actor, action: { kind: 'move', move: 'income' } }, { seat: g.actor, action: { kind: 'move', move: 'treasury' } }, ...others.slice(0, 1).flatMap((target) => [{ seat: g.actor, action: { kind: 'move' as const, move: 'steal' as const, target } }, { seat: g.actor, action: { kind: 'move' as const, move: 'foresight' as const, target } }])];
    if (g.stage === 'peek') return [{ seat: g.actor, action: { kind: 'seen' } }];
    if (g.stage === 'outcome') return [{ seat: null, action: { kind: 'next' } }];
    if (g.stage === 'block') return [{ seat: null, action: { kind: 'block' } }, { seat: null, action: { kind: 'allow' } }];
    if (g.stage === 'challenge' || g.stage === 'blockChallenge') {
      const claimant = g.stage === 'challenge' ? g.actor : g.cur!.target!;
      const by = living(g).find((s) => s !== claimant);
      return [{ seat: null, action: { kind: 'pass' } }, ...(by !== undefined ? [{ seat: null, action: { kind: 'challenge' as const, by } }] : [])];
    }
    return [];
  },
};
