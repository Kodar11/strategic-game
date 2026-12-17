import { type PartyRules, type Seat, nameList, rnd, seats } from '../contract.ts';
import { type Role, type TraitorsState, banish, fellowTraitors, murder, nightOrder, startTraitors, victims } from '../party.ts';

/**
 * The Traitors on the Party contract. The rules themselves are in party.ts (unchanged); this adds the turn order:
 * roles are dealt privately to everyone, the day vote happens at the table, every living player takes the phone at
 * night (so nobody can tell who was choosing) and the first living Traitor in turn order picks the target.
 */

export type TraitorsStage = 'roles' | 'day' | 'night' | 'morning' | 'over';

export interface Fate {
  kind: 'banished' | 'murdered';
  player: Seat;
  round: number;
}

export interface TraitorsGame {
  t: TraitorsState;
  stage: TraitorsStage;
  /** Seats still to take the phone in the current private stage. */
  queue: Seat[];
  /** The Traitors' choice tonight. */
  target: Seat | null;
  fates: Fate[];
}

export type TraitorsAction = { kind: 'seen' } | { kind: 'target'; victim: Seat } | { kind: 'banish'; player: Seat } | { kind: 'next' };

/** The Traitor who chooses tonight: the first living Traitor in turn order. */
export const chooser = (g: TraitorsGame): Seat | undefined => nightOrder(g.t).find((i) => g.t.roles[i] === 'traitor');

export const traitorsOf = (g: TraitorsGame) => seats(g.t.players.length).filter((i) => g.t.roles[i] === 'traitor');

function afterNight(g: TraitorsGame): TraitorsGame {
  const t = g.target === null ? g.t : murder(g.t, g.target);
  const fates = g.target === null ? g.fates : [...g.fates, { kind: 'murdered' as const, player: g.target, round: g.t.round }];
  return { ...g, t, fates, target: null, queue: [], stage: t.phase === 'over' ? 'over' : 'morning' };
}

export const traitorsRules: PartyRules<TraitorsGame, TraitorsAction> = {
  progress(g) {
    const n = g.t.players.length;
    const inGame = g.t.alive.filter(Boolean).length;
    const ends = 'Faithful win when every Traitor is out. Traitors win once they equal the Faithful.';
    // At most n − 2 players can go before one side must have won.
    return { label: `Day ${g.t.round}`, aside: `${inGame} of ${n} still in`, done: Math.min(1, (n - inGame) / Math.max(1, n - 2)), ends };
  },
  start(players, seed, first) {
    let i = 0;
    const t = startTraitors(players, () => rnd(seed, 1, i++));
    const n = players.length;
    return { t, stage: 'roles', queue: seats(n).map((k) => (k + first) % n), target: null, fates: [] };
  },

  step(g) {
    if (g.stage === 'over') return { kind: 'over' };
    if (g.stage === 'roles' || g.stage === 'night') return { kind: 'seat', seat: g.queue[0] };
    return { kind: 'table' };
  },

  validate(g, seat, a) {
    if (g.stage === 'over') return 'The game is over';
    if (g.stage === 'roles' || g.stage === 'night') {
      if (seat !== g.queue[0]) return 'Not your turn';
      if (g.stage === 'night' && seat === chooser(g)) return a.kind === 'target' && victims(g.t).includes(a.victim) ? null : 'Choose tonight’s target';
      return a.kind === 'seen' ? null : 'Hide and pass on';
    }
    if (seat !== null) return 'A table decision';
    if (g.stage === 'day') return a.kind === 'banish' && g.t.alive[a.player] ? null : 'Banish a living player';
    return a.kind === 'next' ? null : 'Start the day';
  },

  apply(g, _seat, a) {
    if (g.stage === 'roles') {
      const queue = g.queue.slice(1);
      return queue.length ? { ...g, queue } : { ...g, queue, stage: 'day' };
    }
    if (g.stage === 'night') {
      const target = a.kind === 'target' ? a.victim : g.target;
      const queue = g.queue.slice(1);
      const next = { ...g, target, queue };
      return queue.length ? next : afterNight(next);
    }
    if (g.stage === 'day' && a.kind === 'banish') {
      const t = banish(g.t, a.player);
      const fates = [...g.fates, { kind: 'banished' as const, player: a.player, round: g.t.round }];
      if (t.phase === 'over') return { ...g, t, fates, stage: 'over' };
      return { ...g, t, fates, stage: 'night', queue: nightOrder(t), target: null };
    }
    return { ...g, stage: 'day' };
  },

  result(g) {
    const winner: Role = g.t.winner ?? 'faithful';
    const traitors = traitorsOf(g).map((i) => g.t.players[i]);
    return {
      headline: winner === 'faithful' ? 'The Faithful win' : 'The Traitors win',
      detail: `The Traitor${traitors.length > 1 ? 's were' : ' was'} ${nameList(traitors)}.`,
      unit: '',
      rows: seats(g.t.players.length).map((seat) => {
        const fate = g.fates.find((f) => f.player === seat);
        const role = g.t.roles[seat] === 'traitor' ? 'Traitor' : 'Faithful';
        return { seat, score: g.t.roles[seat] === winner ? 1 : 0, note: fate ? `${role} · ${fate.kind === 'banished' ? `banished day ${fate.round}` : `removed night ${fate.round}`}` : `${role} · survived` };
      }),
      winners: seats(g.t.players.length).filter((i) => g.t.roles[i] === winner),
    };
  },

  recap(g, seat) {
    const name = (i: Seat) => g.t.players[i];
    const fate = g.fates.find((f) => f.player === seat);
    if (g.t.roles[seat] === 'traitor') {
      const removed = g.fates.filter((f) => f.kind === 'murdered').map((f) => name(f.player));
      const fellows = fellowTraitors(g.t, seat).map(name);
      return [
        `You were a Traitor${fellows.length ? `, with ${nameList(fellows)}` : ''}.`,
        removed.length ? `The Traitors removed ${nameList(removed)}.` : 'The Traitors never got to strike.',
        fate ? `The table caught you on day ${fate.round}.` : 'Nobody banished you.',
      ];
    }
    const wrong = g.fates.filter((f) => f.kind === 'banished' && g.t.roles[f.player] === 'faithful').length;
    return [
      'You were Faithful.',
      fate ? (fate.kind === 'murdered' ? `The Traitors removed you on night ${fate.round}.` : `The table banished you on day ${fate.round}.`) : 'You survived to the end.',
      wrong ? `The table banished ${wrong} innocent player${wrong > 1 ? 's' : ''} along the way.` : 'The table never banished an innocent player.',
    ];
  },

  moves(g) {
    if (g.stage === 'roles') return [{ seat: g.queue[0], action: { kind: 'seen' } }];
    if (g.stage === 'night') {
      const s = g.queue[0];
      return s === chooser(g) ? victims(g.t).map((victim) => ({ seat: s, action: { kind: 'target' as const, victim } })) : [{ seat: s, action: { kind: 'seen' } }];
    }
    if (g.stage === 'day') return seats(g.t.players.length).filter((i) => g.t.alive[i]).map((player) => ({ seat: null, action: { kind: 'banish' as const, player } }));
    if (g.stage === 'morning') return [{ seat: null, action: { kind: 'next' } }];
    return [];
  },
};
